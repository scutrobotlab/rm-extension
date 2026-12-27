import {
  CancelLarkToForumRequest,
  CancelLarkToForumResponse,
  ConvertLarkToForumRequest,
  ConvertLarkToForumResponse,
  GetLarkConvertStatusRequest,
  GetLarkConvertStatusResponse,
  LarkConvertStateChangeResponse,
  MessageId
} from "@/entrypoints/message.ts";
import { sendMessage } from "webext-bridge/background";
import { CatalogueItem, LarkConvertState } from "@/utils/lark/convert_status.ts";
import {
  DevelopersServerRestArticleSavePostRequest,
  DevelopersServerRestPostsInfoIdPost200ResponseData,
  DevelopersServerRestWikiNodeNewPostRequest,
  WikiTreeNode
} from "@/utils/robomaster/openapi";
import { buildWikiNodeMap, WikiNode, WikiNodeMap } from "@/utils/robomaster/wiki.ts";
import { RoboMasterBBSApi } from "@/utils/robomaster/auth.ts";
import { NewLarkClient } from "@/utils/lark/client.ts";
import * as lark from "@summer-lights/larksuiteoapi-node-sdk";
import { DocxConverter, DocxConvertResult } from "@/utils/lark/convert.ts";
import { BridgeMessage } from "webext-bridge";
import { AxiosError } from "axios";
import { larkErrorMsg } from "@/utils/lark/errors.ts";
import { Logger } from "tslog";

const logger = new Logger({ name: "background/lark" });

// 取消标志，用于终止正在进行的转换任务
let cancelFlag = false;

// 当前转换任务状态
let currentConvertState: LarkConvertState = LarkConvertState.Ready;
let currentConvertType: 'document' | 'wiki' | undefined = undefined;

export function onConvertLarkToForum(req: BridgeMessage<ConvertLarkToForumRequest>): ConvertLarkToForumResponse {
  // 重置取消标志
  cancelFlag = false;
  // 设置当前转换类型
  currentConvertType = req.data.forumObject.type === 'wiki-space' ? 'wiki' : 'document';
  currentConvertState = LarkConvertState.Converting;
  (async () => {
    await convertLarkToForum(req.data);
  })();

  return {
    success: true,
    message: '',
    data: {}
  };
}

export function onCancelLarkToForum(req: BridgeMessage<CancelLarkToForumRequest>): CancelLarkToForumResponse {
  logger.info('Cancel Lark to Forum conversion requested');
  cancelFlag = true;
  return {
    success: true,
    message: '',
    data: {}
  };
}

export function onGetLarkConvertStatus(req: BridgeMessage<GetLarkConvertStatusRequest>): GetLarkConvertStatusResponse {
  return {
    success: true,
    message: '',
    state: currentConvertState,
    type: currentConvertType,
  };
}

// 检查是否已取消
function checkCanceled(): void {
  if (cancelFlag) {
    throw new Error('转换已取消');
  }
}

interface ConvertLarkToForumTask {
  draft: boolean,
  isDraftPost: boolean, // 目标论坛对象本身是否已是草稿（来自 /draft/editor/...）
  empty: boolean,
  type: 'ARTICLE' | 'FAQ' | 'WIKI',
  larkToken: string,
  forumWikiId?: string,
  forumPostId: string,
  previousId?: string,
  reuseObjects: boolean,
  parentId: string,
  prevId: string,
  advancedFeatures?: boolean,
  targetLarkTokenForReference?: string, // 用于标识应该在哪个文档中添加引用（仅用于 wiki 模式）
  convertUserMentions?: boolean, // 是否将 @用户 的 openid 转换为用户名
  forceTableHeader?: boolean, // 是否强制为每个表格设置表头
  exportSheetStyles?: boolean, // 是否导出电子表格样式
  colorizeHeadingNumbers?: boolean, // 是否为标题自动编号保留飞书蓝色
}

async function convertLarkToForum(req: ConvertLarkToForumRequest) {
  await sendMessage<LarkConvertStateChangeResponse>(MessageId.LarkConvertStateChange, {
    state: LarkConvertState.Converting,
    message: {
      type: 'info', title: '正在转换', description: '正在将飞书文档转换为论坛文章，请稍候...',
    },
  }, 'popup')
  logger.debug('Convert Lark to Forum:', req);

  try {
    checkCanceled();
    const allWarnings = new Set<string>();
    const onWarnings = (warnings: string[]) => {
      warnings.forEach(w => allWarnings.add(w));
    };
    const client = await NewLarkClient();
    // 解析目标的论坛文章
    if (req.forumObject.type !== 'wiki-space') {
      // 单页面模式
      let task = {
        draft: req.draft,
        isDraftPost: req.forumObject.draft,
        reuseObjects: req.reuseObjects,
        advancedFeatures: req.advancedFeatures,
        convertUserMentions: req.convertUserMentions,
        forceTableHeader: req.forceTableHeader,
        exportSheetStyles: req.exportSheetStyles,
        colorizeHeadingNumbers: req.colorizeHeadingNumbers,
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
          throw new Error('知识库整体导入模式不支持单页面转换，请选择单个文档或页面进行转换。');
      }
      switch (req.forumObject.type) {
        case "document":
          task.type = 'ARTICLE';
          task.forumPostId = req.forumObject.document!.postId!;
          task.previousId = req.forumObject.document!.previousId!;
          break;
        case "faq":
          task.type = 'FAQ';
          task.forumPostId = req.forumObject.faq!.postId!;
          task.previousId = req.forumObject.faq!.previousId!;
          break;
        case "wiki-page":
          task.type = 'WIKI';
          const wikiPage = req.forumObject.wikiPage!;
          task.forumWikiId = wikiPage.wikiId!;
          task.forumPostId = wikiPage.postId!;
          task.previousId = req.forumObject.wikiPage!.previousId!;
          if (wikiPage.parentNodeId && wikiPage.prevBrotherNodeId) {
            task.parentId = wikiPage.parentNodeId;
            task.prevId = wikiPage.prevBrotherNodeId;
            logger.debug('Use provided parent and prev IDs:', wikiPage.parentNodeId, wikiPage.prevBrotherNodeId);
          } else {
            const treeRoot = (await RoboMasterBBSApi.developersServerRestWikiInfoIdPost(task.forumWikiId!)).data?.data?.treeRoot;
            const wikiNodeMap = buildWikiNodeMap(treeRoot);
            const node = wikiNodeMap![wikiPage.previousId ? wikiPage.previousId : task.forumPostId];
            if (!node) {
              throw new Error(`未找到对应的论坛节点: ${wikiPage.postId}`);
            }
            task.parentId = node.parentId!;
            task.prevId = node.prevId!;
            logger.debug('Lookup parent and prev IDs from wikiNodeMap:', task.parentId, task.prevId);
          }
          break;
      }

      const updateTaskProgress = (title: string, subProgress: number, io?: { ioLabel: string, ioProgress: number }) => {
        sendMessage<LarkConvertStateChangeResponse>(MessageId.LarkConvertStateChange, {
          state: LarkConvertState.Converting,
          message: {
            type: 'info',
            title: '正在转换',
            description: `正在将飞书文档(${title})转换为论坛文章(${task.forumPostId})，请稍候...`,
            progress: Math.min(99, Math.round(subProgress * 100)),
            ioProgress: io ? Math.round(io.ioProgress * 100) : undefined,
            ioProgressLabel: io?.ioLabel,
          },
        }, 'popup');
      };

      checkCanceled();
      await convertLarkToForumTask({
        client,
        task,
        updateTaskProgress,
        onWarnings,
      });
    } else {
      // 知识库整体导入模式
      let catalogueRoot: CatalogueItem = req.catalogueRoot;
      logger.debug('Convert wiki space with catalogue:', catalogueRoot);
      const wikiId = req.forumObject.wikiSpace!.wikiId!;
      let treeRoot = (await RoboMasterBBSApi.developersServerRestWikiInfoIdPost(wikiId)).data?.data?.treeRoot;
      let wikiNodeMap = buildWikiNodeMap(treeRoot);

      const countTotal = (item: CatalogueItem): number => {
        let count = 0;
        if (item.option !== 'none') {
          count += 1;
        }
        if (item.children) {
          for (const child of item.children) {
            count += countTotal(child);
          }
        }
        return count;
      }
      const total = countTotal(catalogueRoot);
      let finished = 0;
      const updateTaskProgress = (title: string, subProgress: number, io?: { ioLabel: string, ioProgress: number }) => {
        const progress = Math.round(((finished + subProgress) / total) * 100);
        sendMessage<LarkConvertStateChangeResponse>(MessageId.LarkConvertStateChange, {
          state: LarkConvertState.Converting,
          message: {
            type: 'info',
            title: '正在转换',
            description: `正在将飞书文档(${title})转换为论坛文章，已完成 ${finished}/${total}`,
            progress: Math.min(99, progress),
            subProgress: Math.min(99, Math.round(subProgress * 100)),
            ioProgress: io ? Math.round(io.ioProgress * 100) : undefined,
            ioProgressLabel: io?.ioLabel,
          },
        }, 'popup');
      };

      // 找到最顶层且排在最后的文档（用于添加引用）
      let targetLarkTokenForReference: string | undefined = undefined;
      if (req.advancedFeatures && catalogueRoot.children && catalogueRoot.children.length > 0) {
        // 从前往后找第一个 option !== 'none' 的节点
        for (let i = 0; i < catalogueRoot.children.length; i++) {
          const child = catalogueRoot.children[i];
          if (child.option !== 'none' && child.larkToken) {
            targetLarkTokenForReference = child.larkToken;
            logger.debug('Target lark token for reference:', targetLarkTokenForReference, child.title);
            break;
          }
        }
      }

      // 按照 catalogueRoot 的结构重建 treeRoot
      const traverse = async (parent: CatalogueItem) => {
        if (!parent.children) {
          return;
        }
        const needFoundNodeIds: string[] = []; // 需要找到的新节点ID列表

        // 逆序遍历子节点
        for (const [index, child] of parent.children.reverse().entries()) {
          checkCanceled();
          logger.debug('Process catalogue item:', child.title, child.option, child.larkToken, child.forumPostId, child.forumNode);
          if (child.option == 'none') {
            continue;
          }
          let currId: string;
          let prevId: string;
          if (!parent.forumPostId) {
            throw new Error(`未找到对应的论坛节点: ${parent.title}`);
          }
          if (!wikiNodeMap) {
            throw new Error(`未找到论坛目录结构: ${wikiId}`);
          }
          const parentId = wikiNodeMap![parent.forumPostId!]?.key.toString() || '';
          if (!parentId) {
            logger.debug('Parent ID not found in wikiNodeMap:', parent, wikiNodeMap);
          }
          switch (child.option) {
            case "overwrite":
              // 通过父节点和前置节点定位
              if (!child.forumNode) {
                throw new Error(`未找到对应的论坛节点: ${child.title}`);
              }
              currId = child.forumPostId!;
              prevId = child.forumNode.prevId!;
              logger.debug(`Overwrite node ${child.title} ${currId} parent: ${parentId}, prev: ${prevId}`);

              await convertLarkToForumTask({
                client,
                task: {
                  draft: req.draft,
                  isDraftPost: false,
                  empty: false,
                  type: 'WIKI',
                  larkToken: child.larkToken!,
                  forumWikiId: wikiId,
                  forumPostId: currId,
                  reuseObjects: req.reuseObjects,
                  parentId: parentId || '',
                  prevId: prevId || '',
                  advancedFeatures: req.advancedFeatures,
                  targetLarkTokenForReference: targetLarkTokenForReference,
                  convertUserMentions: req.convertUserMentions,
                  forceTableHeader: req.forceTableHeader,
                  exportSheetStyles: req.exportSheetStyles,
                  colorizeHeadingNumbers: req.colorizeHeadingNumbers,
                },
                updateTaskProgress,
                onWarnings,
              });
              finished += 1;
              logger.debug('Overwrite node success:', child.title, currId, parentId, prevId);
              break;
            case "insert":
            case "empty-node":
              // 插入模式，需要在父节点下新建节点，通过前置节点定位
              if (child.forumNode) {
                throw new Error(`插入模式不允许指定论坛节点: ${child.title}`);
              }
              // 向前寻找第一个有 forumNode 的节点，作为前置节点
              prevId = '';
              for (let j = index + 1; j < parent.children!.length; j++) {
                const sibling = parent.children![j];
                if (sibling.forumNode) {
                  prevId = sibling.forumNode.key.toString();
                  break;
                }
              }

              logger.debug('Insert new node:', child.title, parentId, prevId);
              const newId = await convertLarkToForumTask({
                client,
                task: {
                  draft: req.draft,
                  isDraftPost: false,
                  empty: child.option === 'empty-node',
                  type: 'WIKI',
                  larkToken: child.larkToken!,
                  forumWikiId: wikiId,
                  forumPostId: '', // 新建节点
                  reuseObjects: req.reuseObjects,
                  parentId: parentId || '',
                  prevId: prevId || '',
                  advancedFeatures: req.advancedFeatures,
                  targetLarkTokenForReference: targetLarkTokenForReference,
                  convertUserMentions: req.convertUserMentions,
                  forceTableHeader: req.forceTableHeader,
                  exportSheetStyles: req.exportSheetStyles,
                  colorizeHeadingNumbers: req.colorizeHeadingNumbers,
                },
                updateTaskProgress,
                onWarnings,
              });
              finished += 1;
              child.forumPostId = newId.toString();
              if (child.children?.find(item => item.option !== 'none')) {
                // 只有在有子节点需要处理时，才记录新节点ID，避免不必要的重载
                needFoundNodeIds.push(newId.toString()); // 记录新节点ID
              }
              logger.debug('Insert new node success:', child.title, newId, parentId, prevId);
              break;
            default:
              // 其他模式，不做处理
              break;
          }
        }
        // 如果有节点插入，重新加载目录结构，直到所有新节点都出现在wikiNodeMap中
        if (needFoundNodeIds.length > 0) {
          const maxRetries = 180; // 最大重试次数
          const retryInterval = 1000; // 重试间隔(毫秒)
          let retries = 0;
          let allNodesFound = false;

          while (!allNodesFound && retries < maxRetries) {
            checkCanceled();
            await sendMessage<LarkConvertStateChangeResponse>(MessageId.LarkConvertStateChange, {
              state: LarkConvertState.Converting,
              message: {
                type: 'info',
                title: '正在转换',
                description: `新建节点已完成，正在重新加载目录结构，以确保新节点生效... (${retries + 1}/${maxRetries})`,
                progress: Math.min(99, Math.round((finished / total) * 100)),
              },
            }, 'popup');

            checkCanceled();
            treeRoot = (await RoboMasterBBSApi.developersServerRestWikiInfoIdPost(wikiId)).data?.data?.treeRoot;
            wikiNodeMap = buildWikiNodeMap(treeRoot);

            // 检查所有新节点是否都在wikiNodeMap中
            allNodesFound = needFoundNodeIds.every(nodeId => wikiNodeMap![nodeId] !== undefined);

            if (!allNodesFound) {
              retries++;
              logger.debug(`New nodes not found in wikiNodeMap, retrying (${retries}/${maxRetries})...`);
              await new Promise(resolve => setTimeout(resolve, retryInterval));
            } else {
              logger.debug('All new nodes found in wikiNodeMap:', needFoundNodeIds);
            }
          }
          if (!allNodesFound) {
            throw new Error(`重新加载目录结构失败，部分新节点未找到，请稍后手动调整目录结构: ${needFoundNodeIds.join(', ')}`);
          }
          logger.debug('Reload wiki node map:', wikiNodeMap);
        }
        for (const [index, child] of parent.children.entries()) {
          checkCanceled();
          if (child.children && child.children.length > 0) {
            await traverse(child);
          }
        }
      }
      checkCanceled();
      await traverse(catalogueRoot);
    }

    // 检查是否已取消
    checkCanceled();

    // 全部完成
    const warningList = Array.from(allWarnings);
    currentConvertState = LarkConvertState.Success;
    await sendMessage<LarkConvertStateChangeResponse>(MessageId.LarkConvertStateChange, {
      state: LarkConvertState.Success,
      message: warningList.length > 0
        ? {
          type: 'warning',
          title: '转换完成（已降级）',
          description: '文档已导入，请刷新页面查看。',
          progress: 100,
          warnings: warningList,
        }
        : {
          type: 'success', title: '转换成功', description: '飞书文档已成功转换为论坛文章，请刷新页面查看。', progress: 100,
        },
    }, 'popup')
    // 清除转换状态（延迟清除，让用户看到成功消息）
    setTimeout(() => {
      currentConvertState = LarkConvertState.Ready;
      currentConvertType = undefined;
    }, 5000);
  } catch (e) {
    // 如果是取消操作，发送取消状态
    if (cancelFlag || (e instanceof Error && e.message === '转换已取消')) {
      currentConvertState = LarkConvertState.Canceled;
      await sendMessage<LarkConvertStateChangeResponse>(MessageId.LarkConvertStateChange, {
        state: LarkConvertState.Canceled,
        message: {
          type: 'warning', title: '转换已取消', description: '转换任务已被用户取消。',
        },
      }, 'popup')
      // 清除转换状态（延迟清除，让用户看到取消消息）
      setTimeout(() => {
        currentConvertState = LarkConvertState.Ready;
        currentConvertType = undefined;
      }, 3000);
      return;
    }
    let msg: string | undefined;
    if (e instanceof AxiosError) {
      msg = larkErrorMsg(e);
    } else {
      msg = (e as Error).message;
    }
    currentConvertState = LarkConvertState.Failed;
    await sendMessage<LarkConvertStateChangeResponse>(MessageId.LarkConvertStateChange, {
      state: LarkConvertState.Failed,
      message: {
        // @ts-ignore
        type: 'danger', title: '转换失败', description: `转换飞书文档为论坛文章失败，错误信息: ${msg}`,
      },
    }, 'popup')
    // 清除转换状态（延迟清除，让用户看到失败消息）
    setTimeout(() => {
      currentConvertState = LarkConvertState.Ready;
      currentConvertType = undefined;
    }, 5000);
  }
}

async function convertLarkToForumTask({ client, task, updateTaskProgress, onWarnings }: {
  client: lark.Client,
  task: ConvertLarkToForumTask,
  updateTaskProgress: (title: string, subProgress: number, io?: { ioLabel: string, ioProgress: number }) => void,
  onWarnings?: (warnings: string[]) => void,
}): Promise<number> {
  logger.debug('Convert task:', task);

  checkCanceled();
  const document = await client.docx.document.get({
    path: {
      document_id: task.larkToken,
    },
  });
  let lastBlockProgress = 0;
  const onProgress = (progress: number) => {
    lastBlockProgress = progress;
    updateTaskProgress(document.data?.document?.title || '', progress);
  };
  const onIOProgress = (label: string, ioProgress: number) => {
    updateTaskProgress(
      document.data?.document?.title || '',
      lastBlockProgress,
      ioProgress < 1 ? { ioLabel: label, ioProgress } : undefined,
    );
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
    checkCanceled();
    it?.items?.forEach(block => {
      blocks.push(block);
    })
  }

  checkCanceled();
  let postData: DevelopersServerRestPostsInfoIdPost200ResponseData | undefined
  if (task.forumPostId) {
    postData = (await RoboMasterBBSApi.developersServerRestPostsInfoIdPost(task.forumPostId)).data!.data;
  }
  checkCanceled();
  let result: DocxConvertResult;
  if (!task.empty) {
    const converter = new DocxConverter({
      client,
      blocks,
      documentId: document.data?.document?.document_id || task.larkToken,
      onProgress,
      onIOProgress,
      checkCanceled,
      source: { data: postData, reuseObjects: task.reuseObjects },
      convertUserMentions: task.convertUserMentions !== false, // 默认开启转换用户名称
      forceTableHeader: task.forceTableHeader === true, // 默认关闭强制表头
      exportSheetStyles: task.exportSheetStyles !== false, // 默认开启导出电子表格样式
      colorizeHeadingNumbers: task.colorizeHeadingNumbers !== false, // 默认开启编号着色（#1356f0）
    });
    result = await converter.Convert();
    if (result.warnings.length > 0) {
      onWarnings?.(result.warnings);
    }
  } else {
    result = {
      html: '<p><br></p>',
      headImg: '[]',
      attachments: [],
      fileItems: [],
      warnings: [],
    } as DocxConvertResult;
    onProgress(1);
  }

  checkCanceled();
  switch (task.type) {
    case 'ARTICLE':
      const newArticleData: DevelopersServerRestArticleSavePostRequest = {
        isPublish: !task.draft,
        previousId: task.previousId ? task.previousId : task.forumPostId,
        id: task.forumPostId,
        title: document.data?.document?.title || '',
        contactPic: postData?.contactPic || '',
        contactText: postData?.contactText || '',
        attachments: result.attachments,
        contentType: "HTML",
        htmlContent: result.html,
        markdownContent: "",
        tagIds: postData?.tags.map(tag => tag.id) || [],
        headImg: result.headImg,
        fileItems: result.fileItems,
        directory: postData?.directory || '',
        references: postData?.references || [],
      };
      if (newArticleData.tagIds.length === 0) {
        newArticleData.tagIds.push('73');
      }
      logger.debug('Save article post:', newArticleData);
      const response = await RoboMasterBBSApi.developersServerRestArticleSavePost('', newArticleData);
      if (!response.data.success) {
        throw new Error(`转换失败[${response.data.code}]: ${response.data.message}`);
      }
      return response.data.data;
    case "FAQ":
      const newFaqData: DevelopersServerRestArticleSavePostRequest = {
        isPublish: !task.draft,
        previousId: task.previousId ? task.previousId : task.forumPostId,
        id: task.forumPostId,
        title: document.data?.document?.title || '',
        contactPic: postData?.contactPic || '',
        contactText: postData?.contactText || '',
        attachments: result.attachments,
        contentType: "HTML",
        htmlContent: result.html,
        markdownContent: "",
        tagIds: postData?.tags.map(tag => tag.id) || [],
        headImg: result.headImg,
        fileItems: result.fileItems,
        directory: postData?.directory || '',
        references: postData?.references || [],
      };
      if (newFaqData.tagIds.length === 0) {
        newFaqData.tagIds.push('73');
      }
      logger.debug('Save FAQ post:', newFaqData);
      const faqResponse = await RoboMasterBBSApi.developersServerRestFaqSavePost('', newFaqData);
      if (!faqResponse.data.success) {
        throw new Error(`转换失败[${faqResponse.data.code}]: ${faqResponse.data.message}`);
      }
      return faqResponse.data.data;
    case "WIKI":
      const previousId = task.isDraftPost ? (task.previousId || '') : (task.previousId || task.forumPostId);
      const newWikiData: DevelopersServerRestWikiNodeNewPostRequest = {
        isPublish: false,
        previousId,
        id: task.isDraftPost ? task.forumPostId : '',
        title: document.data?.document?.title || '',
        contactPic: postData?.contactPic || '',
        contactText: postData?.contactText || '',
        attachments: result.attachments,
        contentType: "HTML",
        htmlContent: result.html,
        markdownContent: "",
        tagIds: postData?.tags.map(tag => tag.id) || [],
        headImg: result.headImg,
        fileItems: result.fileItems,
        wikiId: task.forumWikiId || '',
        directory: postData?.directory || '[]',
        parentId: task.parentId,
        prevId: task.prevId,
        references: (() => {
          // return postData?.references || [];
          const targetPostId = 814495;
          const refs = [...(postData?.references || [])];
          // 只在 wiki 模式下，且开启了高级功能，且当前文档是目标文档时才添加引用
          if (task.type === 'WIKI' && task.advancedFeatures && 
              task.targetLarkTokenForReference && 
              task.larkToken === task.targetLarkTokenForReference) {
            // 检查引用是否已存在（接口返回字段为 citedPostId，本地新增为 postId）
            const exists = refs.some((ref: any) => ref.postId === targetPostId || ref.citedPostId === targetPostId);
            const orderNum = refs.length + 1;
            if (!exists) {
              refs.push({
                author: "夏影",
                title: "【RM Extension - 扩展 RM 无限可能】软件说明书",
                citedPostCreateAt: new Date().getTime(),
                url: `https://bbs.robomaster.com/article/${targetPostId}`,
                category: "OL",
                orderNum: orderNum,
                postId: targetPostId,
                season: "",
                type: 1,
                contentId: `bbs://reference.com/1/${task.forumWikiId}/${task.forumPostId}/${targetPostId}/${orderNum}`
              });
            }
          }
          return refs;
        })(),
      };

      if (task.isDraftPost) {
        newWikiData.isPublish = !task.draft;
        logger.debug(task.draft ? 'Save existing draft post:' : 'Publish existing draft post:', newWikiData);
        const response = await RoboMasterBBSApi.developersServerRestWikiNodeNewPost('', newWikiData);
        if (!response.data.success) {
          throw new Error(`转换失败[${response.data.code}]: ${response.data.message}`);
        }
        return response.data.data;
      }

      // 新建节点或覆盖已发布 Wiki 节点：先以 id='' 创建草稿，再基于草稿 ID 发布
      newWikiData.isPublish = false;
      logger.debug('Create draft for wiki post:', newWikiData);
      const draftResponse = await RoboMasterBBSApi.developersServerRestWikiNodeNewPost('', newWikiData);
      if (!draftResponse.data.success) {
        throw new Error(`转换失败[${draftResponse.data.code}]: ${draftResponse.data.message}`);
      }
      const draftId = draftResponse.data.data;
      if (task.draft) {
        return draftId;
      }

      newWikiData.isPublish = true;
      newWikiData.id = draftId.toString();
      logger.debug('Publish wiki draft post:', newWikiData);
      const publishResponse = await RoboMasterBBSApi.developersServerRestWikiNodeNewPost('', newWikiData);
      if (!publishResponse.data.success) {
        throw new Error(`转换失败[${publishResponse.data.code}]: ${publishResponse.data.message}`);
      }
      return publishResponse.data.data;
  }
}