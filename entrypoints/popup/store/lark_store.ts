import { create } from "zustand/react";
import {
  LarkConvertState,
  LarkConvertStatus
} from "@/utils/lark/convert_status.ts";
import { ForumObject } from "@/utils/robomaster/convert.ts";

export const useLarkStore = create<{
  status: LarkConvertStatus,
  forumObject?: ForumObject,
  setStatus: (status: LarkConvertStatus) => void,
  setForumObject: (object: ForumObject) => void,
}>((set) => ({
  status: { state: LarkConvertState.Idle },
  forumObject: undefined,
  setStatus: (status) => set({ status }),
  setForumObject: (object) => set({ forumObject: object }),
}));
