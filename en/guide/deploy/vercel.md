# Deploy to Vercel

[![Deploy to Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Feasy-blogroll%2Fserver&root-directory=vercel&env=DATABASE_URL,BLOGROLL_ADMIN_PASSWORD,TURNSTILE_SECRET_KEY,CRON_SECRET,ENABLE_EXPERIMENTAL_COREPACK&envDefaults=%7B%22ENABLE_EXPERIMENTAL_COREPACK%22%3A%221%22%7D)

## Before you deploy

For a new installation, use an empty MySQL database or an empty PostgreSQL schema in a new or existing database. Copy the direct connection URL from your database provider. Vercel uses the same account to migrate the database during production builds and to access the data at runtime. Give the account permission to change the schema and read and write data. Have your blog's Turnstile widget secret ready. See [Getting started](../getting-started.md).

## Create the project

1. Click the deploy button to copy the project to your Git account.
2. In **Settings → Build and Deployment**, confirm that **Root Directory** is `vercel`, enable **Include source files outside of the Root Directory in the Build Step**, and choose Node.js **24.x**. Leave **Build Command** and **Output Directory** on their defaults so the project's `vercel-build` script builds the admin portal and runs production migrations. See [Vercel's monorepo settings](https://vercel.com/docs/monorepos/monorepo-faq#can-i-share-source-files-between-projects-are-shared-packages-supported).
3. In **Settings → Environment Variables**, enable **Automatically expose System Environment Variables** and confirm that the following variables are set for Production.

| Variable | What to enter |
| --- | --- |
| `DATABASE_URL` | The direct connection URL of the database. |
| `BLOGROLL_ADMIN_PASSWORD` | A unique password for signing in to the portal. |
| `TURNSTILE_SECRET_KEY` | Your Turnstile widget's **Secret Key**. |
| `CRON_SECRET` | A random value generated with `openssl rand -hex 32` for Vercel's daily cleanup job. |
| `ENABLE_EXPERIMENTAL_COREPACK` | `1` so Vercel uses the pnpm version specified by the project. |

PostgreSQL defaults to the `public` schema. For a new installation, choose an empty schema. To use a different schema, set `PG_SCHEMA` in **Production** to its name, for example `blogroll`. If you set both `PG_SCHEMA` and the `schema` parameter in `DATABASE_URL`, their values must match. Production migrations and the running service use the same database account and schema. If you created the schema in advance, grant the account `ALL PRIVILEGES` on that schema. The account needs `CREATE` on the database only if migrations must create the schema.

Save the settings and deploy. If the first build has already started, choose **Redeploy** in **Deployments**. When deployment succeeds, open the assigned HTTPS URL, sign in with the owner password, then [connect your Hexo site](../connect.md).

If the build fails, check that deployment's **Build Logs** for migration errors. If the service returns `503`, confirm that the production migrations ran and see [Troubleshooting](../troubleshooting.md).

## Optional preview environment

Use a separate database or PostgreSQL schema for Vercel **Preview** deployments. Preview builds skip migrations. Before deploying a preview, set `DATABASE_URL` locally to the same direct connection URL as in **Preview**. For PostgreSQL, also match the **Preview** value of `PG_SCHEMA`, leaving it unset if **Preview** uses the default. Run the following command from the repository root.

```sh
pnpm db:migrate
```

If the preview site will accept link submissions, also set its `TURNSTILE_SECRET_KEY` in **Preview**. See [Vercel environment variables](https://vercel.com/docs/environment-variables).

## Import an existing repository manually

If you already have a copy of the project repository, choose **Add New → Project** in Vercel. Find your repository, click **Import**, and use the same settings above to create the project.

Configure a separate `BLOGROLL_ADMIN_PASSWORD` for previews. Use a different password from production.
