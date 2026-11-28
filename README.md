# valeriavg.dev

Personal site of Valeria Viana Gusmao, running on [EmDash CMS](https://github.com/emdash-cms/emdash) on Cloudflare Workers.

```sh
pnpm install
pnpm dev          # http://localhost:4321 (admin: /_emdash/admin)
pnpm typecheck
pnpm build
```

Deploys happen automatically when `main` changes (GitHub Actions). `pnpm deploy` deploys manually.

The pre-CMS (Hono static site) version lives in the `legacy-site` tag.
