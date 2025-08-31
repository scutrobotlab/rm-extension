import * as lark from "@larksuiteoapi/node-sdk";
import axios from "axios";

// 创建飞书客户端实例
export function NewLarkClient(): lark.Client {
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

  return new lark.Client({
    appId: "APP_ID",
    appSecret: "APP_SECRET",
    appType: lark.AppType.SelfBuild,
    domain: lark.Domain.Feishu,
    httpInstance: httpInstance,
    disableTokenCache: true,
  });
}