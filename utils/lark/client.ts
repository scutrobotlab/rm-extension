import * as lark from "@summer-lights/larksuiteoapi-node-sdk";
import axios from "axios";
import { GetAppId, GetAppSecret, LarkAppId, LarkAppSecret } from "@/utils/lark/auth";

// 创建飞书客户端实例
export async function NewLarkClient(): Promise<lark.Client> {
  const httpInstance = axios.create({
    adapter: "fetch",
  });

  // 添加请求拦截器，处理 GET 请求的 body 问题
  httpInstance.interceptors.request.use(config => {
    if (config.method?.toUpperCase() === 'GET') {
      // GET 请求不允许有 body，删除 data 字段
      config.data = null;
    }
    return config;
  })

  // 添加响应拦截器，统一返回 data 字段
  httpInstance.interceptors.response.use(resp => {
    return resp.data;
  })

  return new lark.Client({
    appId: await GetAppId() || LarkAppId,
    appSecret: await GetAppSecret() || LarkAppSecret,
    appType: lark.AppType.SelfBuild,
    domain: lark.Domain.Feishu,
    httpInstance: httpInstance,
  });
}