import * as lark from "@summer-lights/larksuiteoapi-node-sdk";
import { BlockType } from "@/utils/lark/block_enum";

export class DocxConverter {
  client: lark.Client;
  pageBlock: lark.Block | null = null;
  blockMap: Map<string, lark.Block>;

  constructor(client: lark.Client, blocks: lark.Block[]) {
    this.client = client;
    this.blockMap = new Map();
    blocks.forEach(block => {
      if (block.block_type === BlockType.Page) {
        this.pageBlock = block;
      }
      if (block.block_id) {
        this.blockMap.set(block.block_id, block);
      }
    });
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

  async ConvertPageToHTML(): Promise<string> {
    if (this.pageBlock) {
      return await this.ConvertBlockToHTML(this.pageBlock);
    }
    throw new Error("Invalid page block");
  }

  // 转换指定块及其子块为HTML
  async ConvertBlockToHTML(block: lark.Block): Promise<string> {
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
        return await this.ConvertTextBlock(block);
      case BlockType.Quote:
      case BlockType.QuoteContainer:
        return await this.ConvertQuoteBlock(block);
      case BlockType.Todo:
        return await this.ConvertTodoBlock(block);
      case BlockType.Divider:
        return await this.ConvertDividerBlock(block);
      default:
        return `<div>Unsupported block type: ${block.block_type}</div>`;
    }
  }

  // 转换页面块为HTML
  async ConvertPageBlock(block: lark.Block): Promise<string> {
    let html = '';
    let children = this.GetChildren(block.block_id!);
    for (const child of children) {
      html += await this.ConvertBlockToHTML(child);
    }
    return html;
  }

  // 转换文本块为HTML
  async ConvertTextBlock(block: lark.Block): Promise<string> {
    switch (block.block_type as BlockType) {
      case BlockType.Text:
        return `<p>${block.text?.elements.map(e => `<span>${e.text_run?.content}</span>`).join('')}</p>`;
      case BlockType.Heading1:
        return `<h1>${block.heading1?.elements.map(e => e.text_run?.content).join('')}</h1>`;
      case BlockType.Heading2:
        return `<h2>${block.heading2?.elements.map(e => e.text_run?.content).join('')}</h2>`;
      case BlockType.Heading3:
        return `<h3>${block.heading3?.elements.map(e => e.text_run?.content).join('')}</h3>`;
      case BlockType.Heading4:
        return `<h4>${block.heading4?.elements.map(e => e.text_run?.content).join('')}</h4>`;
      case BlockType.Heading5:
        return `<h5>${block.heading5?.elements.map(e => e.text_run?.content).join('')}</h5>`;
      case BlockType.Heading6:
        return `<h6>${block.heading6?.elements.map(e => e.text_run?.content).join('')}</h6>`;
      case BlockType.Heading7:
        return `<h7>${block.heading7?.elements.map(e => e.text_run?.content).join('')}</h7>`;
      case BlockType.Heading8:
        return `<h8>${block.heading8?.elements.map(e => e.text_run?.content).join('')}</h8>`;
      case BlockType.Heading9:
        return `<h9>${block.heading9?.elements.map(e => e.text_run?.content).join('')}</h9>`;
      case BlockType.Bullet:
        return `<ul>${block.bullet?.elements.map(e => `<li>${e.text_run?.content}</li>`).join('')}</ul>`;
      case BlockType.Ordered:
        return `<ol>${block.ordered?.elements.map(e => `<li>${e.text_run?.content}</li>`).join('')}</ol>`;
      case BlockType.Code:
        // TODO: 代码块的语言支持
        return `<pre><code>${block.code?.elements.map(e => e.text_run?.content).join('')}</code></pre>`;
      default:
        return `<div>Unsupported text block type: ${block.block_type}</div>`;
    }
  }

  // 转换引用块为HTML
  async ConvertQuoteBlock(block: lark.Block): Promise<string> {
    let html = '<blockquote>';
    let children = this.GetChildren(block.block_id!);
    for (const child of children) {
      html += await this.ConvertBlockToHTML(child);
    }
    html += '</blockquote>';
    return html;
  }

  // 转换待办事项块为HTML
  async ConvertTodoBlock(block: lark.Block): Promise<string> {
    let done = block.todo?.style?.done
    return `<div data-w-e-type="todo"><input type="checkbox" disabled ${done ? 'checked' : ''}>${block.todo?.elements.map(e => `<span>${e.text_run?.content}</span>`).join('')}</div>`;
  }

  // 转换分割线为HTML
  async ConvertDividerBlock(block: lark.Block): Promise<string> {
    return '<hr />';
  }
}
