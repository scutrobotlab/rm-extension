const INJECT_SRC = browser.runtime.getURL('/iframe-inject.js');
const RMLIVE_STORAGE_KEY = 'local:rmlive_enabled';

function injectScript(): void {
  if (document.querySelector(`script[src="${INJECT_SRC}"]`)) return;
  const s = document.createElement('script');
  s.src = INJECT_SRC;
  s.async = true;
  document.body.append(s);
}

function waitForContainer(ctx: typeof ContentScriptContext.prototype): void {
  const existing = document.querySelector('.page-content');
  if (existing) {
    injectScript();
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
      injectScript();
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
