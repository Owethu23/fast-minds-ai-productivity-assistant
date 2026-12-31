# Deploying Fast Minds AI Productivity

The app has one server function, so it needs a host that runs Node or a serverless function. A static file host will not work. Both routes below need the same environment variable: `LOVABLE_API_KEY`.

Build it once locally before you deploy, so a failure shows up on your machine:

```sh
bun install
bun run build
bun run preview
```

## 1. Lovable (primary)

This project lives in Lovable and Lovable generates and manages its `LOVABLE_API_KEY`, so there is nothing to configure.

1. Open the project at <https://lovable.dev/projects/54c36ceb-3681-4ec7-8aeb-f8dc8027359a>.
2. Click **Publish** in the top right of the editor, next to Share.
3. Keep or edit the suggested `<your-app>.lovable.app` address, then click **Publish** again. The dialog runs its security checks and shows the live link when the deploy finishes.
4. After that, publishing again is the way to ship new work: open the dialog and click **Publish changes**. The live site keeps serving the last published version until you do.

A custom domain is added from **More â Domains** in the project toolbar (paid plans). Lovable handles the DNS records and the certificate.

Commits pushed to the connected branch sync back into the editor, so avoid force-pushing or rebasing commits that are already pushed.

## 2. Vercel (fallback)

Use this if you need the app on your own Vercel account.

1. Import the repository at <https://vercel.com/new>.
2. Set **Install Command** to `bun install`. Vercel detects Bun from `bun.lock`.
3. Set **Build Command** to `bun run build`.
4. Add an environment variable named `LOVABLE_API_KEY`, set for Production, Preview and Development. Copy the value from the Lovable project's Secrets.
5. Deploy.

The build picks its target from the platform. `vite.config.ts` wraps nitro, which uses Cloudflare as its default target: run `bun run build` on its own and it writes a Cloudflare Worker to `.output/server/wrangler.json`. On Vercel the `VERCEL` environment variable is set during the build, nitro switches to the Vercel preset, and the build writes `.vercel/output`, which Vercel deploys as a function plus static assets. I checked both builds locally with `VERCEL=1 bun run build` and a plain `bun run build`.

If you rotate the key in Lovable, the old value stops working, so update the Vercel environment variable in the same pass and redeploy.
