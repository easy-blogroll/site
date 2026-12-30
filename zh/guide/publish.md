# 发布友情链接

批准申请、导入链接或恢复已批准的链接后，重新构建并发布 Hexo 博客。删除已批准的链接后也需要发布。插件会在构建时读取后台的已批准链接并写入静态页面。

## 使用现有发布流程

- 如果博客由平台自动构建，在博客项目中运行现有的发布流程，选定用于正式上线的分支。GitHub Actions 工作流如果启用了 `workflow_dispatch`，可在博客仓库依次点击 **Actions**、对应工作流和 **Run workflow**。[GitHub 手动运行工作流](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/manually-run-a-workflow)
- 如果在本地构建，在博客目录确认构建进程可以读取 `BLOGROLL_BUILD_SECRET`，然后运行 `pnpm exec hexo generate --bail`。生成成功后，按平时的方式发布 `public/` 中的文件，例如运行已经配置好的 `pnpm exec hexo deploy`。[Hexo 命令文档](https://hexo.io/docs/commands.html)

发布流程应重新运行 Hexo 生成步骤。即使友情链接页的源码没变，插件也会在生成时重新获取列表，无需先运行 `hexo clean`。等待博客平台显示本次部署成功后，打开线上友情链接页查看变更。

## 配置部署 Webhook

如果博客托管平台提供能启动新构建的部署钩子，可在后台配置它。请从托管 Hexo 博客的项目复制正式分支的钩子地址。平台需要支持以空请求体的 HTTPS POST 触发构建。钩子地址通常包含触发凭据，请妥善保存。[Cloudflare Pages 部署钩子](https://developers.cloudflare.com/pages/configuration/deploy-hooks/) · [Vercel 部署钩子](https://vercel.com/docs/deploy-hooks)

1. 在 **设置** 的 **博客部署** 中点击 **添加 Webhook**，填写名称和 HTTPS 地址并保存。
2. 返回 **友链管理**，点击 **重新部署博客** 并确认。所有已配置地址都会收到请求。
3. 核对发送结果，再到博客平台查看构建和发布状态。请求发送成功只代表平台已接收请求。

公开列表有变化时，点击 **立即部署** 或 **稍后再说**。没有配置地址时可以手动构建博客。

如果提示 **Webhook 触发遇到问题**，按提示中的名称找到失败的钩子，检查博客平台的部署记录，再按需要点击 **重试全部 Webhook**。重试会调用当前配置的所有钩子，包括之前已成功的钩子。已保存的链接变更会保留。详见[常见问题排查](troubleshooting.md)。
