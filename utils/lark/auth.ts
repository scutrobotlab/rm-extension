import { storage } from '#imports';
import { Configuration, DefaultApi } from "@/utils/lark/openapi";
import { Logger } from "tslog";

const logger = new Logger({ name: "lark/auth" });

export const BaseUrl = "https://open.feishu.cn";
export const LarkApi = new DefaultApi(new Configuration({ basePath: BaseUrl }));

// 从环境变量中获取
// 仅用于测试和调试
export const LarkAppId: string = import.meta.env.WXT_LARK_APP_ID;
export const LarkAppSecret: string = import.meta.env.WXT_LARK_APP_SECRET;
export const LarkAccessToken: string = import.meta.env.WXT_LARK_ACCESS_TOKEN;

// 获取 Authorization Header
export async function GetAuthorization(): Promise<string> {
  const token = await GetAccessToken();
  return `Bearer ${token}`;
}

// 获取飞书 Access Token
export async function GetAccessToken(): Promise<string> {
  if (LarkAccessToken) {
    // 优先使用环境变量中的 Token，适用于测试和调试
    logger.debug("Using Lark Access Token from environment variable");
    return LarkAccessToken;
  }
  const expiredAt = await storage.getItem<number>("local:lark_access_token_expired_at");
  const expired = !expiredAt || (Date.now() > expiredAt);
  const token = await storage.getItem<string>("local:lark_access_token");
  if (!expired && token) {
    // Token 未过期且存在，直接返回
    logger.debug("Using cached Lark Access Token");
    return token;
  }

  // Token 过期或不存在，重新获取
  logger.debug("Fetching new Lark Access Token");
  const response = await LarkApi.openApisAuthV3TenantAccessTokenInternalPost(
    "",
    "application/json",
    {
      app_id: LarkAppId,
      app_secret: LarkAppSecret
    });
  if (response.data.code === 0) {
    const token = response.data.tenant_access_token;
    const expire = response.data.expire;
    await SetAccessToken(token, expire);
    return token;
  } else {
    throw new Error(`获取飞书 Access Token 失败: ${response.data.msg}`);
  }
}

// 设置飞书 Access Token
export async function SetAccessToken(token: string, expire: number): Promise<void> {
  await storage.setItem("local:lark_access_token", token);
  const expiredAt = Date.now() + (expire - 600) * 1000; // 提前10分钟过期
  await storage.setItem("local:lark_access_token_expired_at", expiredAt);
}

// 获取飞书 App ID
export async function GetAppId(): Promise<string | null> {
  return await storage.getItem<string>("local:lark_app_id");
}

// 设置飞书 App ID
export async function SetAppId(appId: string): Promise<void> {
  await storage.setItem("local:lark_app_id", appId);
}

// 获取飞书 App Secret
export async function GetAppSecret(): Promise<string | null> {
  return await storage.getItem<string>("local:lark_app_secret");
}

// 设置飞书 App Secret
export async function SetAppSecret(appSecret: string): Promise<void> {
  await storage.setItem("local:lark_app_secret", appSecret);
}