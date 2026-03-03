import * as lark from '@summer-lights/larksuiteoapi-node-sdk';

// 下载飞书文件为 Blob 对象，失败时抛出异常
export async function DownloadFile(client: lark.Client, token: string): Promise<Blob> {
  // 从飞书获取图片临时下载链接
  const resp = await client.drive.media?.batchGetTmpDownloadUrl({
    params: {
      file_tokens: [token],
    }
  });
  if (resp.code != 0) throw new Error(`获取临时下载链接失败: ${token} code=${resp.code}`);

  // 获取第一个下载链接
  const url = resp?.data?.tmp_download_urls?.[0]?.tmp_download_url;
  if (!url) throw new Error(`临时下载链接为空: ${token}`);

  // 使用下载链接下载图片
  const response = await fetch(url);
  if (!response.ok) throw new Error(`下载文件失败: ${token} HTTP ${response.status}`);
  return await response.blob();
}