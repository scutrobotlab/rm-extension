import { LoadMetaKey } from "@/utils/robomaster/auth.ts";
import { onMessage, sendMessage } from "webext-bridge/background";
import { BridgeMessage } from "webext-bridge";
import { ConvertLarkToForumRequest, LarkConvertStateChangeResponse, MessageId } from "@/entrypoints/message.ts";
import { LarkConvertState } from "@/utils/lark/convert_status.ts";

export default defineBackground(() => {
  console.log('Hello background!', { id: browser.runtime.id });
  initMessage();

  // TODO: 仅供调试
  LoadMetaKey().then();
});

function initMessage() {
  onMessage(MessageId.ConvertLarkToForum, (req: BridgeMessage<ConvertLarkToForumRequest>) => {
    (async () => {
      await convertLarkToForum(req.data);
    })();

    return {
      success: true,
      message: '',
      data: {}
    };
  })
}

async function convertLarkToForum(req: ConvertLarkToForumRequest) {
  await sendMessage<LarkConvertStateChangeResponse>(MessageId.LarkConvertStateChange, {
    state: LarkConvertState.Converting,
    message: {
      type: 'info',
      title: '正在转换',
      description: '正在将飞书文档转换为论坛文章，请稍候...',
    },
  }, 'popup')

  try {
    // TODO: 实现转换逻辑
  } catch (e) {
    await sendMessage<LarkConvertStateChangeResponse>(MessageId.LarkConvertStateChange, {
      state: LarkConvertState.Failed,
      message: {
        type: 'danger',
        title: '转换失败',
        description: `转换飞书文档为论坛文章失败，错误信息: ${e}`,
      },
    }, 'popup')
  }
}