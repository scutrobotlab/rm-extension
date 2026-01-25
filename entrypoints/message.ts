import { CatalogueItem, LarkConvertState, LarkObject } from "@/utils/lark/convert_status.ts";
import { ForumObject } from "@/utils/robomaster/convert.ts";
import { LarkConvertMessage } from "@/entrypoints/popup/store/lark_store.ts";

export default defineUnlistedScript(() => {
})

export enum MessageId {
  ConvertLarkToForum = 'convert-lark-to-forum',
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
}

export interface ConvertLarkToForumResponse extends MessageResponse {
}

export interface LarkConvertStateChangeRequest extends MessageRequest {
  state: LarkConvertState;
  message?: LarkConvertMessage;
}

export interface LarkConvertStateChangeResponse extends MessageResponse {
}
