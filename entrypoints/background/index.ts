import { LoadMetaKey, RoboMasterBBSApi } from "@/utils/robomaster/auth.ts";
import { onMessage, sendMessage } from "webext-bridge/background";
import { BridgeMessage } from "webext-bridge";
import { ConvertLarkToForumRequest, LarkConvertStateChangeResponse, MessageId } from "@/entrypoints/message.ts";
import { LarkConvertState } from "@/utils/lark/convert_status.ts";
import { getPostIdFromForumObject } from "@/utils/robomaster/convert.ts";
import { NewLarkClient } from "@/utils/lark/client.ts";
import * as lark from "@summer-lights/larksuiteoapi-node-sdk";
import { DocxConverter } from "@/utils/lark/convert.ts";
import { WikiTreeNode } from "@/utils/robomaster/openapi";
import { buildWikiNodeMap, WikiNode, WikiNodeMap } from "@/utils/robomaster/wiki.ts";
import { onConvertLarkToForum } from "@/entrypoints/background/lark.ts";

export default defineBackground(() => {
  console.log('Hello background!', { id: browser.runtime.id });
  initMessage();

  // TODO: 仅供调试
  LoadMetaKey().then();
});

function initMessage() {
  onMessage(MessageId.ConvertLarkToForum, onConvertLarkToForum);
}
