import { LoadMetaKey } from "@/utils/robomaster/auth.ts";
import { onMessage } from "webext-bridge/background";
import { MessageId } from "@/entrypoints/message.ts";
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
