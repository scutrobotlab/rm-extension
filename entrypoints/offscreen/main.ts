import {
  blobToDataUrl,
  BOARD_OFFSCREEN_RENDER_TYPE,
  BOARD_OFFSCREEN_TARGET,
  BoardRenderRequest,
  BoardRenderResponse,
  renderSvgToPngBlob,
} from '@/utils/lark/board';

chrome.runtime.onMessage.addListener((message: unknown, _sender, sendResponse) => {
  const req = message as Partial<BoardRenderRequest> | undefined;
  if (!req || req.target !== BOARD_OFFSCREEN_TARGET || req.type !== BOARD_OFFSCREEN_RENDER_TYPE) {
    return false;
  }

  (async () => {
    try {
      if (!req.svgText || !req.width || !req.height) {
        throw new Error('无效的画板渲染参数');
      }
      const pngBlob = await renderSvgToPngBlob(req.svgText, req.width, req.height);
      const dataUrl = await blobToDataUrl(pngBlob);
      const resp: BoardRenderResponse = { success: true, dataUrl };
      sendResponse(resp);
    } catch (error) {
      const resp: BoardRenderResponse = {
        success: false,
        error: error instanceof Error ? error.message : String(error),
      };
      sendResponse(resp);
    }
  })();

  return true;
});
