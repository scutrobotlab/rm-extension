import { storage } from '#imports';

export enum LarkConvertState {
  Idle = 'Idle', // 空闲
  Converting = 'Converting', // 转换中
  Success = 'Success', // 转换成功
  Failed = 'Failed', // 转换失败
  Canceled = 'Canceled', // 转换取消
}

export interface LarkConvertStatus {
  state: LarkConvertState; // 当前状态
  message?: {
    type: 'info' | 'warning' | 'danger' | 'success'; // 消息类型
    description: string; // 消息描述
    title?: string; // 可选的消息标题
    progress?: number; // 可选的进度
  }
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

export async function setLarkConvertStatus(status: LarkConvertStatus) {
  await storage.setItem('session:lark_convert_status', status);
}

export async function getLarkConvertStatus(): Promise<LarkConvertStatus> {
  const status = await storage.getItem('session:lark_convert_status');
  return status as LarkConvertStatus || { state: LarkConvertState.Idle };
}

export async function clearLarkConvertStatus() {
  await storage.removeItem('session:lark_convert_status');
}