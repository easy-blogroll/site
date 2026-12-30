# Publish your blogroll

Build and publish the Hexo blog again after approving a submission, importing a link, or restoring or deleting an approved link. The plugin fetches the approved links during generation and adds them to the static page.

## Use your existing publishing workflow

- If a hosting platform builds your blog, run its existing publishing workflow for the production branch. If a GitHub Actions workflow supports `workflow_dispatch`, go to **Actions** in the blog repository, select the workflow and click **Run workflow**. [Manually run a GitHub Actions workflow](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/manually-run-a-workflow)
- If you build locally, make sure the build process can read `BLOGROLL_BUILD_SECRET`, then run `pnpm exec hexo generate --bail` from the blog directory. When generation succeeds, publish the files in `public/` as you usually do, for example by running `pnpm exec hexo deploy` if you already configured a Hexo deployer. [Hexo command documentation](https://hexo.io/docs/commands.html)

Run the Hexo generation step each time. The plugin fetches the list even when the blogroll source is unchanged, so you can skip `hexo clean`. When the blog host reports that the deployment succeeded, open the live blogroll page to check the changes.

## Set up deployment webhooks

If your blog host offers a hook that starts a new build, you can add it to the blogroll portal. Copy the hook URL for the production branch of the project that hosts your Hexo blog. The endpoint must accept an HTTPS POST with an empty body. Keep the URL private, as it typically contains the credentials needed to trigger a deployment. [Cloudflare Pages Deploy Hooks](https://developers.cloudflare.com/pages/configuration/deploy-hooks/) · [Vercel Deploy Hooks](https://vercel.com/docs/deploy-hooks)

1. In **Settings**, open **Blog deployment** and add a webhook with its name and HTTPS URL.
2. Return to **Manage links**, click **Redeploy blog** and confirm. This sends one request to every configured target.
3. Check the delivery counts, then verify the build and publication on the hosting platform. A successful request only confirms that the platform accepted it.

When the published list changes, choose **Deploy now** or **Later**. Without a webhook you can still build the blog manually.

If you see **There was a problem triggering webhooks**, find the failed hook by name and check the deployment history at your blog host. Click **Retry all webhooks** if needed. This calls every currently configured hook, including any that previously succeeded. Your saved link changes are kept. See [Troubleshooting](troubleshooting.md) for help with trigger errors.
