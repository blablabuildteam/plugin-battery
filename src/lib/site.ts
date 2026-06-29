export const SITE = {
  name: "Voltguide",
  tagline: "De eerlijke keuzegids voor plug-in thuisbatterijen",
  // Must match the primary serving domain on Vercel (www) so that canonical
  // tags and sitemap URLs return 200 directly instead of a 307 redirect.
  url: "https://www.voltguide.nl",
  locale: "nl_NL",
  currency: "EUR",
  author: "Voltguide Redactie",
  email: "redactie@voltguide.nl",
  social: {
    x: "https://x.com/voltguide",
    youtube: "https://youtube.com/@voltguide",
  },
};

import { getLaunchedBrands } from "./schedule";

/**
 * Build-time snapshot — used only where generateMetadata runs at build time.
 * Runtime indexing is handled by middleware.ts + force-dynamic sitemap/robots.
 */
export const INDEXED_BRANDS: string[] = getLaunchedBrands();

export const NAV_PRIMARY = [
  { label: "Beste batterijen", href: "/beste-plug-in-batterij" },
  { label: "Vergelijk", href: "/plug-in-batterij-vergelijken" },
  { label: "Alle modellen", href: "/plug-in-batterij" },
  { label: "Merken", href: "/merken" },
  { label: "Blog", href: "/blog" },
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
