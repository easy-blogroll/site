# 使用 Docker 部署

准备 Docker、一个空的 MySQL 数据库或一个空的 PostgreSQL schema，以及博客使用的 Turnstile 小组件密钥。见[快速开始](../getting-started.md)。

## 在本机试用

先克隆[服务端仓库](https://github.com/easy-blogroll/server)，再在仓库根目录创建 `.env`，写入 `DATABASE_URL` 和 `TURNSTILE_SECRET_KEY`。前者是容器可以访问的数据库直连地址，后者是 Turnstile 小组件的 **Secret Key**。请将凭据留在本机。

PostgreSQL 默认使用 `public`。如需指定其他 schema，可在 `.env` 中设置 `PG_SCHEMA=blogroll`，或在 `DATABASE_URL` 中添加查询参数 `schema=blogroll`。同时设置时，两处的值必须一致。业务表和迁移记录表都使用所选 schema，缺表时不会回退到 `public`。

迁移和日常运行使用同一个数据库账号。如果已预建空的 schema，只需授予该账号目标 schema 的全部权限，例如 `GRANT ALL PRIVILEGES ON SCHEMA blogroll TO blogroll_app`。只有在迁移需要创建缺失的 schema 时，才需授予数据库级 `CREATE` 权限。

在同一文件设置站长密码 `BLOGROLL_ADMIN_PASSWORD`。如使用 Docker Secret，可改用 `BLOGROLL_ADMIN_PASSWORD_FILE` 指定容器内挂载的密码文件路径。

在仓库根目录构建并启动容器。

```sh
docker build -f docker/Dockerfile -t easy-blogroll .
docker run --name blogroll-local --env-file .env -e NODE_ENV=development \
  -p 127.0.0.1:3000:3000 easy-blogroll
```

容器在开放端口前应用数据库迁移。打开 [http://localhost:3000](http://localhost:3000)，使用站长密码登录。容器启动失败时运行 `docker logs blogroll-local`。如果 Docker 通过桥接网关转发本机请求，导致服务返回 `403`，将容器看到的网关 IP 填入 `.env` 中的 `TRUSTED_PROXY_IPS`，再用更新后的环境变量创建容器。见[故障排查](../troubleshooting.md)。

## 配置生产 HTTPS

将容器和 HTTPS 反向代理接入同一私有 Docker 网络。下面以现有网络 `blogroll-net` 为例。应用端口只在私有网络内使用。

1. 给反向代理分配固定地址。在生产使用的 `.env` 中，将 `TRUSTED_PROXY_IPS` 设为应用实际看到的代理地址，例如 `172.28.0.2`。如果代理同时使用 IPv4 和 IPv6，填入两个确切地址，用逗号分隔。
2. 确认 `.env` 中配置的是生产数据库地址和 Turnstile 密钥，再启动容器。

   ```sh
   docker run -d --name blogroll --restart unless-stopped \
     --network blogroll-net --env-file .env -e NODE_ENV=production easy-blogroll
   ```

3. 在代理上为管理域名启用 HTTPS，并拒绝其他主机名的请求。以 Nginx 为例，在该域名的 HTTPS 服务器配置中加入以下路由，由代理设置 `Host` 和 `X-Forwarded-Proto`。

   ```nginx
   location / {
       proxy_pass http://blogroll:3000;
       proxy_set_header Host $http_host;
       proxy_set_header X-Forwarded-Proto $scheme;
   }
   ```

4. 打开你的 HTTPS 地址，使用站长密码登录，然后[连接 Hexo 站点](../connect.md)。

## 单独运行数据库迁移

单独运行迁移时，沿用应用的 `.env`。数据库必须能从迁移容器访问。如果数据库在私有 Docker 网络中，请给命令添加对应的 `--network`。请将凭据留在本机。

```sh
docker run --rm --env-file .env easy-blogroll node scripts/db-migrate.js
```

迁移成功后，在 `.env` 中设置 `BLOGROLL_AUTO_MIGRATE=false`。应用仍会在启动时检查数据库。
