import { escapeHtml } from '@/utils/lark/sheet';

export const DEFAULT_BOARD_RENDER_SCALE = 2;
export const MAX_BOARD_RENDER_DIM = 4096;

export const BOARD_OFFSCREEN_PATH = 'offscreen.html';
export const BOARD_OFFSCREEN_TARGET = 'rm-ext-offscreen';
export const BOARD_OFFSCREEN_RENDER_TYPE = 'render-svg-to-png';

export interface BoardExportResponse {
  code?: number;
  msg?: string;
  data?: {
    content?: string;
  };
}

export interface BoardRenderRequest {
  target: typeof BOARD_OFFSCREEN_TARGET;
  type: typeof BOARD_OFFSCREEN_RENDER_TYPE;
  svgText: string;
  width: number;
  height: number;
}

export interface BoardRenderResponse {
  success: boolean;
  dataUrl?: string;
  error?: string;
}

export interface SvgDimensions {
  width: number;
  height: number;
}

/**
 * 使用浏览器原生 Web Crypto API 计算 SVG 文本的 SHA-256 摘要前缀，用作画板内容变更检测指纹。
 */
export async function computeSvgSha256Prefix(svgText: string, length = 12): Promise<string> {
  const bytes = new TextEncoder().encode(svgText);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  const hashBytes = new Uint8Array(digest);
  let hex = '';
  for (let i = 0; i < hashBytes.length; i++) {
    hex += hashBytes[i].toString(16).padStart(2, '0');
  }
  return hex.slice(0, length);
}

/**
 * 将飞书画板导出接口返回的 Base64 字符串按 UTF-8 解码为 SVG 文本。
 * 不能直接使用 atob 结果，否则中文等多字节字符会出现乱码。
 */
export function decodeBase64Utf8(base64: string): string {
  const cleaned = base64.replace(/\s+/g, '');
  const binary = atob(cleaned);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder('utf-8').decode(bytes);
}

/**
 * 将 Blob 转为 Base64 Data URL，便于在 MV3 Offscreen 文档与 Service Worker 之间传递。
 */
export function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Failed to serialize PNG blob to data URL'));
      }
    };
    reader.onerror = () => reject(reader.error || new Error('FileReader failed'));
    reader.readAsDataURL(blob);
  });
}

/**
 * 将 Base64 Data URL 还原为 Blob（避免在 Service Worker 中额外走 fetch(dataUrl)）。
 */
export function dataUrlToBlob(dataUrl: string, fallbackMime = 'image/png'): Blob {
  const commaIdx = dataUrl.indexOf(',');
  if (commaIdx < 0) {
    throw new Error('Invalid data URL');
  }
  const header = dataUrl.slice(0, commaIdx);
  const mimeMatch = header.match(/^data:([^;,]+)/i);
  const mime = mimeMatch ? mimeMatch[1] : fallbackMime;
  const base64 = dataUrl.slice(commaIdx + 1);
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new Blob([bytes], { type: mime });
}

/**
 * 解析根 <svg> 节点的逻辑宽高；优先读取 width/height，缺失时回退至 viewBox。
 * 返回 null 表示空画板或无效 SVG（例如宽高为 0）。
 */
export function parseSvgDimensions(svgText: string): SvgDimensions | null {
  const rootMatch = svgText.match(/<svg\b([^>]*)>/i);
  if (!rootMatch) {
    return null;
  }
  const attrs = rootMatch[1];

  const readAttr = (name: string): string | undefined => {
    const re = new RegExp(`\\b${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, 'i');
    const m = attrs.match(re);
    return m ? (m[1] ?? m[2]) : undefined;
  };

  const parseNum = (raw?: string): number => {
    if (!raw) return NaN;
    const trimmed = raw.trim();
    if (trimmed.endsWith('%')) return NaN;
    const num = parseFloat(trimmed);
    return Number.isFinite(num) ? num : NaN;
  };

  let width = parseNum(readAttr('width'));
  let height = parseNum(readAttr('height'));

  if (!(width > 0 && height > 0)) {
    const viewBox = readAttr('viewBox');
    if (viewBox) {
      const parts = viewBox.trim().split(/[\s,]+/).map(Number);
      if (parts.length === 4 && parts.every(Number.isFinite)) {
        width = parts[2];
        height = parts[3];
      }
    }
  }

  if (!(width > 0 && height > 0)) {
    return null;
  }
  return { width, height };
}

/**
 * 计算画板 PNG 渲染目标尺寸：默认 2x（与飞书 UI 导出清晰度一致）。
 * 当 2x 会超过 maxDim 时自动降低放大倍率，但最低保留服务端下发的 1x 原尺寸，避免把大画板压糊。
 */
export function computeBoardRenderSize(
  width: number,
  height: number,
  scale = DEFAULT_BOARD_RENDER_SCALE,
  maxDim = MAX_BOARD_RENDER_DIM,
): SvgDimensions {
  const effectiveScale = Math.max(1, Math.min(scale, maxDim / width, maxDim / height));
  return {
    width: Math.max(1, Math.round(width * effectiveScale)),
    height: Math.max(1, Math.round(height * effectiveScale)),
  };
}

/**
 * 确保根 <svg> 具有明确的 xmlns 与宽高属性，保证浏览器 Image 解码时按预期比例渲染。
 */
export function normalizeSvgForRasterization(svgText: string, width: number, height: number): string {
  return svgText.replace(/<svg\b([^>]*)>/i, (_full, attrs: string) => {
    let next = attrs;
    if (!/\bxmlns\s*=/i.test(next)) {
      next += ' xmlns="http://www.w3.org/2000/svg"';
    }
    if (/\bwidth\s*=/i.test(next)) {
      next = next.replace(/\bwidth\s*=\s*(?:"[^"]*"|'[^']*')/i, `width="${width}"`);
    } else {
      next += ` width="${width}"`;
    }
    if (/\bheight\s*=/i.test(next)) {
      next = next.replace(/\bheight\s*=\s*(?:"[^"]*"|'[^']*')/i, `height="${height}"`);
    } else {
      next += ` height="${height}"`;
    }
    return `<svg${next}>`;
  });
}

/**
 * 在具备 DOM（Image + canvas）的环境中将 SVG 文本光栅化为白底无损 PNG。
 */
export async function renderSvgToPngBlob(
  svgText: string,
  targetWidth: number,
  targetHeight: number,
): Promise<Blob> {
  const svgBlob = new Blob([svgText], { type: 'image/svg+xml;charset=utf-8' });
  const objectUrl = URL.createObjectURL(svgBlob);

  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('SVG 图像解码失败'));
      el.src = objectUrl;
    });

    const canvas = document.createElement('canvas');
    canvas.width = targetWidth;
    canvas.height = targetHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('无法创建 Canvas 2D 上下文');
    }

    // 填充白底，避免透明背景在深色主题或导出后出现黑底/看不清深色文字
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, targetWidth, targetHeight);
    ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

    const pngBlob = await new Promise<Blob | null>(resolve => {
      canvas.toBlob(resolve, 'image/png');
    });
    if (!pngBlob) {
      throw new Error('Canvas 导出 PNG 失败');
    }
    return pngBlob;
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

let creatingOffscreenPromise: Promise<void> | null = null;

async function ensureOffscreenDocument(): Promise<void> {
  if (typeof chrome === 'undefined' || !chrome.offscreen) {
    throw new Error('当前浏览器环境不支持 Offscreen Document，无法渲染画板 SVG');
  }

  const runtimeWithContexts = chrome.runtime as typeof chrome.runtime & {
    getContexts?: (filter: { contextTypes: string[] }) => Promise<unknown[]>;
  };
  if (typeof runtimeWithContexts.getContexts === 'function') {
    const contexts = await runtimeWithContexts.getContexts({
      contextTypes: ['OFFSCREEN_DOCUMENT'],
    });
    if (contexts.length > 0) {
      return;
    }
  } else if (typeof (chrome.offscreen as { hasDocument?: () => Promise<boolean> }).hasDocument === 'function') {
    if (await (chrome.offscreen as { hasDocument: () => Promise<boolean> }).hasDocument()) {
      return;
    }
  }

  if (creatingOffscreenPromise) {
    await creatingOffscreenPromise;
    return;
  }

  creatingOffscreenPromise = (async () => {
    try {
      await chrome.offscreen.createDocument({
        url: BOARD_OFFSCREEN_PATH,
        reasons: [chrome.offscreen.Reason.BLOBS],
        justification: 'Render exported Feishu whiteboard SVG diagrams to PNG using DOM Image and Canvas in Manifest V3.',
      });
    } catch (error) {
      // 兼容低版本 Chrome 无 getContexts 时并发/已存在的提示
      const msg = error instanceof Error ? error.message : String(error);
      if (!msg.includes('Only a single offscreen document')) {
        throw error;
      }
    } finally {
      creatingOffscreenPromise = null;
    }
  })();

  await creatingOffscreenPromise;
}

/**
 * 跨浏览器（Firefox MV2 直用 Background DOM / Chrome & Edge MV3 经 Offscreen 文档）将 SVG 渲染为 PNG。
 */
export async function rasterizeSvgToPng(
  svgText: string,
  targetWidth: number,
  targetHeight: number,
): Promise<Blob> {
  if (typeof document !== 'undefined' && typeof Image !== 'undefined') {
    return await renderSvgToPngBlob(svgText, targetWidth, targetHeight);
  }

  await ensureOffscreenDocument();
  const payload: BoardRenderRequest = {
    target: BOARD_OFFSCREEN_TARGET,
    type: BOARD_OFFSCREEN_RENDER_TYPE,
    svgText,
    width: targetWidth,
    height: targetHeight,
  };
  const response = await chrome.runtime.sendMessage(payload) as BoardRenderResponse | undefined;
  if (!response?.success || !response.dataUrl) {
    throw new Error(response?.error || 'Offscreen 渲染画板 PNG 失败');
  }
  return dataUrlToBlob(response.dataUrl, 'image/png');
}

/**
 * 将画板导出/渲染错误格式化为可读的降级 HTML 提示。
 */
export function formatBoardError(error: unknown, token: string): string {
  const err = error as {
    code?: number;
    msg?: string;
    message?: string;
    response?: { status?: number; data?: { code?: number; msg?: string } };
  };
  const code = err?.code ?? err?.response?.data?.code;
  const status = err?.response?.status;
  const rawMsg = err?.msg ?? err?.response?.data?.msg ?? err?.message ?? String(error);
  const safeToken = escapeHtml(token);

  if (code === 99991672 || code === 99991663 || code === 99991679) {
    return `<p>画板转换失败（缺少应用权限）: ${safeToken}。请在飞书自建应用后台开通 board:whiteboard:node:read 权限并重新发布版本。</p>`;
  }
  if (status === 403) {
    return `<p>画板转换失败（无阅读权限）: ${safeToken}。请确认机器人/应用已获授予该画板的阅读权限。</p>`;
  }
  if (status === 404) {
    return `<p>画板转换失败（画板不存在）: ${safeToken}</p>`;
  }

  return `<p>画板转换失败: ${safeToken}（${escapeHtml(rawMsg)}）</p>`;
}
