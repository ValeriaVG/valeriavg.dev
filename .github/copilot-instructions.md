# Copilot Instructions for valeriavg.dev

Personal site and blog of Valeria Viana Gusmao, built on [EmDash](https://github.com/emdash-cms/emdash) (Astro 7 on Cloudflare Workers). See `AGENTS.md` and `.agents/skills/` for EmDash itself.

## Architecture
- **Content lives in the CMS**, not in the repo: D1 (`valeriavg-dev-cms`) for entries, R2 (`valeriavg-dev-media`) for media. Admin: `/_emdash/admin`.
- **Content model** in `seed/seed.json` (posts, talks, pages; tags). The seed only applies to empty databases. After adding fields, run `pnpm schema:sync` (`--url` + `EMDASH_TOKEN` for production).
- **Routes** (`src/pages`): `/` home, `/:slug` posts, `/blog[/N]` and `/tags/:tag[/N]` (3 per page), `/feed.xml` (Atom, entry IDs from `legacy_id`), `/media/<key>` (friendly media URLs), `/og/<slug>.png` (share images).
- **Agent endpoints:** Markdown negotiation (`Accept: text/markdown`, `/slug.md`) in `src/middleware.ts`, `/.well-known/search`, public read-only MCP at `/mcp` (`src/lib/mcp.ts`), WebMCP, Agent Skills.
- **`plugins/site-blocks`:** local EmDash plugin. Provides the "Interactive demo" Portable Text block (Preact islands in `src/demos`) and the "Social image" editor panel (renders images in a Web Worker with satori + resvg WASM).
- **Styling:** Astro scoped styles; monochrome, system font stack, 48rem column.

## Conventions
- Keep URLs stable; the site replaced a static site and old URLs must keep working.
- Every public route needs an edge-cache rule in `astro.config.mjs` (`routeRules`) and should pass the `cacheHint` from EmDash queries to `Astro.cache.set()`.
- Media URLs: use `mediaUrl()` / `internalMediaPath()` from `src/lib/site.ts`. Never build internal rewrite paths from unvalidated input.

## Workflow
- `pnpm dev`: local site + admin (dev bypass login at `/_emdash/api/setup/dev-bypass`)
- `pnpm typecheck`, `pnpm build`
- CI (`.github/workflows/ci.yml`): PRs typecheck and build; merges to `main` deploy to Cloudflare.
