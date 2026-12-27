import { CatalogueItem, LarkConvertState, LarkObject } from "@/utils/lark/convert_status.ts";
import { ForumObject } from "@/utils/robomaster/convert.ts";
import { LarkConvertMessage } from "@/entrypoints/popup/store/lark_store.ts";

export default defineUnlistedScript(() => {
})

export enum MessageId {
  ConvertLarkToForum = 'convert-lark-to-forum',
  CancelLarkToForum = 'cancel-lark-to-forum',
  GetLarkConvertStatus = 'get-lark-convert-status',
  LarkConvertStateChange = 'lark-convert-state-change',
}

export interface MessageRequest {
  [key: string]: any;
}

export interface MessageResponse {
  success: boolean;
  message: string;

  [key: string]: any;
}

export interface ConvertLarkToForumRequest extends MessageRequest {
  draft: boolean;
  larkObject: LarkObject;
  forumObject: ForumObject;
  reuseObjects: boolean;
  catalogueRoot: CatalogueItem;
  selectedCatalogueKeys: string[];
  advancedFeatures?: boolean;
  convertUserMentions?: boolean; // 是否将 @用户 的 openid 转换为用户名
  forceTableHeader?: boolean; // 是否强制为每个表格设置表头
  exportSheetStyles?: boolean; // 是否导出电子表格样式（需 drive:export:readonly 或 docs:document:export 权限）
  colorizeHeadingNumbers?: boolean; // 是否为标题自动编号保留飞书蓝色
}

export interface ConvertLarkToForumResponse extends MessageResponse {
}

export interface LarkConvertStateChangeRequest extends MessageRequest {
  state: LarkConvertState;
  message?: LarkConvertMessage;
}

export interface LarkConvertStateChangeResponse extends MessageResponse {
}

export interface CancelLarkToForumRequest extends MessageRequest {
}

export interface CancelLarkToForumResponse extends MessageResponse {
}

export interface GetLarkConvertStatusRequest extends MessageRequest {
}

export interface GetLarkConvertStatusResponse extends MessageResponse {
  state: LarkConvertState;
  type?: 'document' | 'wiki';
}
