import { defineConfig } from 'wxt';

// See https://wxt.dev/api/config.html
export default defineConfig({
  modules: ['@wxt-dev/module-vue'],
  manifest: {
    permissions: [
      "storage",
      "cookies",
    ],
    host_permissions: [
      "https://open.feishu.cn/*",
      "https://*.robomaster.com/*",
    ],
  }
});
