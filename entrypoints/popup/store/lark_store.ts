import { create } from "zustand/react";
import {
  LarkConvertState,
  LarkConvertStatus
} from "@/utils/lark/convert_status.ts";
import { ForumObject } from "@/utils/robomaster/convert.ts";

interface State {
  status: LarkConvertStatus,
  forumObject?: ForumObject,
}

interface Actions {
  setStatus: (status: LarkConvertStatus) => void,
  setForumObject: (object: ForumObject) => void,
}

export const useLarkStore = create<State & Actions>((set) => ({
  status: { state: LarkConvertState.Idle },
  forumObject: undefined,
  setStatus: (status) => set({ status }),
  setForumObject: (object) => set({ forumObject: object }),
}));
