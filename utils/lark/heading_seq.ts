import * as lark from '@summer-lights/larksuiteoapi-node-sdk';
import { escapeHtml } from '@/utils/lark/sheet';

export interface DocsAiFetchResponse {
  code?: number;
  msg?: string;
  data?: {
    document?: {
      document_id?: string;
      revision_id?: number;
      content?: string;
    };
  };
}

function decodeXmlAttr(value: string): string {
  return value
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&');
}

/**
 * 从飞书 docs_ai fetch 返回的 XML 中提取开启了自动编号的标题（h1–h9）的 block_id -> seq-marker 映射。
 */
export function extractHeadingSeqMarkers(xml: string): Map<string, string> {
  const markers = new Map<string, string>();
  const headingTagRe = /<h[1-9]\b([^>]*)>/gi;

  const readAttr = (attrs: string, name: string): string | undefined => {
    const re = new RegExp(`\\b${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, 'i');
    const match = attrs.match(re);
    if (!match) return undefined;
    return decodeXmlAttr(match[1] ?? match[2] ?? '');
  };

  let match: RegExpExecArray | null;
  while ((match = headingTagRe.exec(xml)) !== null) {
    const attrs = match[1];
    const id = readAttr(attrs, 'id');
    const seqMarker = readAttr(attrs, 'seq-marker')?.trim();
    if (id && seqMarker) {
      markers.set(id, seqMarker);
    }
  }
  return markers;
}

/**
 * 生成飞书自动编号标题前缀 HTML（可选保留飞书蓝色 #1356f0 或使用论坛默认文字颜色）。
 */
export function formatHeadingSeqPrefix(marker: string, colorize: boolean = true): string {
  const escaped = escapeHtml(marker);
  if (colorize) {
    return `<span style="color: #1356f0;">${escaped}</span> `;
  }
  return `${escaped} `;
}

/**
 * 通过飞书 docs_ai fetch 接口补充拉取标题自动编号映射。
 * 注意：该接口并非公开 Docx v1 标准接口，调用失败时由调用方静默降级，不阻塞主转换流程。
 */
export async function fetchHeadingSeqMarkers(
  client: lark.Client,
  documentId: string,
): Promise<Map<string, string>> {
  const resp = await client.request<DocsAiFetchResponse>({
    method: 'POST',
    url: `/open-apis/docs_ai/v1/documents/${encodeURIComponent(documentId)}/fetch`,
    data: {
      export_option: {
        export_block_id: true,
        export_cite_extra_data: true,
        export_style_attrs: true,
      },
      format: 'xml',
      lang: 'zh_cn',
    },
  });
  if (resp.code !== undefined && resp.code !== 0) {
    throw Object.assign(new Error(resp.msg || `code=${resp.code}`), {
      code: resp.code,
      msg: resp.msg,
    });
  }
  const xml = resp.data?.document?.content;
  if (!xml) {
    return new Map();
  }
  return extractHeadingSeqMarkers(xml);
}
