# Image assets

Drop real assets here — the UI uses them automatically. If a file is missing,
components render a branded placeholder (brand monogram on `BrandLogo`, a
styled SVG card on `ModelImage`) so nothing ever looks broken during
development.

## Brand logos

`/public/img/brands/<brand-slug>.svg` (or `.png`)

Expected for:

- `anker-solix.svg`
- `ecoflow.svg`
- `zendure.svg`
- `jackery.svg`
- `bluetti.svg`

**Recommendations**

- SVG preferred (crisp at any size, tiny). PNG fallback allowed.
- Square bounding box, centered mark, transparent background.
- Targeted display size: 24 – 96 px.
- Keep filenames lowercase and identical to the brand `slug` in
  `src/lib/data/brands.ts`.

If you need to change the slug-to-file mapping, override via `brand.logo`
in `src/lib/data/brands.ts`.

## Model images

`/public/img/models/<model-slug>.jpg` (or `.webp` / `.png`)

Expected for:

- `anker-solix-solarbank-2-e1600.jpg`
- `ecoflow-delta-pro-3.jpg`
- `zendure-solarflow-hyper-2000.jpg`
- `bluetti-ac500-b300s.jpg`
- `jackery-home-plus-2000.jpg`

**Recommendations**

- 4:3 aspect ratio, 1600 × 1200 px minimum.
- Neutral / off-white background (our placeholder uses `var(--paper-2)`).
- Compress to < 250 kB per image with `sharp`, Squoosh, or similar.
- Multiple angles? Add as additional entries to `images[]` in
  `src/lib/data/models.ts` — the first entry is treated as primary.

## Datasheets & manuals

`/public/docs/<model-slug>-datasheet.pdf`
`/public/docs/<model-slug>-manual.pdf`

Linked from product pages via `model.datasheetUrl` and `model.manualUrl`.
