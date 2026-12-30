# 在本机运行 Node.js 服务

安装 Node.js 24.22.1 或 24.x 系列的更新版本，以及 pnpm 12.21.0。首次安装时，使用空的 MySQL 数据库，或在新建或已有的 PostgreSQL 数据库中使用空的 schema。准备好博客使用的 Turnstile 小组件密钥。见[快速开始](../getting-started.md)。

## 构建并启动

在终端设置以下环境变量，并将示例值换成自己的配置。`DATABASE_URL` 使用允许修改表结构并读写数据的直连账号。`TURNSTILE_SECRET_KEY` 填写 Turnstile 小组件的 **Secret Key**。

本机 MySQL 可使用 `mysql://user:password@localhost/blogroll`。当 `NODE_ENV` 未设置或不为 `production` 时，仅连接 `localhost`、`127.0.0.1` 或 `::1` 才允许在未启用 TLS 时获取 RSA 公钥。连接远程数据库或使用端口转发时，请配置受信任的证书并在地址末尾添加 `?sslmode=verify-full`。

```sh
export DATABASE_URL='postgresql://user:password@localhost/blogroll'
export BLOGROLL_ADMIN_PASSWORD='replace-with-a-unique-password'
export TURNSTILE_SECRET_KEY='your-turnstile-secret'
```

PostgreSQL 默认将业务表和迁移记录表放在 `public`。要指定其他 schema，可在上面的 `DATABASE_URL` 末尾添加 `?schema=blogroll`，或设置 `PG_SCHEMA=blogroll`。同时设置时，两处的值必须一致。

迁移和运行服务使用同一个数据库账号。如果 PostgreSQL 的目标 schema 已存在，只需授予该账号对该 schema 的 `ALL PRIVILEGES`。仅在需要服务创建缺失的 schema 时，才需授予该账号数据库级的 `CREATE` 权限。

先克隆[服务端仓库](https://github.com/easy-blogroll/server)，再在仓库根目录安装依赖、构建后台并启动服务。以下命令将 HTTP 服务限制在本机。

```sh
pnpm install --frozen-lockfile
pnpm build
NODE_ENV=development HOST=127.0.0.1 pnpm start
```

服务启动时会应用数据库迁移并初始化密钥。打开 [http://127.0.0.1:3000](http://127.0.0.1:3000)，使用站长密码登录，再按[连接 Hexo 站点](../connect.md)配置插件。启动失败时，查看终端输出和[故障排查](../troubleshooting.md)。

## 单独运行数据库迁移

沿用上面的数据库配置，从仓库根目录运行以下命令。

```sh
pnpm db:migrate
```

迁移成功后，在启动时设置 `BLOGROLL_AUTO_MIGRATE=false`。服务仍会检查数据库是否就绪。
