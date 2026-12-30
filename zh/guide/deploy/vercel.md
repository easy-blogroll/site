# 部署到 Vercel

## 创建数据库

如果你已经有了可以用的PostgreSQL数据库，那这一步可以跳过。

1. 进入Vercel，点击左侧栏的 `Storage` 进入存储服务配置页，点击 `Neon` 旁边的 `Create`
   ![](../../../assets/vercel-storage-create-neon.png)
2. 点 `Accept and Create` 同意协议并开始创建账户
3. `Region` 选 `Washington, D.C., USA`，`Installation Plans` 选 `Free` ，其余选项保持默认
  ![](../../../assets/vercel-marketplace-install-neon-new-account-choose-plan.png)
4. 接下来让你自定义数据库的名字，也可以不改，点 `Create` 进行到下一步
  ![](../../../assets/vercel-marketplace-install-neon-new-account-set-resource-name.png)
5. 在 `Database Provisioning` 结束后，点 `Continue` 将数据库连接到一个Vercel项目，这里先点 `Skip` 跳过，然后会跳转到数据库配置页
   ![](../../../assets/vercel-storage-neon-details.png)

## 创建项目

1. 在 GitHub 上 [Fork 服务端仓库](https://github.com/easy-blogroll/server/fork)
2. 进入 `Vercel` 管理面板的 `Projects` 页面，点击右上角的 `Create New`，弹出的菜单中选 `Project`
3. 把你fork之后得到的GitHub仓库地址粘贴进 `Import Git Repository`，如果你已经把GitHub链接到了Vercel的话，也可以在下面的列表中搜索你fork出来的仓库
4. 在 **Settings → Build and Deployment** 确认 **Root Directory** 为 `vercel`，启用 **Include source files outside of the Root Directory in the Build Step**，选择 Node.js **24.x**。使用默认 **Build Command** 和 **Output Directory**，由项目自带的 `vercel-build` 脚本构建后台并执行生产迁移。见 [Vercel 的仓库配置说明](https://vercel.com/docs/monorepos/monorepo-faq#can-i-share-source-files-between-projects-are-shared-packages-supported)。
5. 在 **Settings → Environment Variables** 启用 **Automatically expose System Environment Variables**，确认已为生产环境填写以下变量。

| 变量                           | 填写内容                                                             |
|--------------------------------|----------------------------------------------------------------------|
| `DATABASE_URL`                 | 数据库的连接地址                                                     |
| `BLOGROLL_ADMIN_PASSWORD`      | 登录管理后台的站长密码                                               |
| `TURNSTILE_SECRET_KEY`         | Turnstile 小组件的 **Secret Key**                                    |
| `CRON_SECRET`                  | 用 `openssl rand -hex 32` 生成一个随机值，供 Vercel 每日清理任务使用 |
| `ENABLE_EXPERIMENTAL_COREPACK` | `1`，让 Vercel 使用项目指定的 pnpm 版本                              |

PostgreSQL 默认使用 `public`。首次安装时，请选择空的 schema。要使用其他 schema，请在 Vercel 的 **Production** 环境中将 `PG_SCHEMA` 设为该 schema 的名称，例如 `blogroll`。如果同时设置了 `PG_SCHEMA` 和 `DATABASE_URL` 中的 `schema` 参数，两者的值必须一致。生产构建时的迁移和服务运行时都使用同一个数据库账号和同一个 schema。如果已预先创建该 schema，只需授予该账号对它的 `ALL PRIVILEGES`。只有需要迁移程序创建缺失的 schema 时，才需要授予该账号数据库级的 `CREATE` 权限。

保存设置后部署。如果首次构建已经开始，可以在 **Deployments** 中选择 **Redeploy**。部署成功后打开分配的 HTTPS 地址，使用站长密码登录，然后[接入 NexT](../connect.md)。

构建失败时，从该次部署的 **Build Logs** 查看迁移错误。访问服务返回 `503` 时，确认生产迁移已完成，并查看[常见问题](../troubleshooting.md)。
