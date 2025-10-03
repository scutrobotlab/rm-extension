import { AxiosError } from "axios";

export function larkErrorMsg(error: AxiosError): string | undefined {
  if (error.response) {
    const data = error.response.data;
    // @ts-ignore
    const message: string = data.msg;
    switch (error.response.status) {
      case 400:
        return `400 Bad Request: 请求错误，请检查请求参数是否正确。${message}`;
      case 401:
        return `401 Unauthorized: 未授权，请检查是否需要重新登录。${message}`;
      case 403:
        return `403 Forbidden: 禁止访问，请确认你有权限访问该资源。${message}`;
      case 404:
        return `404 Not Found: 未找到资源，请检查URL是否正确。${message}`;
      case 500:
        return `500 Internal Server Error: 服务器错误，请稍后重试。${message}`;
      case 502:
        return `502 Bad Gateway: 网关错误，请稍后重试。${message}`;
      case 503:
        return `503 Service Unavailable: 服务不可用，请稍后重试。${message}`;
      case 504:
        return `504 Gateway Timeout: 网关超时，请稍后重试。${message}`;
    }
  }
  return undefined;
}