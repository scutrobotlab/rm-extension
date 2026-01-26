import { onMessage } from "webext-bridge/background";
import { MessageId } from "@/entrypoints/message.ts";
import { onConvertLarkToForum, onCancelLarkToForum, onGetLarkConvertStatus } from "@/entrypoints/background/lark.ts";
import { Logger } from "tslog";

const logger = new Logger({ name: "background" });

export default defineBackground(() => {
  logger.info('Hello background!', { id: browser.runtime.id });
  initMessage();

  if (import.meta.env.PROD) {
    logger.info('Running in production mode.');
  } else {
    logger.info('Running in development mode.');
  }
});

function initMessage() {
  onMessage(MessageId.ConvertLarkToForum, onConvertLarkToForum);
  onMessage(MessageId.CancelLarkToForum, onCancelLarkToForum);
  onMessage(MessageId.GetLarkConvertStatus, onGetLarkConvertStatus);
}
