import { LoadMetaKey, RoboMasterBBSApi } from "@/utils/robomaster/auth.ts";
import { onMessage, sendMessage } from "webext-bridge/background";
import { BridgeMessage } from "webext-bridge";
import { ConvertLarkToForumRequest, LarkConvertStateChangeResponse, MessageId } from "@/entrypoints/message.ts";
import { LarkConvertState } from "@/utils/lark/convert_status.ts";
import { getPostIdFromForumObject } from "@/utils/robomaster/convert.ts";
import { NewLarkClient } from "@/utils/lark/client.ts";
import * as lark from "@summer-lights/larksuiteoapi-node-sdk";
import { DocxConverter } from "@/utils/lark/convert.ts";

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
  forumWikiId?: string,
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
          forumWikiId: undefined,
          forumPostId: getPostIdFromForumObject(req.forumObject)!,
        })
        break;
      case "wiki-page":
        tasks.push({
          larkToken: req.larkObject.wikiPage?.token!,
          forumWikiId: req.forumObject.wikiPage?.wikiId,
          forumPostId: getPostIdFromForumObject(req.forumObject)!,
        })
        break;
      case "wiki-tree":
        throw new Error('TODO: Not implemented yet');
    }
    const client = NewLarkClient();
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
      }, 'popup');
      await convertLarkToForumTask(client, task);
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

async function convertLarkToForumTask(client: lark.Client, task: ConvertLarkToForumTask) {
  const document = await client.docx.document.get({
    path: {
      document_id: task.larkToken,
    },
  });
  let blocks = [] as lark.Block[];
  for await (const it of await client.docx.v1.documentBlock.listWithIterator({
      path: {
        document_id: task.larkToken,
      },
      params: {
        page_size: 500,
        document_revision_id: -1,
      },
    },
  )) {
    it?.items?.forEach(block => {
      blocks.push(block);
    })
  }

  const converter = new DocxConverter({
    client: client,
    blocks: blocks,
  });
  const html = await converter.ConvertPageToHTML();

  const postInfo = await RoboMasterBBSApi.developersServerRestPostsInfoIdPost(task.forumPostId);
  const postData = postInfo.data!.data;
  const response = await RoboMasterBBSApi.developersServerRestWikiNodeNewPost('', {
    isPublish: true,
    previousId: "803661", // TODO: 需要改为动态获取
    id: task.forumPostId,
    title: document.data?.document?.title || '',
    contactPic: postData.contactPic,
    contactText: postData.contactText,
    attachments: postData.attachments,
    contentType: "HTML",
    htmlContent: html,
    markdownContent: "",
    tagIds: postData.tags,
    headImg: postData.headImg,
    fileItems: postData.fileItems,
    wikiId: task.forumWikiId || '',
    directory: postData.directory,
    parentId: "18397041", // TODO: 需要改为动态获取
    prevId: "18397049", // TODO: 需要改为动态获取
    references: postData.references,
  });
  console.log('response', response);
}