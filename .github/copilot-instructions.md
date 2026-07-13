# Copilot Instructions for valeriavg.dev

## Architecture Overview

This is a **hybrid SSG/SPA blog platform** built with Hono that generates static HTML during build while maintaining dynamic capabilities for preview/development.

### Core Build Flow

1. **Development**: `npm run dev` - Vite dev server with Hono adapter for live development
2. **Static Generation**: `npm run build` - Runs `scripts/ssg.ts` to pre-render all pages to `./build/`
3. **Deployment**: `npm run deploy` - Deploys to Cloudflare Pages with Wrangler

### Key Architectural Patterns

**Content-First Architecture**: All blog content lives in `content/` as Markdown files with frontmatter. The system auto-discovers articles and generates:

- Individual article pages (`/:slug`)
- Paginated blog listings (`/blog`, `/blog/2`, etc.)
- Tag-based filtering (`/tags/:tag`, `/tags/:tag/2`, etc.)
- RSS feed (`/feed.xml`) and sitemap (`/sitemap.xml`)

**Feature-Based Organization**: Routes are organized in `src/features/` where each feature (blog, home, sitemap, feed) is a Hono sub-app with its own components and logic.

**JSX-in-TypeScript Rendering**: Uses Hono's JSX renderer for server-side rendering. The `src/core/renderer.tsx` wraps all pages in the `Layout` component.

## Development Workflows

### Adding New Blog Posts

Create files in `content/` either as:

- `content/article-slug.md` for simple posts
- `content/article-slug/index.md` for posts with images/assets

Required frontmatter:

```yaml
---
id: unique-identifier
title: Post Title
tags: [javascript, tutorial]
date: 2025-01-01
summary: Brief description
quote: Optional short quote for OG image (falls back to summary)
---
```

### Testing

- `npm test` runs Vitest tests
- Tests focus on CSS rendering and component behavior (see `src/css.test.ts`)
- No complex test setup required - tests run directly against TypeScript

### Local Preview

- `npm run preview` uses Wrangler dev for Cloudflare Pages-compatible preview
- `npm run dev` for faster Vite development server

## Project-Specific Conventions

**Content Management**: The `src/lib/content.ts` module handles all content operations:

- `getArticlesByPubDate()` - Returns all articles sorted by publication date
- `getArticleBySlug()` - Loads and renders a single article with markdown processing
- `getArticlesByTag()` - Filters articles by tag
- `getRelatedArticles()` - Finds articles with overlapping tags

**URL Structure**: Clean URLs without file extensions:

- Articles: `/:slug` (maps to `content/:slug.md` or `content/:slug/index.md`)
- Blog pagination: `/blog/:page`
- Tag filtering: `/tags/:tag/:page`

**Static Asset Handling**:

- Static files in `static/` are served directly
- Images in `content/` subdirectories are copied to `build/` during SSG (see `scripts/ssg.ts`)
- Vite handles JSX import source switching for dev vs. preview

**OG Image Generation**: Social sharing preview images are generated at build time (not runtime). `src/lib/og.ts` uses `satori` + `@resvg/resvg-js` to render a black-and-white PNG (1200×630) per article with the logo, a quote, the title, and byline. The SSG script writes these to `build/og/:slug.png`. Article frontmatter can include an optional `quote` field; if absent, the `summary` is used as fallback. Font files (Inter WOFF) live in `static/fonts/`.

**CSS-in-JS**: Uses Hono's CSS helper for component styling (see `src/theme/Layout.tsx`). Styles are generated at runtime and injected into `<Style />` component.

## Integration Points

**Cloudflare Pages**: Wrangler config in `wrangler.jsonc` sets up static asset serving with 404 handling and auto trailing slashes.

**Markdown Processing**: Uses `marked` with custom renderer and walkTokens for advanced markdown features (see `src/lib/markdown.ts`).

**Build Optimization**: The SSG script (`scripts/ssg.ts`) intelligently builds only published articles (non-draft) and handles pagination boundaries automatically.

When modifying routing, ensure both the Hono route definitions and the SSG script are updated to maintain build/runtime consistency.
