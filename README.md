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

## License

The **source code** is [MIT](LICENSE) licensed.

Not covered by the MIT license:
- **Personal assets:** `public/valeria.png`, `public/logo.svg`, `public/favicon.png`, `public/kvart.webp` and the talk slides in `public/talks/*.pdf` are © Valeria Viana Gusmao, all rights reserved.
- **Talk and podcast artwork** in `public/talks/*.{jpg,jpeg}` belongs to the respective events and shows.
- **Fonts:** Inter (`public/fonts/`) is © The Inter Project Authors, under the [SIL Open Font License 1.1](public/fonts/LICENSE.txt).
- **Code highlighting theme:** `public/vendor/github-dim.css` is from [speed-highlight](https://github.com/speed-highlight/core), CC0-1.0.
- **Articles and other content** are stored in the CMS, not in this repository, and remain © Valeria Viana Gusmao.
