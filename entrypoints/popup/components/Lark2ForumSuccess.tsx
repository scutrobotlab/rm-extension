import { Banner, Button } from "@douyinfe/semi-ui";
import { useLarkStore } from "@/entrypoints/popup/store/lark_store.ts";
import { LarkConvertState } from "@/utils/lark/convert_status.ts";

export function Lark2ForumSuccess() {
  const setState = useLarkStore(state => state.setState);

  return (
    <div>
      <Banner
        type="info"
        closeIcon={null}
        description={
          <div>
            如果 RM Extension 帮助您节约了时间，请在导入的文章/专栏中引用&nbsp;
            <a href="https://bbs.robomaster.com/article/814495" target="_blank"><b>RM Extension 说明书</b></a>。
            <br/>您的支持是我们维护的动力！
          </div>
        }
      />
      <Button style={{ marginTop: '16px' }}
              onClick={() => setState(LarkConvertState.Ready)}>完成</Button>
    </div>
  )
}