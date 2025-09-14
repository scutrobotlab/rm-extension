import { create } from "zustand/react";
import { LarkConvertState } from "@/utils/lark/convert_status.ts";
import { ForumObject } from "@/utils/robomaster/convert.ts";

interface State {
  state: LarkConvertState,
  message?: LarkConvertMessage,
  forumObject?: ForumObject,
}

interface Actions {
  setState: (state: LarkConvertState) => void,
  setMessage: (message?: LarkConvertMessage) => void,
  setForumObject: (object: ForumObject) => void,
}

export const useLarkStore = create<State & Actions>((set) => ({
  state: LarkConvertState.Idle,
  message: undefined,
  forumObject: undefined,
  setState: (state: LarkConvertState) => set(() => ({ state })),
  setMessage: (message?: LarkConvertMessage) => set(() => ({ message })),
  setForumObject: (forumObject: ForumObject) => set(() => ({ forumObject })),
}));

export interface LarkConvertMessage {
  type: 'info' | 'warning' | 'danger' | 'success'; // 消息类型
  description: string; // 消息描述
  title?: string; // 可选的消息标题
  progress?: number; // 可选的进度
}
