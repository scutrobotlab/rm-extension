import { Button } from "@douyinfe/semi-ui";
import { sendMessage } from "webext-bridge/popup";
import { CancelLarkToForumResponse, MessageId } from "@/entrypoints/message.ts";

export function Lark2ForumConverting() {
  const handleCancel = async () => {
    try {
      const resp = await sendMessage<CancelLarkToForumResponse>(MessageId.CancelLarkToForum, {}, 'background');
      if (!resp.success) {
        console.error('取消转换失败:', resp.message);
      }
    } catch (error) {
      console.error('发送取消消息失败:', error);
    }
  };

  return (
    <div>
      <Button onClick={handleCancel} type="danger">终止</Button>
    </div>
  )
}
