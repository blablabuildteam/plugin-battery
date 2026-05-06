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
 * Phased indexing allow-list.
 * Add a brand slug here to make all its pages indexable + visible in sitemap.
 * Empty array = everything stays noindex (pre-launch / staging).
 *
 * Suggested rollout:
 *   Fase 1 (+0 d):  ["anker-solix", "marstek"]
 *   Fase 2 (+5 d):  add "ecoflow", "zendure"
 *   Fase 3 (+10 d): add "aeg", "zinvolt"
 *   Fase 4 (+15 d): add "lunergy"
 */
export const INDEXED_BRANDS: string[] = ["anker-solix", "marstek"];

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
