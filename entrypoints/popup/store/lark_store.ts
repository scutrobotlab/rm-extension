import { create } from "zustand/react";
import { LarkConvertState } from "@/utils/lark/convert_status.ts";
import { ForumObject } from "@/utils/robomaster/convert.ts";
import * as lark from "@summer-lights/larksuiteoapi-node-sdk";

interface State {
  client?: lark.Client,
  state: LarkConvertState,
  message?: LarkConvertMessage,
  forumObject?: ForumObject,
  selectedCatalogueKeys?: string[],
}

interface Actions {
  setClient: (client?: lark.Client) => void,
  setState: (state: LarkConvertState) => void,
  setMessage: (message?: LarkConvertMessage) => void,
  setForumObject: (object: ForumObject) => void,
  setSelectedCatalogueKeys?: (keys: string[]) => void,
}

export const useLarkStore = create<State & Actions>((set) => ({
  client: undefined,
  state: LarkConvertState.Initializing,
  message: undefined,
  forumObject: undefined,
  selectedCatalogueKeys: [],
  setClient: (client?: lark.Client) => set(() => ({ client })),
  setState: (state: LarkConvertState) => set(() => ({ state })),
  setMessage: (message?: LarkConvertMessage) => set(() => ({ message })),
  setForumObject: (forumObject: ForumObject) => set(() => ({ forumObject })),
  setSelectedCatalogueKeys: (keys: string[]) => set(() => ({ selectedCatalogueKeys: keys })),
}));

export interface LarkConvertMessage {
  type: 'info' | 'warning' | 'danger' | 'success'; // 消息类型
  description: string; // 消息描述
  title?: string; // 可选的消息标题
  progress?: number; // 可选的总进度
  subProgress?: number; // 可选的当前文档块进度（仅 wiki 知识库模式）
  ioProgress?: number; // 可选的当前文件 IO 进度（下载/上传，有 IO 时才出现）
  ioProgressLabel?: string; // ioProgress 对应的文件名
  warnings?: string[]; // 可选的权限/降级提示列表
}
