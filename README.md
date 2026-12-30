# Easy Blogroll documentation

This repository contains the [English](en/README.md) and [Chinese](zh/README.md) guides for the [server](https://github.com/easy-blogroll/server) and [Hexo NexT plugin](https://github.com/easy-blogroll/hexo-next-easy-blogroll).

Use Node.js 24.22.1 and pnpm 12.21.0. Run `pnpm install --frozen-lockfile` and `pnpm dev` from the repository root.
Run `DOCS_BASE_PATH=/site/ pnpm build` to check the project site locally. VuePress writes the site to `.vuepress/dist`.

Select GitHub Actions as the Pages source. The Pages workflow reads the base path from the repository settings.
