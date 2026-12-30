# Run locally with Node.js

Install Node.js 24.22.1 or a later 24.x release and pnpm 12.21.0. For a new installation, use an empty MySQL database or an empty PostgreSQL schema in a new or existing database. Have your blog's Turnstile widget secret ready. See [Getting started](../getting-started.md).

## Build and start the service

Set these environment variables in your terminal, replacing the sample values with your own. Use a direct connection URL for an account that can change the schema and read and write data. For `TURNSTILE_SECRET_KEY`, use your Turnstile widget's **Secret Key**.

```sh
export DATABASE_URL='postgresql://user:password@localhost/blogroll'
export BLOGROLL_ADMIN_PASSWORD='replace-with-a-unique-password'
export TURNSTILE_SECRET_KEY='your-turnstile-secret'
```

For local MySQL, use `mysql://user:password@localhost/blogroll`. When `NODE_ENV` is unset or differs from `production`, the driver can request the RSA public key without TLS only for `localhost`, `127.0.0.1` and `::1`. For remote databases or forwarded ports, use `?sslmode=verify-full` with a trusted certificate.

PostgreSQL uses `public` for both application tables and the migration history table by default. To select another schema, append `?schema=blogroll` to the example `DATABASE_URL` above or set `PG_SCHEMA=blogroll`. If you set both, the values must match.

Use the same database account for migrations and for running the service. If the PostgreSQL schema already exists, grant the account `ALL PRIVILEGES` on that schema. The account needs `CREATE` on the database only if the service must create a missing schema.

Install dependencies, build the admin portal, and start the service from the root of your local [server repository](https://github.com/easy-blogroll/server). The commands below limit HTTP access to your machine.

```sh
pnpm install --frozen-lockfile
pnpm build
NODE_ENV=development HOST=127.0.0.1 pnpm start
```

The service applies database migrations and initializes installation keys at startup. Open [http://127.0.0.1:3000](http://127.0.0.1:3000), sign in with the owner password, then follow [Connect your Hexo site](../connect.md) to configure the plugin. If startup fails, check the terminal output and [Troubleshooting](../troubleshooting.md).

## Run database migrations separately

Keep the database settings from above and run the following command from the repository root.

```sh
pnpm db:migrate
```

After migration succeeds, set `BLOGROLL_AUTO_MIGRATE=false` at startup. The service still checks database readiness.
