import { create } from "zustand/react";
import {
  LarkConvertState,
  LarkConvertStatus,
  setLarkConvertStatus
} from "@/utils/lark/convert_status.ts";

export const useLarkStore = create<{
  status: LarkConvertStatus,
  setStatus: (status: LarkConvertStatus) => void,
}>((set) => ({
  status: { state: LarkConvertState.Idle },
  setStatus: (status) => {
    set({ status });
    setLarkConvertStatus(status).then();
  },
}));
