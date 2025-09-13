import { create } from "zustand/react";
import {
  LarkConvertState,
  LarkConvertStatus,
  setLarkConvertStatus
} from "@/utils/lark/convert_status.ts";
import { ForumObject } from "@/utils/robomaster/convert.ts";

export const useLarkStore = create<{
  status: LarkConvertStatus,
  forumObject: ForumObject,
  setStatus: (status: LarkConvertStatus) => void,
  setForumObject: (object: ForumObject) => void,
}>((set) => ({
  status: { state: LarkConvertState.Idle },
  forumObject: { type: 'document', draft: false },
  setStatus: (status) => {
    set({ status });
    setLarkConvertStatus(status).then();
  },
  setForumObject: (object) => set({ forumObject: object }),
}));
