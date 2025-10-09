import { Configuration, DefaultApi } from "@/utils/robomaster/openapi";
import { Logger } from "tslog";

const logger = new Logger({ name: "robomaster/auth" });

export const BaseUrl = "https://bbs.robomaster.com";
export const RoboMasterBBSApi = new DefaultApi(new Configuration({ basePath: BaseUrl }));

const RMMetaKey = import.meta.env.WXT_RM_META_KEY;

// 加载 RoboMaster Meta Key
// 仅供测试和调试使用
export async function LoadMetaKey(): Promise<void> {
  if (RMMetaKey) {
    // 使用环境变量中的 Key，适用于测试和调试
    logger.debug("Using RoboMaster Meta Key from environment variable.");
    await chrome.cookies.set({
      url: "https://www.robomaster.com/",
      name: "_meta_key",
      value: RMMetaKey,
      domain: ".robomaster.com",
      path: "/",
    })
  } else {
    logger.warn("RoboMaster Meta Key not found.");
  }
}

// 获取 RoboMaster Meta Key
export async function GetMetaKey(): Promise<chrome.cookies.Cookie | null> {
  // 从浏览器 Cookie 中获取
  return await chrome.cookies.get({
    url: "https://www.robomaster.com/",
    name: "_meta_key"
  });
}