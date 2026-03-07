import * as lark from '@summer-lights/larksuiteoapi-node-sdk';

// 下载飞书文件为 Blob 对象，失败时抛出异常
// onProgress: 0~1，有 Content-Length 时为精确进度，否则仅在完成时触发 1
export async function DownloadFile(
  client: lark.Client,
  token: string,
  onProgress?: (progress: number) => void,
): Promise<Blob> {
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

  // 使用下载链接下载图片，通过 ReadableStream 跟踪进度
  const response = await fetch(url);
  if (!response.ok) throw new Error(`下载文件失败: ${token} HTTP ${response.status}`);

  if (!onProgress || !response.body) {
    return await response.blob();
  }

  const contentLength = response.headers.get('Content-Length');
  const total = contentLength ? parseInt(contentLength, 10) : 0;
  const reader = response.body.getReader();
  const chunks: Uint8Array<ArrayBuffer>[] = [];
  let received = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value);
    received += value.byteLength;
    if (total > 0) {
      onProgress(received / total);
    }
  }

  onProgress(1);
  return new Blob(chunks);
}