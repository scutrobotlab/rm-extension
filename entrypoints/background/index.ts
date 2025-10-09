import { LoadMetaKey } from "@/utils/robomaster/auth.ts";
import { onMessage } from "webext-bridge/background";
import { MessageId } from "@/entrypoints/message.ts";
import { onConvertLarkToForum } from "@/entrypoints/background/lark.ts";
import { Logger } from "tslog";

const logger = new Logger({ name: "background" });

export default defineBackground(() => {
  logger.info('Hello background!', { id: browser.runtime.id });
  initMessage();

  // TODO: 仅供调试
  LoadMetaKey().then();
});

function initMessage() {
  onMessage(MessageId.ConvertLarkToForum, onConvertLarkToForum);
}
