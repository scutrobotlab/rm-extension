import { Button } from "@douyinfe/semi-ui";
import { useLarkStore } from "@/entrypoints/popup/store/lark_store.ts";
import { LarkConvertState } from "@/utils/lark/convert_status.ts";

export function Lark2ForumSuccess() {
  const setState = useLarkStore(state => state.setState);

  return (
    <div>
      <Button onClick={() => setState(LarkConvertState.Ready)}>完成</Button>
    </div>
  )
}