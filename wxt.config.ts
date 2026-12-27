import { defineConfig } from 'wxt';
import commonjs from 'vite-plugin-commonjs';

// See https://wxt.dev/api/config.html
export default defineConfig({
  modules: [
    '@wxt-dev/module-react',
    '@wxt-dev/auto-icons'
  ],
  manifest: ({ manifestVersion }) => ({
    name: "RM Extension - 扩展 RM 无限可能",
    short_name: 'RM Extension',
    description: '浏览器里的 RoboMaster 助手，一键赋能 RMer 的晋级之路。',
    permissions: [
      "storage",
      "declarativeNetRequestWithHostAccess",
      ...(manifestVersion === 3 ? ["offscreen"] : []),
    ],
    host_permissions: [
      "https://open.feishu.cn/*",
      "https://*.robomaster.com/*",
      "https://*.aliyuncs.com/*",
    ],
    declarative_net_request: {
      rule_resources: [
        {
          id: 'robomaster_headers',
          enabled: true,
          path: 'rules/robomaster-headers.json',
        },
      ],
    },
    web_accessible_resources: [
      {
        resources: ['iframe-inject.js'],
        matches: ['https://www.robomaster.com/*'],
      },
    ],
  }),
  vite: () => ({
    plugins: [
      commonjs({}), // 使用 CommonJS 插件
    ],
    build: {
      // 增强 CommonJS 转换支持
      commonjsOptions: {
        transformMixedEsModules: true, // 处理混合 ES 和 CommonJS 的模块
        strictRequires: true, // 启用严格的 require 解析
      },
    },
  }),
});
