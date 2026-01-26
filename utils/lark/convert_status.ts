import * as lark from "@summer-lights/larksuiteoapi-node-sdk";
import { AxiosError } from "axios";
import { larkErrorMsg } from "@/utils/lark/errors.ts";
import { WikiNode } from "@/utils/robomaster/wiki.ts";

export enum LarkConvertState {
  Initializing = 'Initializing', // 初始化中
  NoClient = 'NoClient', // 未初始化客户端
  Ready = 'Ready', // 准备就绪
  Converting = 'Converting', // 转换中
  Success = 'Success', // 转换成功
  Failed = 'Failed', // 转换失败
  Canceled = 'Canceled', // 转换取消
}

export interface LarkObject {
  type: 'docx' | 'wiki-page' | 'wiki-tree'; // 对象类型
  docx?: {
    documentId: string; // docx 文件的 ID
    title: string; // docx 文件的标题
  },
  wikiPage?: {
    token: string; // wiki 页面 token
    title: string; // wiki 页面标题
  },
  wikiTree?: {
    spaceId: string; // wiki 空间 ID
    rootToken: string; // wiki 树根节点 token
    title: string; // wiki 空间标题
  },
}

export interface CatalogueItem {
  larkToken: string;
  title: string;
  option: 'overwrite' | 'insert' | 'empty-node' | 'none'; // 覆盖、插入、新建空节点、不操作
  forumPostId?: string;
  forumNode?: WikiNode;
  obj_type?: string; // 文档类型，如 docx、doc、sheet 等
  children?: CatalogueItem[];
}

export function getTitleFromLarkObject(larkObject: LarkObject): string | undefined {
  if (larkObject.type === 'docx') {
    return larkObject.docx?.title;
  } else if (larkObject.type === 'wiki-page') {
    return larkObject.wikiPage?.title;
  } else if (larkObject.type === 'wiki-tree') {
    return larkObject.wikiTree?.title;
  }
  return undefined;
}

export async function getLarkObject(client: lark.Client | undefined, url: string | undefined, type: 'document' | 'wiki'): Promise<{
  object?: LarkObject,
  error?: string,
}> {
  if (!client) {
    return { error: '飞书客户端未初始化，请先初始化。' }
  }
  if (!url) {
    return { error: '请输入飞书文档链接' }
  }
  let urlObj: URL;
  try {
    urlObj = new URL(url);
  } catch (e) {
    return { error: '请输入有效的飞书文档链接' }
  }
  const pathname = urlObj.pathname;
  let token: string | undefined = undefined;
  try {
    switch (type) {
      case 'document':
        if (pathname.startsWith('/docs/')) {
          return { error: '请输入有效的飞书文档链接' }
        } else if (pathname.startsWith('/docx/')) {
          // docx - /docx/{token}
          token = pathname.split('/')[2];
          if (!token) {
            return { error: '请检查URL是否正确。' }
          }
          const resp = await client.docx.document.get({
            path: { document_id: token, }
          });
          const title = resp.data?.document?.title
          if (title) {
            return { object: { type: 'docx', docx: { documentId: token, title } } };
          }
        } else if (pathname.startsWith('/wiki/')) {
          // wiki - /wiki/{token}
          token = pathname.split('/')[2];
          if (!token) {
            return { error: '请检查URL是否正确。' }
          }
          const resp = await client.docx.document.get({
            path: { document_id: token, }
          });
          const title = resp.data?.document?.title
          if (title) {
            return { object: { type: 'wiki-page', wikiPage: { token, title } } };
          }
        } else {
          return { error: '请检查URL是否正确。' }
        }
        return { error: '请检查URL是否正确。' }
      case 'wiki':
        // wiki - /wiki/{token}
        token = pathname.split('/')[2];
        if (!token) {
          return { error: '请检查URL是否正确。' }
        }
        const resp = await client.wiki.space.getNode({
          params: { token: token, }
        })
        const title = resp.data?.node?.title
        if (title) {
          return {
            object: {
              type: 'wiki-tree',
              wikiTree: { spaceId: resp.data!.node!.space_id!, rootToken: token, title }
            }
          };
        }
        return { error: '请检查URL是否正确。' }
      default:
        return { error: '请检查URL是否正确。' }
    }
  } catch (e) {
    if (e instanceof AxiosError) {
      return { error: larkErrorMsg(e) || '请检查URL是否正确。' }
    }
    return { error: '未知错误。' }
  }
}
