/**
 * Single source of truth for phased brand indexing.
 *
 * To add a brand: set a launch date.
 * To delay a brand: set a future date.
 * To block a brand permanently: set "2099-01-01".
 *
 * Used by:
 *   - middleware.ts  (edge, per-request  → X-Robots-Tag header)
 *   - sitemap.ts     (dynamic,  per-request → URL list)
 *   - robots.ts      (dynamic,  per-request → Allow/Disallow)
 *   - site.ts        (build-time fallback for generateMetadata)
 */
export const BRAND_LAUNCH_SCHEDULE: Record<string, string> = {
  // Fase 1 — 6 mei 2026
  "anker-solix": "2026-05-06",
  marstek:        "2026-05-06",
  // Fase 2 — 16 juni 2026
  ecoflow:        "2026-06-16",
  zendure:        "2026-06-16",
  // Fase 3 — 23 juni 2026
  aeg:            "2026-06-23",
  zinvolt:        "2026-06-23",
  // Fase 4 — 30 juni 2026
  lunergy:        "2026-06-30",
};

/** Returns all brand slugs whose launch date has passed. */
export function getLaunchedBrands(now = new Date()): string[] {
  return Object.entries(BRAND_LAUNCH_SCHEDULE)
    .filter(([, date]) => new Date(date) <= now)
    .map(([slug]) => slug);
}

/** Returns true if the brand's launch date has passed. */
export function isBrandLaunched(slug: string, now = new Date()): boolean {
  const date = BRAND_LAUNCH_SCHEDULE[slug];
  if (!date) return true; // unknown brand = allow through
  return new Date(date) <= now;
}
