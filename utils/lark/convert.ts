import * as lark from "@summer-lights/larksuiteoapi-node-sdk";
import {
  Align,
  BlockType,
  CodeLanguage,
  CodeLanguageValue,
  FontBackgroundColorHex,
  FontColor,
  FontColorHex
} from "@/utils/lark/block_enum";
import { AxiosError } from "axios";
import { NewOSSClient } from "@/utils/robomaster/oss";
import { DownloadFile } from "@/utils/lark/utils";
import { CalculateBlobMD5 } from "@/utils/common/md5";
import {
  classifySheetPermissionError,
  collectSheetMentionUserIds,
  columnIndexToLetter,
  escapeHtml,
  extractSheetErrorDetail,
  formatSheetError,
  MAX_SHEET_COLS,
  MAX_SHEET_ROWS,
  parseSheetBlockToken,
  renderSheetTable,
  SheetCellNoticeFlags,
  SheetMeta,
  SheetValuesResponse,
} from "@/utils/lark/sheet";
import { parseXlsxWorkbookStyles, WorkbookStyleMap } from "@/utils/lark/sheet_xlsx";
import {
  BoardExportResponse,
  computeBoardRenderSize,
  computeSvgSha256Prefix,
  decodeBase64Utf8,
  formatBoardError,
  normalizeSvgForRasterization,
  parseSvgDimensions,
  rasterizeSvgToPng,
} from "@/utils/lark/board";
import { BookmarkMeta, fetchDocsAiMeta, formatHeadingSeqPrefix } from "@/utils/lark/heading_seq";
import katex from "katex";
import { TextElement, TextStyle } from "@summer-lights/larksuiteoapi-node-sdk";
import {
  DevelopersServerRestPostsInfoIdPost200ResponseData,
  DevelopersServerRestWikiNodeNewPostRequestAttachmentsInner, DevelopersServerRestWikiNodeNewPostRequestFileItemsInner
} from "@/utils/robomaster/openapi";
import { Logger } from "tslog";

const logger = new Logger({ name: "lark/convert" });

export interface DocxConvertSource {
  data?: DevelopersServerRestPostsInfoIdPost200ResponseData,
  reuseObjects?: boolean; // 是否复用对象存储已有的图片和文件
  headImgItems?: HeadImgItem[];
}

export interface DocxConvertResult {
  html: string; // 转换后的 HTML 内容
  attachments: DevelopersServerRestWikiNodeNewPostRequestAttachmentsInner[]; // 附件列表
  headImg: string; // 文章头图
  fileItems: DevelopersServerRestWikiNodeNewPostRequestFileItemsInner[]; // 文章内嵌文件
  warnings: string[]; // 转换过程中的权限/降级提示
}

interface HeadImgItem {
  alt: string;
  url: string;
}

/** 转换上下文：缩进、是否在表格单元格内等 */
export interface ConvertOptions {
  indent?: number;
  insideTableCell?: boolean;
}

export class DocxConverter {
  client: lark.Client;
  pageBlock: lark.Block | null = null;
  blockMap: Map<string, lark.Block>;
  onProgress?: (progress: number) => void;
  onIOProgress?: (label: string, progress: number) => void;
  checkCanceled?: () => void;
  source?: DocxConvertSource;
  attachments: DevelopersServerRestWikiNodeNewPostRequestAttachmentsInner[] = [];
  headImgItems: HeadImgItem[] = [];
  fileItems: DevelopersServerRestWikiNodeNewPostRequestFileItemsInner[] = [];
  private warnings: Set<string> = new Set(); // 去重后的转换降级警告
  userCache: Map<string, string> = new Map(); // 用户ID到用户名的映射缓存
  private sheetMetaCache: Map<string, Map<string, SheetMeta>> = new Map(); // spreadsheetToken -> (sheet_id -> SheetMeta)
  private sheetStyleCache: Map<string, WorkbookStyleMap | null> = new Map(); // null 表示已尝试导出但不可用，避免重复请求
  private headingSeqMarkers: Map<string, string> = new Map(); // block_id -> 自动编号文本（来自 docs_ai fetch 补充层）
  private bookmarks: Map<string, BookmarkMeta> = new Map(); // block_id -> 网页书签（旧版 blocks 为 999 Undefined）
  documentId?: string;
  convertUserMentions: boolean; // 是否将 @用户 的 openid 转换为用户名
  forceTableHeader: boolean; // 是否强制为每个表格设置表头
  exportSheetStyles: boolean; // 是否通过临时导出 .xlsx 还原电子表格样式
  colorizeHeadingNumbers: boolean; // 是否为标题自动编号保留飞书蓝色

  constructor(params: {
    client: lark.Client,
    blocks: lark.Block[],
    documentId?: string,
    onProgress?: (progress: number) => void,
    onIOProgress?: (label: string, progress: number) => void,
    checkCanceled?: () => void,
    source?: DocxConvertSource,
    convertUserMentions: boolean,
    forceTableHeader: boolean,
    exportSheetStyles?: boolean,
    colorizeHeadingNumbers?: boolean,
  }) {
    this.client = params.client;
    this.documentId = params.documentId;
    this.blockMap = new Map();
    params.blocks.forEach(block => {
      if (block.block_type === BlockType.Page) {
        this.pageBlock = block;
      }
      if (block.block_id) {
        this.blockMap.set(block.block_id, block);
      }
    });
    this.onProgress = params.onProgress;
    this.onIOProgress = params.onIOProgress;
    this.checkCanceled = params.checkCanceled;
    // 解析来源
    this.source = params.source;
    if (this.source) {
      // 解析头图列表
      this.source.headImgItems = JSON.parse(this.source.data?.headImg || '[]');
    }
    this.convertUserMentions = params.convertUserMentions;
    this.forceTableHeader = params.forceTableHeader;
    this.exportSheetStyles = params.exportSheetStyles !== false;
    this.colorizeHeadingNumbers = params.colorizeHeadingNumbers !== false;
  }

  // 获取指定ID的块
  GetBlockById(blockId: string): lark.Block | undefined {
    return this.blockMap.get(blockId);
  }

  // 获取指定块的所有子块
  GetChildren(blockId: string): lark.Block[] {
    let block = this.GetBlockById(blockId);
    if (block) {
      let children: lark.Block[] = [];
      if (block.children) {
        block.children.forEach(childId => {
          let childBlock = this.GetBlockById(childId);
          if (childBlock) {
            children.push(childBlock);
          }
        });
      }
      return children;
    }
    return [];
  }

  // 收集所有需要转换的用户ID
  private collectUserIds(block: lark.Block, userIds: Set<string>): void {
    // 检查当前块中的用户提及
    if (block.text?.elements) {
      block.text.elements.forEach(element => {
        if (element.mention_user?.user_id) {
          userIds.add(element.mention_user.user_id);
        }
      });
    }
    if (block.bullet?.elements) {
      block.bullet.elements.forEach(element => {
        if (element.mention_user?.user_id) {
          userIds.add(element.mention_user.user_id);
        }
      });
    }
    if (block.ordered?.elements) {
      block.ordered.elements.forEach(element => {
        if (element.mention_user?.user_id) {
          userIds.add(element.mention_user.user_id);
        }
      });
    }
    if (block.code?.elements) {
      block.code.elements.forEach(element => {
        if (element.mention_user?.user_id) {
          userIds.add(element.mention_user.user_id);
        }
      });
    }
    // 递归处理子块
    if (block.children) {
      block.children.forEach(childId => {
        const childBlock = this.GetBlockById(childId);
        if (childBlock) {
          this.collectUserIds(childBlock, userIds);
        }
      });
    }
  }

  // 批量获取用户信息
  private async batchFetchUserInfo(userIds: string[]): Promise<void> {
    if (userIds.length === 0) {
      return;
    }
    try {
      const response = await this.client.contact.v3.user.batch({
        params: {
          user_ids: userIds,
          user_id_type: 'open_id',
          department_id_type: 'open_department_id',
        },
      });
      if (response.data?.items) {
        response.data.items.forEach((user: any) => {
          if (user.open_id && user.name) {
            this.userCache.set(user.open_id, user.name);
          }
        });
      }
    } catch (error) {
      logger.error('Failed to batch fetch user info:', error);
      // 如果批量获取失败，不影响转换流程，使用 open_id 作为 fallback
    }
  }

  private needsDocsAiMeta(): boolean {
    for (const block of this.blockMap.values()) {
      const bt = block.block_type as BlockType;
      if ((bt >= BlockType.Heading1 && bt <= BlockType.Heading9) || bt === BlockType.Undefined) {
        return true;
      }
    }
    return false;
  }

  private async loadDocsAiMeta(): Promise<void> {
    if (!this.documentId || !this.needsDocsAiMeta()) {
      return;
    }
    try {
      this.checkCanceled?.();
      const meta = await fetchDocsAiMeta(this.client, this.documentId);
      this.headingSeqMarkers = meta.headingSeqMarkers;
      this.bookmarks = meta.bookmarks;
    } catch (error) {
      if (error instanceof Error && error.message === '转换已取消') {
        throw error;
      }
      logger.warn('Failed to fetch docs_ai meta, continuing without heading numbers / bookmarks:', this.documentId, error);
      this.headingSeqMarkers = new Map();
      this.bookmarks = new Map();
    }
  }

  async Convert(): Promise<DocxConvertResult> {
    if (this.pageBlock) {
      // 如果需要获取用户姓名，先收集所有用户ID并批量获取用户信息
      if (this.convertUserMentions) {
        const userIds = new Set<string>();
        this.collectUserIds(this.pageBlock, userIds);
        if (userIds.size > 0) {
          await this.batchFetchUserInfo(Array.from(userIds));
        }
      }

      // 混合方案：仅在存在标题块或 Undefined（可能是网页书签）时拉取一次 docs_ai 补充元数据
      await this.loadDocsAiMeta();

      const html = await this.ConvertBlockToHTML(this.pageBlock);
      return {
        html,
        attachments: this.attachments,
        headImg: JSON.stringify(this.headImgItems),
        fileItems: this.fileItems,
        warnings: Array.from(this.warnings),
      };
    }
    throw new Error("Invalid page block");
  }

  async ConvertPageToHTML(): Promise<string> {
    if (this.pageBlock) {
      return await this.ConvertBlockToHTML(this.pageBlock);
    }
    throw new Error("Invalid page block");
  }

  // 转换指定块及其子块为HTML
  async ConvertBlockToHTML(block: lark.Block, options?: ConvertOptions): Promise<string> {
    switch (block.block_type as BlockType) {
      case BlockType.Page:
        return await this.ConvertPageBlock(block);
      case BlockType.Text:
      case BlockType.Heading1:
      case BlockType.Heading2:
      case BlockType.Heading3:
      case BlockType.Heading4:
      case BlockType.Heading5:
      case BlockType.Heading6:
      case BlockType.Heading7:
      case BlockType.Heading8:
      case BlockType.Heading9:
      case BlockType.Bullet:
      case BlockType.Ordered:
      case BlockType.Code:
        return await this.ConvertTextBlock(block, options);
      case BlockType.Quote:
      case BlockType.QuoteContainer:
        return await this.ConvertQuoteBlock(block);
      case BlockType.Todo:
        return await this.ConvertTodoBlock(block);
      case BlockType.Bitable:
        return `<p>暂不支持多维表格: ${block.bitable?.token}</p>`;
      case BlockType.Callout:
        return await this.ConvertCalloutBlock(block);
      case BlockType.ChatCard:
        return await this.ConvertChatCardBlock(block);
      case BlockType.Diagram:
        return await this.ConvertDiagramBlock(block);
      case BlockType.Divider:
        return await this.ConvertDividerBlock(block);
      case BlockType.File:
        return await this.ConvertFileBlock(block);
      case BlockType.Grid:
        return await this.ConvertGridBlock(block);
      case BlockType.GridColumn:
        return await this.ConvertGridColumnBlock(block);
      case BlockType.Iframe:
        return await this.ConvertIframeBlock(block);
      case BlockType.Image:
        return await this.ConvertImageBlock(block);
      case BlockType.Isv:
        return `<p>暂不支持开放平台小组件: ${block.isv?.component_id}</p>`;
      case BlockType.Mindnote:
        return `<p>暂不支持思维笔记: ${block.mindnote?.token}</p>`;
      case BlockType.Sheet:
        return await this.ConvertSheetBlock(block);
      case BlockType.Table:
        return await this.ConvertTableBlock(block);
      case BlockType.TableCell:
        return await this.ConvertTableCellBlock(block, options);
      case BlockType.View:
        return await this.ConvertViewBlock(block);
      case BlockType.Task:
        return `<p>暂不支持任务: ${block.task?.task_id}</p>`;
      case BlockType.Okr:
        return `<p>暂不支持 OKR: ${block.okr?.okr_id}</p>`;
      case BlockType.OkrObjective:
      case BlockType.OkrKeyResult:
      case BlockType.OkrProgress:
        return `<p>暂不支持 OKR 相关块: ${block.block_type}</p>`;
      case BlockType.AddOns:
        return `<p>暂不支持新版文档小组件: ${block.add_ons?.component_type_id}</p>`;
      case BlockType.JiraIssue:
        return `<p>暂不支持 Jira 问题: ${block.jira_issue?.id}</p>`;
      case BlockType.WikiCatalog:
        return `<p>暂不支持 Wiki 子页面列表（旧版）: ${block.wiki_catalog?.wiki_token}</p>`;
      case BlockType.Board:
        return await this.ConvertBoardBlock(block);
      case BlockType.Agenda:
      case BlockType.AgendaItem:
      case BlockType.AgendaItemTitle:
      case BlockType.AgendaItemContent:
        return `<p>暂不支持议程相关块: ${block.block_type}</p>`;
      case BlockType.LinkPreview:
        return `<p>暂不支持链接预览: ${block.link_preview?.url_type}</p>`;
      case BlockType.SourceSynced:
        return `<p>暂不支持源同步块: ${block.block_id}</p>`;
      case BlockType.ReferenceSynced:
        return `<p>暂不支持引用同步块: ${block.block_id}</p>`;
      case BlockType.SubPageList:
        return `<p>暂不支持 Wiki 子页面列表（新版）: ${block.sub_page_list?.wiki_token}</p>`;
      case BlockType.AITemplate:
        return `<p>暂不支持 AI 模板: ${block.block_id}</p>`;
      case BlockType.Undefined: {
        const bookmark = block.block_id ? this.bookmarks.get(block.block_id) : undefined;
        if (bookmark) {
          return `<p><a href="${escapeHtml(bookmark.href)}" target="_blank">${escapeHtml(bookmark.name || bookmark.href)}</a></p>`;
        }
        return `<p>暂不支持未定义块: ${escapeHtml(block.block_id || '')}</p>`;
      }
      default:
        return `<p>不支持的 Block 类型: ${block.block_type}</p>`;
    }
  }

  // 转换页面块为HTML
  async ConvertPageBlock(block: lark.Block): Promise<string> {
    let html = '';
    let children = this.GetChildren(block.block_id!);

    let ulArr = [] as string[]; // 用于存储未闭合的ul标签
    let olArr = [] as string[]; // 用于存储未闭合的ol标签

    const convertUnclosedTags = () => {
      let tempHtml = '';
      if (ulArr.length > 0) {
        tempHtml += `<ul>${ulArr.join('')}</ul>`;
        ulArr = [];
      }
      if (olArr.length > 0) {
        tempHtml += `<ol>${olArr.join('')}</ol>`;
        olArr = [];
      }
      return tempHtml;
    }

    for (const [index, child] of children.entries()) {
      this.checkCanceled?.();
      this.onProgress?.(index / children.length);
      const childHtml = await this.ConvertBlockToHTML(child);
      switch (child.block_type) {
        case BlockType.Bullet:
          ulArr.push(childHtml);
          break;
        case BlockType.Ordered:
          olArr.push(childHtml);
          break;
        default:
          // 在遇到非列表块时，先处理未闭合的列表标签
          html += convertUnclosedTags();
          html += childHtml;
          break;
      }
    }
    // 最后处理未闭合的列表标签
    html += convertUnclosedTags();
    if (html.length == 0) {
      // 空页面块，添加一个空的段落
      html = '<p><br></p>';
    }

    this.onProgress?.(1);
    return html;
  }

  // 转换文本块为HTML（options.insideTableCell 时将列表转为带前缀的段落，避免论坛表格内 ul/ol/li 导致文字丢失）
  async ConvertTextBlock(block: lark.Block, options?: ConvertOptions): Promise<string> {
    let html: string;
    const inCell = options?.insideTableCell;
    const indent = options?.indent ?? 0;
    switch (block.block_type as BlockType) {
      case BlockType.Text:
        html = this.ConvertCommonTextBlock('p', block.text?.elements || [], block.text?.style, indent);
        break;
      case BlockType.Heading1:
        html = this.ConvertHeadingBlock('h1', block, block.heading1?.elements || [], block.heading1?.style);
        break;
      case BlockType.Heading2:
        html = this.ConvertHeadingBlock('h2', block, block.heading2?.elements || [], block.heading2?.style);
        break;
      case BlockType.Heading3:
        html = this.ConvertHeadingBlock('h3', block, block.heading3?.elements || [], block.heading3?.style);
        break;
      case BlockType.Heading4:
        html = this.ConvertHeadingBlock('h4', block, block.heading4?.elements || [], block.heading4?.style);
        break;
      case BlockType.Heading5:
        html = this.ConvertHeadingBlock('h5', block, block.heading5?.elements || [], block.heading5?.style);
        break;
      case BlockType.Heading6:
        html = this.ConvertHeadingBlock('h6', block, block.heading6?.elements || [], block.heading6?.style);
        break;
      case BlockType.Heading7:
        html = this.ConvertHeadingBlock('h7', block, block.heading7?.elements || [], block.heading7?.style);
        break;
      case BlockType.Heading8:
        html = this.ConvertHeadingBlock('h8', block, block.heading8?.elements || [], block.heading8?.style);
        break;
      case BlockType.Heading9:
        html = this.ConvertHeadingBlock('h9', block, block.heading9?.elements || [], block.heading9?.style);
        break;
      case BlockType.Bullet: {
        const bulletContent = (block.bullet?.elements || []).map(e => this.ConvertTextElementToHTML(e)).join('');
        if (inCell) {
          const indentStr = indent > 0 ? '&nbsp;&nbsp;&nbsp;&nbsp;'.repeat(indent) : '';
          html = `<p>${indentStr}• ${bulletContent}</p>`;
        } else {
          html = `<li>${bulletContent}</li>`;
        }
        break;
      }
      case BlockType.Ordered: {
        const orderedContent = (block.ordered?.elements || []).map(e => this.ConvertTextElementToHTML(e)).join('');
        const rawSequence = block.ordered?.style?.sequence;
        let sequence: string;
        if (rawSequence && rawSequence !== 'auto') {
          sequence = rawSequence;
        } else {
          // auto：取同级有序列表中的序号（上一同级有序项序号 +1）
          const parentId = (block as lark.Block & { parent_id?: string }).parent_id;
          const siblings = parentId ? this.GetChildren(parentId) : [];
          const orderedSiblings = siblings.filter(b => b.block_type === BlockType.Ordered);
          const myIndex = orderedSiblings.findIndex(b => b.block_id === block.block_id);
          sequence = String(myIndex >= 0 ? myIndex + 1 : 1);
        }
        if (inCell) {
          const indentStr = indent > 0 ? '&nbsp;&nbsp;&nbsp;&nbsp;'.repeat(indent) : '';
          html = `<p>${indentStr}${sequence}. ${orderedContent}</p>`;
        } else {
          html = `<li>${orderedContent}</li>`;
        }
        break;
      }
      case BlockType.Code:
        const className = CodeLanguageValue[block.code?.style?.language as CodeLanguage];
        html = `<pre><code class="${className}">${block.code?.elements.map(e => this.ConvertTextElementToHTML(e)).join('')}</code></pre>`;
        break;
      default:
        return `<p>不支持的文本 Block 类型: ${block.block_type}</p>`;
    }

    // 处理子块
    let children = this.GetChildren(block.block_id!);
    if (children.length === 0) {
      // 没有子块，直接返回当前HTML
      return html;
    }

    let listHtml = '';
    let ulArr = [] as string[]; // 用于存储未闭合的ul标签
    let olArr = [] as string[]; // 用于存储未闭合的ol标签

    // 处理子块
    const childOptions: ConvertOptions = { ...options, indent: indent + 1 };
    for (const [index, child] of children.entries()) {
      this.checkCanceled?.();
      const childHtml = await this.ConvertBlockToHTML(child, childOptions);

      // 表格单元格内不使用 ul/ol，直接拼接（子块已是带前缀的 <p>）
      if (inCell) {
        listHtml += childHtml;
      } else if (child.block_type === BlockType.Bullet) {
        ulArr.push(childHtml);
      } else if (child.block_type === BlockType.Ordered) {
        olArr.push(childHtml);
      } else {
        // 如果有未闭合的列表标签，先闭合它们
        if (ulArr.length > 0) {
          listHtml += `<ul>${ulArr.join('')}</ul>`;
          ulArr = [];
        }
        if (olArr.length > 0) {
          listHtml += `<ol>${olArr.join('')}</ol>`;
          olArr = [];
        }
        // 添加非列表内容
        listHtml += childHtml;
      }
    }

    // 处理剩余的未闭合列表标签
    if (ulArr.length > 0) {
      listHtml += `<ul>${ulArr.join('')}</ul>`;
    }
    if (olArr.length > 0) {
      listHtml += `<ol>${olArr.join('')}</ol>`;
    }
    html += listHtml;

    return html;
  }

  // 标题块转换（支持注入飞书自动编号 seq-marker）
  private ConvertHeadingBlock(tag: string, block: lark.Block, elements: Array<TextElement>, style?: TextStyle): string {
    const seqMarker = block.block_id ? this.headingSeqMarkers.get(block.block_id) : undefined;
    const prefix = seqMarker ? formatHeadingSeqPrefix(seqMarker, this.colorizeHeadingNumbers) : '';
    return this.ConvertCommonTextBlock(tag, elements, style, 0, prefix);
  }

  // 通用文本块转换
  private ConvertCommonTextBlock(tag: string, elements: Array<TextElement>, style?: TextStyle, indent: number = 0, prefixHtml: string = ''): string {
    const styleStr = this.ConvertTextStyleToHTML(style);
    let content = prefixHtml + elements.map(e => this.ConvertTextElementToHTML(e)).join('');
    // 计算实际缩进：基础缩进 + indentation_level 额外缩进
    let actualIndent = indent;
    if (style?.indentation_level === 'OneLevelIndent') {
      actualIndent += 1;
    }
    if (actualIndent > 0) {
      // 缩进内容
      content = '&nbsp;&nbsp;&nbsp;&nbsp;'.repeat(actualIndent) + content;
    }
    if (styleStr && styleStr.length > 0) {
      return `<${tag} style="${styleStr}">${content}</${tag}>`;
    } else {
      return `<${tag}>${content}</${tag}>`;
    }
  }

  // 转换 TextStyle
  private ConvertTextStyleToHTML(style: lark.TextStyle | undefined): string {
    if (!style) return '';
    let styleStr: string[] = [];
    if (style.align) {
      switch (style.align) {
        case Align.LEFT:
          // 默认左对齐，无需特别处理
          break;
        case Align.CENTER:
          styleStr.push('text-align: center;');
          break;
        case Align.RIGHT:
          styleStr.push('text-align: right;');
          break;
      }
    }

    return styleStr.join(' ');
  }

  // 转换 TextElement 为HTML
  private ConvertTextElementToHTML(element: lark.TextElement): string {
    let html = '';
    let text_element_style: lark.TextElementStyle | undefined;
    if (element.text_run) {
      // 文本（需 HTML 转义，避免 <div> / #include <stdio.h> / & 等被浏览器当作标签吞掉）
      html = escapeHtml(element.text_run.content);
      text_element_style = element.text_run.text_element_style;
    } else if (element.mention_user) {
      // @用户
      const userId = element.mention_user.user_id;
      const userName = this.userCache.get(userId);
      if (userName) {
        html = escapeHtml(userName);
      } else {
        html = `@${escapeHtml(userId)}`;
      }
      text_element_style = element.mention_user.text_element_style;
    } else if (element.mention_doc) {
      // @文档
      const { title, url } = element.mention_doc;
      html = `<a href="${escapeHtml(url || '')}" target="_blank">${escapeHtml(title || '')}</a>`;
      text_element_style = element.mention_doc.text_element_style;
    } else if (element.reminder) {
      // 日期提醒
      const { notify_time } = element.reminder;
      const date = new Date(parseInt(notify_time));
      html = `[提醒: ${date.toISOString()}]`;
      text_element_style = element.reminder.text_element_style;
    } else if (element.file) {
      // 内联文件
      const { file_token } = element.file;
      html = `[文件: ${escapeHtml(file_token || '')}]`;
      text_element_style = element.file.text_element_style;
    } else if (element.equation) {
      // 公式
      // 使用 KaTeX 渲染公式为 MathML
      let katexHtml = katex.renderToString(element.equation.content, {
        displayMode: true,
        output: 'mathml',
      });
      // 去除最外层的 <span> 标签
      katexHtml = katexHtml.replace(/^<span[^>]*>/, '').replace(/<\/span>$/, '');
      // 拼接 data-w-e-type 等属性，方便编辑器识别
      html = `<span style="display: inline-block; color: rgba(0,0,0,0.85); cursor: pointer; user-select: none;" data-w-e-type="mathLatex" data-w-e-is-inline data-content="${escapeHtml(element.equation.content)}">${katexHtml}</span>`;
      text_element_style = element.equation.text_element_style;
    } else {
      // 其他类型暂不支持
      return `<span>[不支持的元素]</span>`;
    }

    // 处理文本样式
    if (text_element_style) {
      let style: string[] = [];
      if (text_element_style.bold) {
        html = `<strong>${html}</strong>`;
      }
      if (text_element_style.italic) {
        html = `<em>${html}</em>`;
      }
      if (text_element_style.underline) {
        html = `<u>${html}</u>`;
      }
      if (text_element_style.strikethrough) {
        html = `<s>${html}</s>`;
      }
      if (text_element_style.inline_code) {
        html = `<code>${html}</code>`;
      }
      if (text_element_style.text_color) {
        const color = FontColorHex[text_element_style.text_color as FontColor];
        if (color) {
          style.push(`color: ${color};`);
        }
      }
      if (text_element_style.background_color) {
        const color = FontBackgroundColorHex[text_element_style.background_color as FontColor];
        if (color) {
          style.push(`background-color: ${color};`);
        }
      }
      if (text_element_style.link) {
        // 去除URL转义并做 HTML 属性转义
        const url = decodeURIComponent(text_element_style.link.url);
        html = `<a href="${escapeHtml(url)}" target="_blank">${html}</a>`;
      }
      if (style.length > 0) {
        html = `<span style="${style.join(' ')}">${html}</span>`;
      }
    }

    return html;
  }

  // 转换引用块为HTML
  async ConvertQuoteBlock(block: lark.Block): Promise<string> {
    let html = '<blockquote>';
    let children = this.GetChildren(block.block_id!);
    for (const child of children) {
      this.checkCanceled?.();
      html += await this.ConvertBlockToHTML(child);
    }
    html += '</blockquote>';
    return html;
  }

  // 转换待办事项块为HTML
  async ConvertTodoBlock(block: lark.Block): Promise<string> {
    let done = block.todo?.style?.done
    return `<div data-w-e-type="todo"><input type="checkbox" disabled ${done ? 'checked' : ''}>${block.todo?.elements.map(e => `<span>${escapeHtml(e.text_run?.content || '')}</span>`).join('')}</div>`;
  }

  // 转换高亮块为HTML
  async ConvertCalloutBlock(block: lark.Block): Promise<string> {
    // 论坛没有高亮块的概念，只能转换为纯文本
    const children = this.GetChildren(block.block_id!);
    let html = '';
    for (const child of children) {
      this.checkCanceled?.();
      html += await this.ConvertBlockToHTML(child);
    }
    return `<div class="callout">${html}</div>`;
  }

  // 转换会话卡片为HTML
  async ConvertChatCardBlock(block: lark.Block): Promise<string> {
    if (!block.chat_card) return `<p>无效的会话卡片 Block: ${block.block_id}</p>`;
    const card = block.chat_card;
    try {
      // 获取分享链接
      const linkResp = await this.client.im.chat.link({
        path: {
          chat_id: card.chat_id
        },
        data: {
          validity_period: 'year',
        }
      });
      const shareLink = linkResp.data?.share_link;
      return `<a href="${shareLink}" target="_blank">跳转到飞书会话</a>`;
    } catch (error: AxiosError<any> | any) {
      logger.debug('Error generating chat link:', error);
      return `<p>生成会话链接失败: ${error.response?.data?.msg}</p>`;
    }
  }

  // 转换流程图 & UML 块为HTML
  async ConvertDiagramBlock(block: lark.Block): Promise<string> {
    // 旧版组件不提供支持
    return `<p>不支持旧版流程图 & UML 块</p>`;
  }

  // 转换分割线为HTML
  async ConvertDividerBlock(block: lark.Block): Promise<string> {
    return '<hr />';
  }

  // 判断文件是否为视频文件
  private isVideoFile(fileName: string): boolean {
    const videoExtensions = ['.mp4', '.mov', '.avi', '.mkv', '.webm', '.flv', '.wmv', '.m4v', '.3gp', '.ogv'];
    const lowerFileName = fileName.toLowerCase();
    return videoExtensions.some(ext => lowerFileName.endsWith(ext));
  }

  // 获取视频文件的 MIME 类型
  private getVideoMimeType(fileName: string): string {
    const lowerFileName = fileName.toLowerCase();
    if (lowerFileName.endsWith('.mp4') || lowerFileName.endsWith('.m4v')) {
      return 'video/mp4';
    } else if (lowerFileName.endsWith('.mov')) {
      return 'video/quicktime';
    } else if (lowerFileName.endsWith('.avi')) {
      return 'video/x-msvideo';
    } else if (lowerFileName.endsWith('.mkv')) {
      return 'video/x-matroska';
    } else if (lowerFileName.endsWith('.webm')) {
      return 'video/webm';
    } else if (lowerFileName.endsWith('.flv')) {
      return 'video/x-flv';
    } else if (lowerFileName.endsWith('.wmv')) {
      return 'video/x-ms-wmv';
    } else if (lowerFileName.endsWith('.ogv')) {
      return 'video/ogg';
    } else if (lowerFileName.endsWith('.3gp')) {
      return 'video/3gpp';
    }
    // 默认返回 mp4
    return 'video/mp4';
  }

  // 转换文件块为HTML
  async ConvertFileBlock(block: lark.Block): Promise<string> {
    if (!block.file) return `<p>无效的文件 Block: ${block.block_id}</p>`;
    const token = block.file?.token!;
    // 优先复用已经上传的文件
    const fileItem = this.source?.data?.fileItems?.find(item => item.src.includes(token));
    if (fileItem && this.source?.reuseObjects) {
      // logger.debug('Reusing existing file:', fileItem.src);
      this.attachments.push({
        name: fileItem.name,
        src: fileItem.src,
      });
      this.fileItems.push({
        md5: fileItem.md5,
        name: fileItem.name,
        src: fileItem.src,
        len: fileItem.len,
      });
      // 判断是否为视频文件
      if (this.isVideoFile(fileItem.name)) {
        const mimeType = this.getVideoMimeType(fileItem.name);
        return `<div data-w-e-type="video" data-w-e-is-void>\n <video poster="" controls="true" width="auto" height="auto" data-file-md5="${fileItem.md5}" data-file-len="${fileItem.len}" data-file-name="${fileItem.name}">\n\t\t<source src="${fileItem.src}" type="${mimeType}" />\n\t</video>\n</div>`;
      }
      return `<p><a data-w-e-type="attachment" data-w-e-is-void data-w-e-is-inline href="${fileItem.src}" data-file-name="${fileItem.name}"
      data-file-md5="${fileItem.md5}" data-file-len="${fileItem.len}" data-file-key="" data-file-state="uploadSuccess">${fileItem.name}</a></p>`;
    }
    try {
      const name = block.file?.name || 'file';
      // 下载文件（0 ~ 0.3）
      this.onIOProgress?.(`下载文件 ${name}`, 0);
      const file = await DownloadFile(this.client, token!, p => {
        this.checkCanceled?.();
        this.onIOProgress?.(`下载文件 ${name}`, p * 0.3);
      });
      const size = file.size || 0;
      // 计算文件 MD5
      const md5 = await CalculateBlobMD5(file);
      // 上传到阿里云 OSS
      // useFetch:true 模式下 Fetch API 不支持上传进度，改用 multipartUpload 分块上传，每块完成时回调一次 progress
      const safeName = name.replace(/[\\/]/g, '_');
      const oss = await NewOSSClient(`${token}_${safeName}`); // 使用文件 token 作为对象键前缀（避免包含路径分隔符触发 oss-sts 参数非法），以便于再次上传时判断是否需要跳过
      const object = oss.data.objectKey;
      await oss.client.multipartUpload(object, file, {
        parallel: 1,
        partSize: 256 * 1024, // 256 KB / chunk，兼顾进度粒度与请求数量
        headers: { 'Content-Disposition': `attachment; filename="${encodeURIComponent(name)}"` },
        progress: (p: number) => {
          this.checkCanceled?.();
          this.onIOProgress?.(`上传文件 ${name}`, 0.3 + p * 0.7);
        },
      });
      this.onIOProgress?.(`上传文件 ${name}`, 1);
      const uploadedUrl = `https://${oss.data.cloudBucketName}.${oss.data.endpointUrl}/${object}`;
      {
        // 幽默论坛
        // fileItems 中存在 URL 编码的链接会返回 500 Internal Server Error
        // 因此在调用论坛接口前需要进行 URL 解码
        const decodedUrl = decodeURIComponent(uploadedUrl);
        logger.debug('Uploaded file to OSS:', decodedUrl);
        // 记录附件
        this.attachments.push({
          name,
          src: decodedUrl,
        });
        // 记录文件项
        this.fileItems.push({
          md5,
          name,
          src: decodedUrl,
          len: size,
        });
        // 判断是否为视频文件
        if (this.isVideoFile(name)) {
          const mimeType = this.getVideoMimeType(name);
          return `<div data-w-e-type="video" data-w-e-is-void>\n <video poster="" controls="true" width="auto" height="auto" data-file-md5="${md5}" data-file-len="${size}" data-file-name="${name}">\n\t\t<source src="${decodedUrl}" type="${mimeType}" />\n\t</video>\n</div>`;
        }
        return `<p><a data-w-e-type="attachment" data-w-e-is-void data-w-e-is-inline href="${decodedUrl}" data-file-name="${name}"
        data-file-md5="${md5}" data-file-len="${size}" data-file-key="${object}" data-file-state="uploadSuccess">${name}</a></p>`;
      }
    } catch (error) {
      if (error instanceof Error && error.message === '转换已取消') throw error;
      this.onIOProgress?.(block.file?.name || 'file', 1);
      console.error('Error uploading file:', error);
      return `<p>文件处理失败: ${block.file?.name} ${error instanceof Error ? error.message : String(error)}</p>`;
    }
  }

  // 转换分栏块为HTML
  async ConvertGridBlock(block: lark.Block): Promise<string> {
    // 论坛没有分栏的概念，使用一行多列的表格来模拟
    const children = this.GetChildren(block.block_id!);
    let html = `<table data-new-ship='yes' data-font-node='' data-topic='' style="width: 100%; table-layout: fixed;"><tbody><tr>`;
    for (const child of children) {
      this.checkCanceled?.();
      html += `<td colspan="1" rowspan="1" width="auto" style="vertical-align: top;">${await this.ConvertBlockToHTML(child)}</td>`;
    }
    html += `</tr></tbody></table>`;
    return html;
  }

  // 转换分栏列块为HTML
  async ConvertGridColumnBlock(block: lark.Block): Promise<string> {
    const children = this.GetChildren(block.block_id!);
    let html = '';
    for (const child of children) {
      html += await this.ConvertBlockToHTML(child);
    }
    return html;
  }

  // 转换嵌入块为HTML
  async ConvertIframeBlock(block: lark.Block): Promise<string> {
    // 论坛不支持外站的 iframe 嵌入，实际上无法正常显示
    if (!block.iframe) return `<p>无效的嵌入 Block: ${block.block_id}</p>`;
    return `<iframe src="${block.iframe?.component.url}" width="100%" allowfullscreen></iframe>`;
  }

  // 转换图片块为HTML
  async ConvertImageBlock(block: lark.Block): Promise<string> {
    if (!block.image?.token) return `<p>无效的图片 Block: ${block.block_id}</p>`;
    const token = block.image.token!;
    const caption = block.image.caption?.content;
    const altText = caption || 'Image';
    // 优先复用已经上传的图片
    const headImgItem = this.source?.headImgItems?.find(item => item.url.includes(token));
    if (headImgItem && this.source?.reuseObjects) {
      // logger.debug('Reusing existing image:', headImgItem.url);
      this.headImgItems.push(headImgItem);
      const imgHtml = `<img src="${headImgItem.url}" alt="${altText}" />`;
      if (caption) {
        return `<p>${imgHtml}</p><p style="text-align: center;">${caption}</p>`;
      }
      return `<p>${imgHtml}</p>`;
    }
    try {
      const imgName = altText !== 'Image' ? altText : token.slice(-8);
      // 下载图片（0 ~ 0.3）
      this.onIOProgress?.(`下载图片 ${imgName}`, 0);
      const image = await DownloadFile(this.client, token, p => {
        this.checkCanceled?.();
        this.onIOProgress?.(`下载图片 ${imgName}`, p * 0.3);
      });
      // 上传到阿里云 OSS
      // useFetch:true 模式下 Fetch API 不支持上传进度，改用 multipartUpload 分块上传，每块完成时回调一次 progress
      const oss = await NewOSSClient(token);
      const object = oss.data.objectKey;
      await oss.client.multipartUpload(object, image, {
        parallel: 1,
        partSize: 256 * 1024, // 256 KB / chunk
        progress: (p: number) => {
          this.checkCanceled?.();
          this.onIOProgress?.(`上传图片 ${imgName}`, 0.3 + p * 0.7);
        },
      });
      this.onIOProgress?.(`上传图片 ${imgName}`, 1);
      const imageUrl = `https://${oss.data.cloudBucketName}.${oss.data.endpointUrl}/${object}`;
      // logger.debug('Uploaded image to OSS:', imageUrl);
      this.headImgItems.push({ alt: altText, url: imageUrl });
      const imgHtml = `<img src="${imageUrl}" alt="${altText}" />`;
      if (caption) {
        return `<p>${imgHtml}</p><p style="text-align: center;">${caption}</p>`;
      }
      return `<p>${imgHtml}</p>`;
    } catch (error) {
      if (error instanceof Error && error.message === '转换已取消') throw error;
      this.onIOProgress?.(`上传 ${token.slice(-8)}`, 1);
      console.error('Error uploading image:', error);
      return `<p>图片处理失败: ${token} ${error instanceof Error ? error.message : String(error)}</p>`;
    }
  }

  private wrapBoardImageHtml(imageUrl: string, align?: number): string {
    const imgHtml = `<img src="${imageUrl}" alt="画板" />`;
    if (align === Align.CENTER) {
      return `<p style="text-align: center;">${imgHtml}</p>`;
    }
    if (align === Align.RIGHT) {
      return `<p style="text-align: right;">${imgHtml}</p>`;
    }
    return `<p>${imgHtml}</p>`;
  }

  // 转换画板块为高清 PNG 图片（导出 SVG 后经 DOM/Offscreen 2x 栅格化并上传 OSS）
  async ConvertBoardBlock(block: lark.Block): Promise<string> {
    const token = block.board?.token;
    if (!token) {
      return `<p>无效的画板 Block: ${escapeHtml(block.block_id || '')}</p>`;
    }
    const align = block.board?.align;
    const shortName = token.slice(-8);

    try {
      this.checkCanceled?.();
      this.onIOProgress?.(`导出画板 ${shortName}`, 0);
      const exportResp = await this.client.request<BoardExportResponse>({
        method: 'POST',
        url: `/open-apis/board/v1/whiteboards/${encodeURIComponent(token)}/export`,
        data: {
          export_type: 'svg',
        },
      });
      if (exportResp.code !== undefined && exportResp.code !== 0) {
        throw Object.assign(new Error(exportResp.msg || `code=${exportResp.code}`), {
          code: exportResp.code,
          msg: exportResp.msg,
        });
      }

      const content = exportResp.data?.content;
      if (!content) {
        throw new Error('画板导出内容为空');
      }

      const svgText = decodeBase64Utf8(content);
      const dims = parseSvgDimensions(svgText);
      if (!dims) {
        this.onIOProgress?.(`画板 ${shortName}`, 1);
        return `<p>（空画板）</p>`;
      }

      // 画板内容原地修改后 token 不变，需结合 SVG 内容 SHA-256 指纹判断是否可复用已上传图片
      const svgHash = await computeSvgSha256Prefix(svgText, 12);
      const reuseKey = `${token}_${svgHash}`;
      const headImgItem = this.source?.headImgItems?.find(item => item.url.includes(reuseKey));
      if (headImgItem && this.source?.reuseObjects) {
        this.headImgItems.push(headImgItem);
        this.onIOProgress?.(`复用画板 ${shortName}`, 1);
        return this.wrapBoardImageHtml(headImgItem.url, align);
      }

      const targetSize = computeBoardRenderSize(dims.width, dims.height);
      const normalizedSvg = normalizeSvgForRasterization(svgText, targetSize.width, targetSize.height);

      this.checkCanceled?.();
      this.onIOProgress?.(`渲染画板 ${shortName}`, 0.25);
      const pngBlob = await rasterizeSvgToPng(normalizedSvg, targetSize.width, targetSize.height);

      this.checkCanceled?.();
      const oss = await NewOSSClient(`${reuseKey}.png`);
      const object = oss.data.objectKey;
      await oss.client.multipartUpload(object, pngBlob, {
        parallel: 1,
        partSize: 256 * 1024,
        progress: (p: number) => {
          this.checkCanceled?.();
          this.onIOProgress?.(`上传画板 ${shortName}`, 0.4 + p * 0.6);
        },
      });
      this.onIOProgress?.(`上传画板 ${shortName}`, 1);
      const imageUrl = `https://${oss.data.cloudBucketName}.${oss.data.endpointUrl}/${object}`;
      this.headImgItems.push({ alt: '画板', url: imageUrl });
      return this.wrapBoardImageHtml(imageUrl, align);
    } catch (error) {
      if (error instanceof Error && error.message === '转换已取消') {
        throw error;
      }
      this.onIOProgress?.(`画板 ${shortName}`, 1);
      const kind = classifySheetPermissionError(error);
      if (kind === 'missing_app_scope') {
        this.warnings.add('缺少读取权限，画板未转换（board:whiteboard:node:read）');
      } else if (kind === 'no_resource_permission') {
        this.warnings.add('无画板读取权限，已降级');
      } else {
        this.warnings.add('部分画板转换失败，详见正文');
      }
      logger.error('Failed to convert board block:', token, error);
      return formatBoardError(error, token);
    }
  }

  // 按 spreadsheetToken 缓存子表元信息，避免同一文档内多个内嵌表重复请求
  private async getSheetMeta(spreadsheetToken: string, sheetId: string): Promise<SheetMeta | undefined> {
    let sheetMap = this.sheetMetaCache.get(spreadsheetToken);
    if (!sheetMap) {
      this.checkCanceled?.();
      const resp = await this.client.sheets.v3.spreadsheetSheet.query({
        path: {
          spreadsheet_token: spreadsheetToken,
        },
      });
      if (resp.code !== undefined && resp.code !== 0) {
        throw Object.assign(new Error(resp.msg || `code=${resp.code}`), { code: resp.code, msg: resp.msg });
      }
      sheetMap = new Map<string, SheetMeta>();
      for (const sheet of resp.data?.sheets || []) {
        if (sheet.sheet_id) {
          sheetMap.set(sheet.sheet_id, sheet);
        }
      }
      this.sheetMetaCache.set(spreadsheetToken, sheetMap);
    }
    return sheetMap.get(sheetId);
  }

  private recordSheetStyleWarning(errorOrResp: unknown): void {
    const kind = classifySheetPermissionError(errorOrResp);
    if (kind === 'missing_app_scope') {
      this.warnings.add('缺少导出权限，电子表格样式已降级（drive:export:readonly）');
    } else if (kind === 'no_resource_permission') {
      this.warnings.add('无电子表格导出权限，样式已降级');
    } else {
      const detail = extractSheetErrorDetail(errorOrResp);
      this.warnings.add(
        detail
          ? `电子表格样式导出失败（${detail}）`
          : '电子表格样式导出失败，已降级',
      );
    }
  }

  // 通过临时导出 .xlsx 在内存中解析电子表格样式与列宽；无权限或失败时缓存 null 并记录明确提示
  private async getWorkbookStyles(spreadsheetToken: string): Promise<WorkbookStyleMap | null> {
    if (!this.exportSheetStyles) {
      return null;
    }
    if (this.sheetStyleCache.has(spreadsheetToken)) {
      return this.sheetStyleCache.get(spreadsheetToken) ?? null;
    }

    try {
      this.checkCanceled?.();
      this.onIOProgress?.('导出电子表格样式', 0);
      const createResp = await this.client.drive.v1.exportTask.create({
        data: {
          file_extension: 'xlsx',
          token: spreadsheetToken,
          type: 'sheet',
        },
      });
      const ticket = createResp.data?.ticket;
      if ((createResp.code !== undefined && createResp.code !== 0) || !ticket) {
        logger.warn('Failed to create sheet export task, falling back to plain table:', spreadsheetToken, createResp);
        this.recordSheetStyleWarning(createResp);
        this.onIOProgress?.('电子表格样式', 1);
        this.sheetStyleCache.set(spreadsheetToken, null);
        return null;
      }

      const maxPolls = 60;
      const pollIntervalMs = 500;
      let fileToken: string | undefined;

      for (let i = 0; i < maxPolls; i++) {
        this.checkCanceled?.();
        const getResp = await this.client.drive.v1.exportTask.get({
          path: { ticket },
          params: { token: spreadsheetToken },
        });
        if (getResp.code !== undefined && getResp.code !== 0) {
          logger.warn('Failed to poll sheet export task, falling back to plain table:', spreadsheetToken, getResp);
          this.recordSheetStyleWarning(getResp);
          this.onIOProgress?.('电子表格样式', 1);
          this.sheetStyleCache.set(spreadsheetToken, null);
          return null;
        }
        const result = getResp.data?.result;
        const jobStatus = result?.job_status;
        if (jobStatus === 0 && result?.file_token) {
          fileToken = result.file_token;
          break;
        }
        if (jobStatus === 1 || jobStatus === 2) {
          this.onIOProgress?.('导出电子表格样式', Math.min(0.45, ((i + 1) / maxPolls) * 0.45));
          await new Promise(resolve => setTimeout(resolve, pollIntervalMs));
          this.checkCanceled?.();
          continue;
        }
        logger.warn('Sheet export task ended with error status, falling back to plain table:', spreadsheetToken, result);
        this.recordSheetStyleWarning(result);
        this.onIOProgress?.('电子表格样式', 1);
        this.sheetStyleCache.set(spreadsheetToken, null);
        return null;
      }

      if (!fileToken) {
        logger.warn('Sheet export task timed out, falling back to plain table:', spreadsheetToken);
        this.warnings.add('电子表格样式导出超时，已降级');
        this.onIOProgress?.('电子表格样式', 1);
        this.sheetStyleCache.set(spreadsheetToken, null);
        return null;
      }

      this.checkCanceled?.();
      this.onIOProgress?.('下载电子表格样式', 0.5);
      // SDK 的 exportTask.download 写死了 Node responseType: 'stream'，在 MV3 fetch 环境下不可用，需直接走 client.request
      const rawBuffer = await this.client.request<ArrayBuffer | Uint8Array>({
        method: 'GET',
        url: `/open-apis/drive/v1/export_tasks/file/${encodeURIComponent(fileToken)}/download`,
        responseType: 'arraybuffer',
      });

      let bytes: Uint8Array;
      if (rawBuffer instanceof ArrayBuffer) {
        bytes = new Uint8Array(rawBuffer);
      } else if (ArrayBuffer.isView(rawBuffer)) {
        bytes = new Uint8Array(rawBuffer.buffer, rawBuffer.byteOffset, rawBuffer.byteLength);
      } else {
        throw new Error('Unexpected export download payload type');
      }

      const styleMap = parseXlsxWorkbookStyles(bytes);
      this.onIOProgress?.('解析电子表格样式', 1);
      this.sheetStyleCache.set(spreadsheetToken, styleMap);
      return styleMap;
    } catch (error) {
      if (error instanceof Error && error.message === '转换已取消') {
        throw error;
      }
      this.recordSheetStyleWarning(error);
      this.onIOProgress?.('电子表格样式', 1);
      logger.warn('Failed to export sheet styles, falling back to plain table:', spreadsheetToken, error);
      this.sheetStyleCache.set(spreadsheetToken, null);
      return null;
    }
  }

  // 转换内嵌电子表格块为 HTML 表格（V1 数据/合并单元格 + V2 可选 .xlsx 样式层叠加）
  async ConvertSheetBlock(block: lark.Block): Promise<string> {
    const token = block.sheet?.token;
    if (!token) {
      return `<p>无效的电子表格 Block: ${escapeHtml(block.block_id || '')}</p>`;
    }
    const parsed = parseSheetBlockToken(token);
    if (!parsed) {
      return `<p>无效的电子表格 Block Token: ${escapeHtml(token)}</p>`;
    }
    const { spreadsheetToken, sheetId } = parsed;

    try {
      this.checkCanceled?.();
      const meta = await this.getSheetMeta(spreadsheetToken, sheetId);
      if (!meta) {
        return `<p>未找到电子表格子表: ${escapeHtml(token)}</p>`;
      }
      if (meta.resource_type && meta.resource_type !== 'sheet') {
        this.warnings.add('含不支持的电子表格类型，已降级');
        return `<p>暂不支持该类型的内嵌工作表 (${escapeHtml(meta.resource_type)}): ${escapeHtml(token)}</p>`;
      }

      const totalRows = meta.grid_properties?.row_count ?? 0;
      const totalCols = meta.grid_properties?.column_count ?? 0;
      if (totalRows <= 0 || totalCols <= 0) {
        return `<p>（空电子表格）</p>`;
      }

      const fetchRows = Math.min(totalRows, MAX_SHEET_ROWS);
      const fetchCols = Math.min(totalCols, MAX_SHEET_COLS);
      // 仅对 sheetId 编码，保留 A1 语法所需的 '!' 与 ':'
      const range = `${encodeURIComponent(sheetId)}!A1:${columnIndexToLetter(fetchCols - 1)}${fetchRows}`;

      this.checkCanceled?.();
      const valResp = await this.client.request<SheetValuesResponse>({
        method: 'GET',
        url: `/open-apis/sheets/v2/spreadsheets/${encodeURIComponent(spreadsheetToken)}/values/${range}`,
        params: {
          valueRenderOption: 'FormattedValue',
          dateTimeRenderOption: 'FormattedString',
          user_id_type: 'open_id',
        },
      });
      if (valResp.code !== undefined && valResp.code !== 0) {
        throw Object.assign(new Error(valResp.msg || `code=${valResp.code}`), { code: valResp.code, msg: valResp.msg });
      }

      const values = valResp.data?.valueRange?.values || [];
      if (this.convertUserMentions) {
        const mentionUserIds = new Set<string>();
        collectSheetMentionUserIds(values, mentionUserIds);
        const missingIds = Array.from(mentionUserIds).filter(id => !this.userCache.has(id));
        if (missingIds.length > 0) {
          this.checkCanceled?.();
          await this.batchFetchUserInfo(missingIds);
        }
      }

      const isTruncated = totalRows > MAX_SHEET_ROWS || totalCols > MAX_SHEET_COLS;
      if (isTruncated) {
        this.warnings.add(`电子表格超出 ${MAX_SHEET_ROWS}×${MAX_SHEET_COLS}，已截断`);
      }
      const truncatedNotice = isTruncated
        ? `（电子表格共 ${totalRows} 行 × ${totalCols} 列，已截取前 ${fetchRows} 行 × ${fetchCols} 列显示）`
        : undefined;

      const styleMap = await this.getWorkbookStyles(spreadsheetToken);
      const styleData = (meta.title ? styleMap?.get(meta.title) : undefined) ?? styleMap?.get(sheetId);
      const cellNotices: SheetCellNoticeFlags = {};

      const tableHtml = renderSheetTable({
        values,
        merges: meta.merges,
        rowCount: fetchRows,
        colCount: fetchCols,
        forceTableHeader: this.forceTableHeader,
        userCache: this.userCache,
        truncatedNotice,
        styleData,
        notices: cellNotices,
      });

      if (cellNotices.hasEmbedImage) {
        this.warnings.add('电子表格含内嵌图片，已占位');
      }
      if (cellNotices.hasAttachment) {
        this.warnings.add('电子表格含附件，已保留占位');
      }
      if (cellNotices.hasUnknownObject) {
        this.warnings.add('电子表格含未识别内容，已占位');
      }
      if (styleData?.hasHiddenDimensions) {
        this.warnings.add('电子表格含隐藏行列，已完整输出');
      }
      if (styleData?.unsupportedObjects && styleData.unsupportedObjects.length > 0) {
        const labelMap: Record<string, string> = {
          chart: '图表',
          pivotTable: '透视表',
          drawing: '浮动对象',
        };
        const labels = styleData.unsupportedObjects
          .filter(item => !(item === 'drawing' && cellNotices.hasEmbedImage))
          .map(item => labelMap[item])
          .filter(Boolean);
        if (labels.length > 0) {
          this.warnings.add(`电子表格含${labels.join('/')}，暂未转换`);
        }
      }

      return tableHtml;
    } catch (error) {
      if (error instanceof Error && error.message === '转换已取消') {
        throw error;
      }
      const kind = classifySheetPermissionError(error);
      if (kind === 'missing_app_scope') {
        this.warnings.add('缺少读取权限，电子表格未转换（sheets:spreadsheet:readonly）');
      } else if (kind === 'no_resource_permission') {
        this.warnings.add('部分电子表格无阅读权限，已降级');
      } else {
        this.warnings.add('部分电子表格转换失败，详见正文');
      }
      logger.error('Failed to convert sheet block:', token, error);
      return formatSheetError(error, token);
    }
  }

  // 转换表格块为HTML
  async ConvertTableBlock(block: lark.Block): Promise<string> {
    const table = block.table;
    if (!table) return `<p>无效的表格 Block: ${block.block_id}</p>`;

    const property = table.property;
    let html = `<table data-new-ship='yes' data-font-node='' data-topic='' style="width: 100%; table-layout: fixed;">`;
    // 列宽
    if (property.column_width && property.column_width.length > 0) {
      html += `<colgroup contentEditable="false">`;
      property.column_width.forEach(width => {
        html += `<col width=NaN></col>`;
      });
      html += `</colgroup>`;
    }
    html += `<tbody>`;

    // 创建二维数组跟踪被合并的单元格
    const mergedCells: boolean[][] = [];
    for (let r = 0; r < property.row_size; r++) {
      mergedCells[r] = [];
      for (let c = 0; c < property.column_size; c++) {
        mergedCells[r][c] = false;
      }
    }

    // 行
    for (let r = 0; r < property.row_size; r++) {
      this.checkCanceled?.();
      html += `<tr>`;
      // 列
      for (let c = 0; c < property.column_size; c++) {
        // 如果这个单元格已经被合并（被其他单元格占用），跳过
        if (mergedCells[r][c]) {
          continue;
        }

        // 计算单元格索引
        const cellIndex = r * property.column_size + c;
        const cell = table.cells?.[cellIndex];
        const mergeInfo = property.merge_info?.[cellIndex];

        // 获取合并信息
        const rowSpan = mergeInfo?.row_span || 1;
        const colSpan = mergeInfo?.col_span || 1;

        // 标记被合并的单元格区域
        for (let dr = 0; dr < rowSpan; dr++) {
          for (let dc = 0; dc < colSpan; dc++) {
            if (dr === 0 && dc === 0) {
              // 起始单元格，不标记为已合并
              continue;
            }
            const targetRow = r + dr;
            const targetCol = c + dc;
            if (targetRow < property.row_size && targetCol < property.column_size) {
              mergedCells[targetRow][targetCol] = true;
            }
          }
        }

        if (cell) {
          // 获取单元格块
          const block = this.GetBlockById(cell);
          if (block) {
            // 转换单元格内容
            const cellContent = await this.ConvertBlockToHTML(block);
            // 根据 header_row 或 forceTableHeader 判断：如果 header_row 为 true 或 forceTableHeader 为 true，第一行使用 th，否则使用 td
            const tag = (property.header_row || this.forceTableHeader) && r === 0 ? 'th' : 'td';
            html += `<${tag} colspan="${colSpan}" rowspan="${rowSpan}" width="auto" style="">${cellContent}</${tag}>`;
          }
        } else {
          // 空单元格：根据 header_row 或 forceTableHeader 判断使用 th 还是 td
          const tag = (property.header_row || this.forceTableHeader) && r === 0 ? 'th' : 'td';
          html += `<${tag} colspan="${colSpan}" rowspan="${rowSpan}" width="auto" style=""></${tag}>`;
        }
      }
      html += `</tr>`;
    }
    html += `</tbody></table>`;
    return html;
  }

  // 转换表格单元格为HTML（论坛表格内不支持 ul/ol/li，通过 options.insideTableCell 将列表转为带前缀的段落）
  async ConvertTableCellBlock(block: lark.Block, options?: ConvertOptions): Promise<string> {
    let html = '';
    const cellOptions: ConvertOptions = { ...options, insideTableCell: true, indent: 0 };
    for (const childId of block.children || []) {
      this.checkCanceled?.();
      const childBlock = this.GetBlockById(childId);
      if (childBlock) {
        html += await this.ConvertBlockToHTML(childBlock, cellOptions);
      }
    }
    return html;
  }

  // 转换视图块为HTML
  async ConvertViewBlock(block: lark.Block): Promise<string> {
    const children = this.GetChildren(block.block_id!);
    let html = '';
    for (const child of children) {
      this.checkCanceled?.();
      html += await this.ConvertBlockToHTML(child);
    }
    return html;
  }
}