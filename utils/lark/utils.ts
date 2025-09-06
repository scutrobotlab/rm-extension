import * as lark from '@summer-lights/larksuiteoapi-node-sdk';

// 下载飞书文件为 Blob 对象
export async function DownloadFile(client: lark.Client, token: string): Promise<Blob | null> {
  // 从飞书获取图片临时下载链接
  const resp = await client.drive.media?.batchGetTmpDownloadUrl({
    params: {
      file_tokens: [token],
    }
  });
  if (resp.code != 0) return null;

  // 获取第一个下载链接
  const url = resp?.data?.tmp_download_urls?.[0]?.tmp_download_url;
  if (!url) return null;

  // 使用下载链接下载图片
  const response = await fetch(url);
  if (!response.ok) return null;
  return await response.blob();
}