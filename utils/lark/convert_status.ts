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
    rootToken: string; // wiki 树根节点 token
    title: string; // wiki 空间标题
  },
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