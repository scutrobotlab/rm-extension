const INJECT_SRC = 'https://rmlive.scutbot.cn/iframe-inject.js';

function injectScript(container: Element): void {
  if (container.querySelector(`script[src="${INJECT_SRC}"]`)) return;
  container.innerHTML = '';
  const s = document.createElement('script');
  s.src = INJECT_SRC;
  s.async = true;
  container.append(s);
}

function waitForContainer(ctx: typeof ContentScriptContext.prototype): void {
  const existing = document.querySelector('.page-content');
  if (existing) {
    injectScript(existing);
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
      injectScript(el);
    }
  });

  ctx.addEventListener(window, 'wxt:locationchange', () => observer.disconnect());
  observer.observe(document.documentElement, { childList: true, subtree: true });
}

export default defineContentScript({
  matches: [
    'https://www.robomaster.com/live*',
    'http://www.robomaster.com/live*',
  ],
  main(ctx) {
    waitForContainer(ctx);
  },
});
