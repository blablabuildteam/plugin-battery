export const SITE = {
  name: "Voltguide",
  tagline: "De eerlijke keuzegids voor plug-in thuisbatterijen",
  url: "https://voltguide.nl",
  locale: "nl_NL",
  currency: "EUR",
  author: "Voltguide Redactie",
  email: "redactie@voltguide.nl",
  social: {
    x: "https://x.com/voltguide",
    youtube: "https://youtube.com/@voltguide",
  },
};

/**
 * Phased indexing schedule — fully automatic.
 * Set a launch date per brand; any brand whose date has passed is
 * automatically indexed + added to the sitemap on the next deploy.
 * To add a future brand: set a future date and it goes live by itself.
 * To block a brand: set a far-future date (e.g. "2099-01-01").
 */
const BRAND_LAUNCH_SCHEDULE: Record<string, string> = {
  // Fase 1 — actief
  "anker-solix": "2026-05-06",
  marstek:       "2026-05-06",
  // Fase 2 — 16 juni 2026
  ecoflow:       "2026-06-16",
  zendure:       "2026-06-16",
  // Fase 3 — 23 juni 2026
  aeg:           "2026-06-23",
  zinvolt:       "2026-06-23",
  // Fase 4 — 30 juni 2026
  lunergy:       "2026-06-30",
};

export const INDEXED_BRANDS: string[] = Object.entries(BRAND_LAUNCH_SCHEDULE)
  .filter(([, date]) => new Date(date) <= new Date())
  .map(([slug]) => slug);

export const NAV_PRIMARY = [
  { label: "Beste batterijen", href: "/beste-plug-in-batterij" },
  { label: "Vergelijk", href: "/plug-in-batterij-vergelijken" },
  { label: "Alle modellen", href: "/plug-in-batterij" },
  { label: "Merken", href: "/merken" },
  { label: "Gids", href: "/gids" },
];

/**
 * Page category taxonomy — used by the internal linking engine
 * to build contextual related-link modules on every template.
 */
export const PAGE_TYPES = {
  product: "product",
  review: "review",
  brandExperience: "brand_experience",
  brandDiscount: "brand_discount",
  modelDiscount: "model_discount",
  brandInstall: "brand_install",
  bestList: "best_list",
  modelVsModel: "model_vs_model",
  compareHub: "compare_hub",
} as const;
export type PageType = (typeof PAGE_TYPES)[keyof typeof PAGE_TYPES];
