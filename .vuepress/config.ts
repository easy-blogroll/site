import { fileURLToPath } from 'node:url';

import { defineUserConfig } from 'vuepress';

import theme from './theme.js';

const base = process.env.DOCS_BASE_PATH || '/';

export default defineUserConfig({
  base,
  pagePatterns: ['en/**/*.md', 'zh/**/*.md'],
  public: fileURLToPath(new URL('./static/', import.meta.url)),
  head: [['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}favicon.svg` }]],
  locales: {
    '/zh/': {
      lang: 'zh-CN',
      title: 'Easy Blogroll',
      description: 'Easy Blogroll 是一个自托管的友情链接管理系统，通过博客插件实现友链申请、审核和自动发布。',
    },
    '/en/': {
      lang: 'en-US',
      title: 'Easy Blogroll',
      description: 'Easy Blogroll is a self-hosted blogroll management system that automates link submissions, moderation, and publishing through integrations with blogging platforms.',
    },
  },
  theme,
});
