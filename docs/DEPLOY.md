# Deployment Guide — Cloudflare Pages (Static SPA)

This site builds to a pure static bundle in `dist/` with zero server-side functions, zero databases, and zero cookies or browser storage.

## Prerequisites
- Node.js 18+ and `npm install`
- Cloudflare account authenticated locally:
  ```bash
  npx wrangler login
  npx wrangler whoami
  ```

## Build
```bash
npm run build
```
Output is written to `dist/`, including `dist/_redirects`, `dist/_headers`, and `dist/robots.txt`.

## Preview Deploy (Non-Indexed)
1. Create the Pages project once (if it does not exist yet):
   ```bash
   npx wrangler pages project create arch-computing --production-branch main
   ```
2. Deploy to the `preview` branch:
   ```bash
   npx wrangler pages deploy dist --project-name arch-computing --branch preview
   ```

## Production Deploy
Only run after completing `docs/LAUNCH_SWITCH.md`:
```bash
npm run build
npx wrangler pages deploy dist --project-name arch-computing --branch main
```

## Rollback
In the Cloudflare Dashboard -> **Workers & Pages** -> **arch-computing** -> **Deployments**, select the previous known-good deployment and click **Rollback to this deployment**, or redeploy the tagged commit (`git checkout <tag> && npm run build && npx wrangler pages deploy dist --project-name arch-computing --branch main`).
