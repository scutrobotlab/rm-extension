export enum LarkConvertState {
  Idle = 'Idle', // 空闲
  Converting = 'Converting', // 转换中
  Success = 'Success', // 转换成功
  Failed = 'Failed', // 转换失败
  Canceled = 'Canceled', // 转换取消
}

export interface LarkObject {
  type: 'docx' | 'wiki-page' | 'wiki-tree'; // 对象类型
  docx?: {
    token: string; // docx 文件的 token
  },
  wikiPage?: {
    spaceId: string; // wiki 空间 ID
    token: string; // wiki 页面 token
  },
  wikiTree?: {
    spaceId: string; // wiki 空间 ID
    rootToken: string; // wiki 树根节点 token
  },
}
