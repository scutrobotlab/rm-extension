import { Button } from "@douyinfe/semi-ui";
import { LarkConvertState } from "@/utils/lark/convert_status.ts";
import { useLarkStore } from "@/entrypoints/popup/store/lark_store.ts";

export function Lark2ForumFailed() {
  const setState = useLarkStore(state => state.setState);

  return (
    <div>
      <Button onClick={() => setState(LarkConvertState.Ready)}>重试</Button>
    </div>
  )
}