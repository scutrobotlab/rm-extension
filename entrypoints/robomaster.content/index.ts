const INJECT_SRC = browser.runtime.getURL('/iframe-inject.js');
const RMLIVE_STORAGE_KEY = 'local:rmlive_enabled';

function injectScript(): void {
  if (document.querySelector(`script[src="${INJECT_SRC}"]`)) return;
  const s = document.createElement('script');
  s.src = INJECT_SRC;
  s.async = true;
  document.body.append(s);
}

function hideAndInject(el: Element): void {
  const htmlEl = el as HTMLElement;
  htmlEl.style.visibility = 'hidden';
  injectScript();

  // iframe-inject.js 将 iframe 挂载到容器后再恢复可见
  const restoreObserver = new MutationObserver(() => {
    if (el.querySelector('#rm-live-iframe')) {
      restoreObserver.disconnect();
      htmlEl.style.visibility = '';
    }
  });
  restoreObserver.observe(el, { childList: true });
}

function waitForContainer(ctx: typeof ContentScriptContext.prototype): void {
  const existing = document.querySelector('.page-content');
  if (existing) {
    hideAndInject(existing);
    return;
  }

  const observer = new MutationObserver(() => {
    if (!ctx.isValid) {
      observer.disconnect();
      return;
    }
    const el = document.querySelector('.page-content');
    if (el) {
      observer.disconnect();
      hideAndInject(el);
    }
  });

  ctx.addEventListener(window, 'wxt:locationchange', () => observer.disconnect());
  observer.observe(document.documentElement, { childList: true, subtree: true });
}

export default defineContentScript({
  matches: [
    'https://www.robomaster.com/live*',
  ],
  async main(ctx) {
    const enabled = await storage.getItem<boolean>(RMLIVE_STORAGE_KEY);
    if (enabled) {
      waitForContainer(ctx);
    }

    storage.watch<boolean>(RMLIVE_STORAGE_KEY, (newValue) => {
      if (newValue) {
        waitForContainer(ctx);
      }
    });
  },
});
