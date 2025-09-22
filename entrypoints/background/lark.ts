import {
  ConvertLarkToForumRequest,
  ConvertLarkToForumResponse,
  LarkConvertStateChangeResponse,
  MessageId
} from "@/entrypoints/message.ts";
import { sendMessage } from "webext-bridge/background";
import { LarkConvertState } from "@/utils/lark/convert_status.ts";
import { WikiTreeNode } from "@/utils/robomaster/openapi";
import { buildWikiNodeMap, WikiNode, WikiNodeMap } from "@/utils/robomaster/wiki.ts";
import { RoboMasterBBSApi } from "@/utils/robomaster/auth.ts";
import { NewLarkClient } from "@/utils/lark/client.ts";
import * as lark from "@summer-lights/larksuiteoapi-node-sdk";
import { DocxConverter } from "@/utils/lark/convert.ts";
import { BridgeMessage } from "webext-bridge";

export function onConvertLarkToForum(req: BridgeMessage<ConvertLarkToForumRequest>): ConvertLarkToForumResponse {
  (async () => {
    await convertLarkToForum(req.data);
  })();

  return {
    success: true,
    message: '',
    data: {}
  };
}

interface ConvertLarkToForumTask {
  draft: boolean,
  larkToken: string,
  forumWikiId?: string,
  forumPostId: string,
  reuseObjects: boolean,
  parentId: string,
  prevId: string,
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
    let task = {
      draft: req.draft,
      reuseObjects: req.reuseObjects,
    } as ConvertLarkToForumTask;
    // 解析来源的飞书文档
    switch (req.larkObject.type) {
      case "docx":
        task.larkToken = req.larkObject.docx?.documentId!;
        break;
      case "wiki-page":
        task.larkToken = req.larkObject.wikiPage?.token!;
        break;
      case "wiki-tree":
        throw new Error('TODO: Not implemented yet');
    }
    // 解析目标的论坛文章
    let treeRoot: WikiTreeNode | undefined = undefined;
    let wikiNodeMap: WikiNodeMap | undefined = undefined;
    switch (req.forumObject.type) {
      case "document":
        task.forumPostId = req.forumObject.document!.postId!;
        break;
      case "faq":
        task.forumPostId = req.forumObject.faq!.postId!;
        break;
      case "wiki-page":
        task.forumWikiId = req.forumObject.wikiPage!.wikiId!;
        task.forumPostId = req.forumObject.wikiPage!.postId!;
        const wikiInfo = await RoboMasterBBSApi.developersServerRestWikiInfoIdPost(task.forumWikiId!);
        treeRoot = wikiInfo.data?.data?.treeRoot;
        wikiNodeMap = buildWikiNodeMap(treeRoot);
        break;
      case "wiki-space":
        throw new Error('TODO: Not implemented yet');
    }
    tasks.push(task);
    // 开始执行转换任务
    const client = await NewLarkClient();
    const total = tasks.length;
    for (const [index, task] of tasks.entries()) {
      const updateTaskProgress = (title: string, subProgress: number) => {
        const progress = Math.round(((index + subProgress) / total) * 100);
        sendMessage<LarkConvertStateChangeResponse>(MessageId.LarkConvertStateChange, {
          state: LarkConvertState.Converting,
          message: {
            type: 'info',
            title: '正在转换',
            description: `正在将飞书文档(${title})转换为论坛文章(${task.forumPostId})，请稍候...`,
            progress: progress,
          },
        }, 'popup');
      };

      const node = wikiNodeMap?.[task.forumPostId];
      task.parentId = node?.parentId || '';
      task.prevId = node?.prevId || '';
      await convertLarkToForumTask({
        client,
        task,
        updateTaskProgress,
      });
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
        // @ts-ignore
        type: 'danger', title: '转换失败', description: `转换飞书文档为论坛文章失败，错误信息: ${e.message}`,
      },
    }, 'popup')
  }
}

async function convertLarkToForumTask({ client, task, updateTaskProgress }: {
  client: lark.Client,
  task: ConvertLarkToForumTask,
  updateTaskProgress: (title: string, subProgress: number) => void,
}) {
  const document = await client.docx.document.get({
    path: {
      document_id: task.larkToken,
    },
  });
  const onProgress = (progress: number) => {
    updateTaskProgress(document.data?.document?.title || '', progress);
  };
  onProgress(0);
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

  // TODO: Draft support

  const postInfo = await RoboMasterBBSApi.developersServerRestPostsInfoIdPost(task.forumPostId);
  const postData = postInfo.data!.data;
  const converter = new DocxConverter({
    client,
    blocks,
    onProgress,
    source: { data: postData, reuseObjects: task.reuseObjects },
  });
  const result = await converter.Convert();

  const response = await RoboMasterBBSApi.developersServerRestWikiNodeNewPost('', {
    isPublish: !task.draft,
    previousId: task.forumPostId,
    id: task.forumPostId,
    title: document.data?.document?.title || '',
    contactPic: postData.contactPic || '',
    contactText: postData.contactText || '',
    attachments: result.attachments,
    contentType: "HTML",
    htmlContent: result.html,
    markdownContent: "",
    tagIds: postData.tags,
    headImg: result.headImg,
    fileItems: result.fileItems,
    wikiId: task.forumWikiId || '',
    directory: postData.directory,
    parentId: task.parentId,
    prevId: task.prevId,
    references: postData.references || [],
  });
  if (!response.data.success) {
    throw new Error(`转换失败[${response.data.code}]: ${response.data.message}`);
  }
}
