import { LoadMetaKey } from "@/utils/robomaster/auth.ts";
import { onMessage, sendMessage } from "webext-bridge/background";
import { BridgeMessage } from "webext-bridge";
import { ConvertLarkToForumRequest, LarkConvertStateChangeResponse, MessageId } from "@/entrypoints/message.ts";
import { LarkConvertState } from "@/utils/lark/convert_status.ts";
import { getPostIdFromForumObject } from "@/utils/robomaster/convert.ts";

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

interface ConvertLarkToForumTask {
  larkToken: string,
  forumPostId: string,
}

async function convertLarkToForum(req: ConvertLarkToForumRequest) {
  await sendMessage<LarkConvertStateChangeResponse>(MessageId.LarkConvertStateChange, {
    state: LarkConvertState.Converting,
    message: {
      type: 'info', title: '正在转换', description: '正在将飞书文档转换为论坛文章，请稍候...',
    },
  }, 'popup')

  try {
    const tasks: ConvertLarkToForumTask[] = [];
    switch (req.larkObject.type) {
      case "docx":
        tasks.push({
          larkToken: req.larkObject.docx?.documentId!,
          forumPostId: getPostIdFromForumObject(req.forumObject)!,
        })
        break;
      case "wiki-page":
        tasks.push({
          larkToken: req.larkObject.wikiPage?.token!,
          forumPostId: getPostIdFromForumObject(req.forumObject)!,
        })
        break;
      case "wiki-tree":
        throw new Error('TODO: Not implemented yet');
    }
    const total = tasks.length;
    for (const [index, task] of tasks.entries()) {
      await sendMessage<LarkConvertStateChangeResponse>(MessageId.LarkConvertStateChange, {
        state: LarkConvertState.Converting,
        message: {
          type: 'info',
          title: '正在转换',
          description: `正在将飞书文档(${task.larkToken})转换为论坛文章(${task.forumPostId})，请稍候...`,
          progress: Math.round(((index) / total) * 100),
        },
      }, 'popup')
      convertLarkToForumTask(task);
    }
    await sendMessage<LarkConvertStateChangeResponse>(MessageId.LarkConvertStateChange, {
      state: LarkConvertState.Success,
      message: {
        type: 'success', title: '转换成功', description: '飞书文档已成功转换为论坛文章，请刷新页面查看。', progress: 100,
      },
    }, 'popup')
  } catch (e) {
    await sendMessage<LarkConvertStateChangeResponse>(MessageId.LarkConvertStateChange, {
      state: LarkConvertState.Failed,
      message: {
        type: 'danger', title: '转换失败', description: `转换飞书文档为论坛文章失败，错误信息: ${e}`,
      },
    }, 'popup')
  }
}

function convertLarkToForumTask(task: ConvertLarkToForumTask) {
}