# Voltwise — high-end decision platform for plug-in home batteries

An SEO-first product discovery platform built as a **decision tool, not a webshop**. Traffic arrives from Google on high-intent Dutch queries (e.g. *"beste plug-in batterij"*, *"Anker Solix review"*, *"EcoFlow ervaringen"*); the platform matches intent, guides the decision, and converts via affiliate clicks + email lead capture.

- **Stack**: Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Fraunces + Inter Tight + JetBrains Mono
- **Rendering**: 100% static (SSG) for every SEO landing page
- **Locale**: nl-NL

---

## The 8 SEO page categories

Every URL pattern the brief requires is live and statically pre-rendered.

| # | Pattern | Route | Template |
|---|---|---|---|
| 1 | `/plug-in-batterij/[model]` | `src/app/plug-in-batterij/[model]/page.tsx` | ProductHero + Verdict + Specs + Related |
| 2 | `/[model]-review` | `src/app/[slug]/page.tsx` → `ReviewTemplate` | Magazine long-form with TL;DR + verdict |
| 3 | `/[brand]-ervaringen` | `src/app/[slug]/page.tsx` → `BrandExperienceTemplate` | Brand story + user quotes + model grid |
| 4 | `/[brand]-kortingscode` | `src/app/[slug]/page.tsx` → `BrandDiscountTemplate` | Coupon list + affiliate CTAs |
| 5 | `/[model]-korting` | `src/app/[slug]/page.tsx` → `ModelDiscountTemplate` | Price hero + 90-day sparkline |
| 6 | `/[brand]-installeren` | `src/app/[slug]/page.tsx` → `BrandInstallTemplate` | 5-step HowTo + JSON-LD |
| 7 | `/beste-plug-in-batterij` | `src/app/beste-plug-in-batterij/page.tsx` | Editorial ranking (ItemList LD) |
| 8 | `/plug-in-batterij-vergelijken` + `/[a]-vs-[b]` | Hub + `VsTemplate` | Full matrix + per-dimension winners |

Additional supporting pages: `/`, `/plug-in-batterij` (catalog), `/merken`, `/merken/[brand]`, `/gids`, `/404`, `/sitemap.xml`, `/robots.txt`.

### How catch-all routing works

The five suffix-based patterns (`-review`, `-ervaringen`, `-kortingscode`, `-korting`, `-installeren`) and the `vs` pattern share a single dynamic segment `src/app/[slug]/page.tsx`. The slug parser at `src/lib/slug.ts` inspects the suffix **and** verifies the identifier resolves to a real brand or model (so typos correctly 404).

Every URL is pre-rendered at build via `generateStaticParams`. Build output currently produces 66 static pages.

---

## Architecture

```
src/
  app/
    layout.tsx                        ← root layout + fonts + nav/footer
    page.tsx                          ← homepage
    globals.css                       ← design tokens, typography, motion
    sitemap.ts, robots.ts
    not-found.tsx
    beste-plug-in-batterij/           ← category 7
    plug-in-batterij/                 ← /plug-in-batterij + /plug-in-batterij/[model]  (category 1)
    plug-in-batterij-vergelijken/     ← compare hub (category 8)
    merken/                           ← /merken + /merken/[brand]
    gids/                             ← editorial guide
    [slug]/                           ← catch-all for categories 2-6 + vs (category 8)
  components/
    site/                             ← SiteHeader, SiteFooter
    ui/                               ← primitives (Button, Pill, ScoreRing, KV…)
    modules/                          ← page-level blocks (Hero, FAQBlock, ModelCard, StickyCTA, …)
  templates/                          ← one file per suffix-template (Review, Brand*, Vs)
  lib/
    site.ts                           ← site config + nav + page-type taxonomy
    types.ts                          ← Brand, BatteryModel, Review, FAQ, Comparison
    slug.ts                           ← URL parser + format helpers
    links.ts                          ← URL builders + internal-linking engine (core!)
    tracking.ts                       ← unified analytics facade
    data/                             ← brands.ts, models.ts, reviews.ts, faqs.ts
```

---

## Internal linking system (mandatory)

The internal-linking engine lives in `src/lib/links.ts`. It exposes four functions, one per page type, each returning grouped, editorially-captioned links. The `RelatedLinks` module renders any combination.

| Page type | Links to |
|---|---|
| **Product** | review · comparisons (3) · brand (experience + install) · discounts (model + brand) |
| **Review** | alternatives (3) · comparisons (3) · best-list |
| **Brand (ervaringen / install)** | all models · install · discount · individual reviews |
| **Comparison** | both product pages · both reviews · best-list · compare hub |

Every render passes through `RelatedLinks` → `RelatedGroup[]`, so the links block is consistent across templates but automatically tailored per page. Adding a new brand or model fills every dependent page automatically.

---

## Component system

All building blocks are composable server components (client only when needed for interactivity).

| Module | Where used | Purpose |
|---|---|---|
| `ProductHero` | Product page | Hero, price card, affiliate CTA, rating ring |
| `VerdictPanel` | Product, Review | Scored dimensions, pros/cons, bestFor/notFor |
| `SpecGrid` | Product, Review | Full spec table |
| `ComparisonTable` | Compare hub, `VsTemplate`, Best list | Row-by-row comparison with winner highlighting |
| `DecisionMatrix` | Home, Best list | Six "best for X" decision blocks |
| `ModelCard` | Home, Catalog, Brand pages | Ranked card with fact row |
| `FAQBlock` | every page | Accordion + FAQPage JSON-LD |
| `RelatedLinks` | every page | Grouped internal-link module |
| `StickyCTA` | Product, Review, Model-Discount | Sticky price + affiliate CTA |
| `LeadForm` | Home, Best, every template | Email + profile segmentation |
| `AffiliateLink` | Everywhere an outbound link appears | Tracked wrapper around `<a>` |

---

## Design direction

**Editorial decision platform**, deliberately un-SaaS, un-webshop.

- **Paper/ink** palette (warm off-white `#f4efe6`, deep ink `#111111`) with **electric-lime accent** and **muted teal** for trust
- **Fraunces** (variable display serif with SOFT/WONK axes) paired with **Inter Tight** body and **JetBrains Mono** for numbers
- Signature touches: italic+wonky accent on hero words, paper grain texture, marquee trust strip, asymmetric editorial grids, tabular numbers, precise monospace eyebrows
- Typography scale driven by `clamp()` for buttery responsive display type

---

## SEO structure

Every template ships with:

- `generateMetadata` (title template, canonical, OG)
- Semantic `h1` through `h4` hierarchy
- FAQ block with `FAQPage` JSON-LD
- Structured data:
  - Product → `Product` + `AggregateRating`
  - Review → `Review` + `Rating`
  - Best list → `ItemList`
  - Install guide → `HowTo`
- Canonical URL per page
- Preserved modular content blocks (reused across templates)
- `/sitemap.xml` enumerates all static, brand, model, discount, and vs URLs
- `/robots.txt` allows everything, points to sitemap

---

## Conversion strategy

### Affiliate (primary revenue)

- **Every model has an `affiliateUrl`** in the data layer; all outbound clicks flow through `AffiliateLink`, which fires `track("affiliate_click")` before navigating.
- **Placement cadence** (redundancy without fatigue):
  1. Hero price card (above the fold)
  2. Sticky top bar after 720px scroll
  3. Verdict closer block after the pros/cons panel
  4. Model-discount page has an all-time-low badge as price pressure
- Rel set to `sponsored nofollow noopener`.
- Comparison pages spotlight **our winner** with a high-contrast accent CTA, but the loser still has a button — never feel like we're hiding options.

### Leadgen (secondary + retention)

- `LeadForm` appears on home, best list, review, model, brand pages. Each instance has a unique `source` parameter and pre-segmented profile chips (Huurder, Koophuis, Appartement, Balkon, Warmtepomp, Dyn. tarief).
- Designed for nurture: after a user claims the gids PDF we can trigger a 5-email sequence tailored to the profile chip + the page source they came from.
- Every submission fires `track("lead_submit")`.

### Tracking

`src/lib/tracking.ts` is a single facade. Wire it to your ESP/analytics by adding the relevant script tag in `layout.tsx`:

- Plausible: `<script defer data-domain="voltwise.nl" src="https://plausible.io/js/script.js" />` – `track()` calls `window.plausible` automatically.
- GA4: `<Script id="gtm" .../>` – `track()` pushes to `window.dataLayer`.
- Custom: set `window.voltwise = { track }` for full-detail eventing (Segment, PostHog).

Events emitted out-of-the-box: `affiliate_click`, `lead_submit`, plus the scaffolded `compare_start`, `decision_block_click`, `discount_copy`, `review_scroll_50/90`.

---

## Running it

```bash
npm install
npm run dev         # localhost:3000
npm run build       # static production build (~66 pages)
npm start           # run the production build
```

## Content model — how to add a new model

1. Append to `src/lib/data/models.ts` with full `BatteryModel` shape
2. Optional: add a review in `src/lib/data/reviews.ts`
3. Optional: add model-specific FAQs in `src/lib/data/faqs.ts`
4. Re-run the build — product page, review page, model-discount page, every `vs-` URL pair, and the sitemap are generated automatically.

## Content model — how to add a new brand

1. Append to `src/lib/data/brands.ts` with full `Brand` shape
2. Re-run the build — brand hub, ervaringen, kortingscode, installeren pages and sitemap are generated automatically.

---

## Principles

- **Traffic comes from SEO pages** — every page is a landing page, standalone-readable, tightly metadata-tagged.
- **Conversion happens through trust, comparison, clarity** — decision blocks, head-to-head tables, "wel/niet kopen als" pairs, unambiguous editorial verdicts.
- **No webshop vibes** — no add-to-cart, no quantity selectors, no review stars that look like an e-commerce template.
- **Internal linking as a growth lever** — every template lands the user on 4-6 logically connected next-pages, with editorial captions explaining *why* that link matters.
