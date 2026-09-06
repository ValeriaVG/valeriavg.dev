# Components

A small set of reusable, composable page-section components. Each one carries
its own styling (via `hono/css`), so you can drop them into any page in any
order and rotate them as you see fit — no styles to import, no CSS ordering to
worry about. Identical styles are deduplicated automatically.

The components contain no copy of their own: every word a visitor reads comes
from the props you pass. Write the content yourself, compose it here.

Import everything from the barrel:

```tsx
import {
  Section,
  Hero,
  Statement,
  FeatureList,
  Testimonial,
  Checklist,
  Comparison,
  PricingPanel,
  About,
  CallToAction,
} from "components";
```

## The components

| Component      | Props                                                                                                  | What it renders                                                                                                         |
| -------------- | ------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------- |
| `Section`      | `title?`, children                                                                                     | Standard section spacing (4rem) with optional `<h2>` heading. Wrap other components in it.                              |
| `Hero`         | `kicker?`, `title`, `lede?`, `ctaHref?`, `ctaLabel?`, `ctaNote?`                                       | Page-top hero: small uppercase kicker, `<h1>` headline, lead paragraph, dark button. Use once per page.                 |
| `Statement`    | children                                                                                               | One emphasized line of voice (stance, promise) — italic with a dark left border.                                        |
| `FeatureList`  | `items: { title, text }[]`                                                                             | Stack of titled points, each a bold `<h3>` + paragraph.                                                                 |
| `Testimonial`  | `quote`, `cite?`, `note?`                                                                              | A pull-quote with attribution, plus optional small print below.                                                         |
| `Checklist`    | `items: string[]`, `note?`                                                                             | A list the reader should recognize themselves in, with em-dash markers.                                                 |
| `Faq`          | `items: { question, answer }[]`                                                                        | Stack of question/answer pairs with hairline dividers.                                                                  |
| `Comparison`   | `columns: { title, items }[]`                                                                          | Side-by-side mini-lists ("what it is / what it isn't"). 2 columns on desktop, stacks on mobile, adapts to column count. |
| `PricingPanel` | `label?`, `price`, `oldPrice?`, `priceSub?`, `includes?`, `ctaHref?`, `ctaLabel?`, `ctaNote?`, `note?` | The prominent full-width dark offer: badge, big price, crossed-out old price, ✓ list, inverted button.                  |
| `About`        | `image?`, `alt?`, children                                                                             | Portrait floats left; free-form `<p>` paragraphs wrap around it and continue underneath (spacing handled for you).      |
| `CallToAction` | `title`, `text?`, `ctaHref?`, `ctaLabel?`, `ctaNote?`                                                  | Closing band with top border: heading, paragraph, dark button, small print. Use once, at the end.                       |

Slots that accept inline JSX (`lede`, and any children) are typed as
`RichText` — a plain string or an inline fragment like
`<><strong>...</strong> and more</>`.

## Composing a page

A page is just `<main>` + `<Meta>` + components in the order you want:

```tsx
<main>
  <Meta title="..." description="..." canonical="..." image="..." />

  <Hero kicker="..." title="..." lede={...} ctaHref={...} ctaLabel="..." ctaNote="..." />

  <Statement>...</Statement>

  <Section title="...">
    <FeatureList items={[...]} />
  </Section>

  <Section title="...">
    <Testimonial quote="..." cite="..." note="..." />
  </Section>

  <Section title="...">
    <Checklist items={[...]} note="..." />
  </Section>

  <Section title="...">
    <Comparison columns={[{ title: "...", items: [...] }, ...]} />
  </Section>

  <Section title="Pricing">
    <PricingPanel
      label="Early bird"
      price="€99"
      oldPrice="€149"
      priceSub="per seat"
      includes={[...]}
      ctaHref={...}
      ctaLabel="Book now"
      ctaNote="..."
      note="Small print under the panel"
    />
  </Section>

  <Section title="About">
    <About image="/valeria.png" alt="...">
      <p>Plain paragraphs — no classes needed.</p>
    </About>
  </Section>

  <CallToAction title="..." text="..." ctaHref={...} ctaLabel="..." ctaNote="..." />
</main>
```

## Creating a new page

1. Create `src/features/<name>/` with:
   - `index.tsx` — a Hono sub-app:
     ```tsx
     import { Hono } from "hono";
     import MyPage from "./MyPage";

     const app = new Hono();
     app.get("/", (c) => c.render(<MyPage />));
     export default app;
     ```
   - `MyPage.tsx` — `<main>` + `<Meta>` + components in any order
   - a `config.ts` holding the page's identity as a single source of truth —
     brand, name, prices, the public `path` — so renaming the page or product
     is a one-line change instead of a six-file hunt:
     ```tsx
     import { SITE_URL } from "core/meta";

     export const PAGE = {
       brand: "...",
       name: "...",
       path: "/my-page",
       // prices, email, ogQuote, ...
     };

     export const PAGE_TITLE = `${PAGE.brand}: ${PAGE.name}`;
     export const CANONICAL = `${SITE_URL}${PAGE.path}`;
     export const OG_IMAGE = `${SITE_URL}/og${PAGE.path}.png`;
     ```
     Derive the canonical URL, OG image path and mailto subject from it; never
     hardcode the path or name anywhere else.
2. Mount it in `src/index.ts` **before** `app.route("/", blog)` — the article
   catch-all `/:slug{[-a-z0-9]+}` would otherwise shadow any custom path.
3. Add a build block to `scripts/ssg.ts`: request `PAGE.path`, write
   `./build${PAGE.path}/index.html`, and optionally generate an OG image
   (`generateOgImage({ title: PAGE_TITLE, quote: PAGE.ogQuote })`) to
   `./build/og${PAGE.path}.png` — matching `OG_IMAGE` above. Add a `<url>`
   entry to `src/features/sitemap/sitemap.ts`.

## Notes

- **Prices are single-currency strings.** For a future locale-based currency
  script: `PricingPanel` marks the current price with `data-price="current"`
  and the crossed-out price with `data-price="old"` — stable selectors, since
  hono/css class names are content-hashed and shift on every style edit.
- **Visual language:** monochrome, system font stack, 48rem content column
  (from the global `Layout`). The dark `PricingPanel` and inverted buttons
  are the only inversions.
