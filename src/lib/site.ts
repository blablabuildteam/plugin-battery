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

/**
 * Canonical Organization entity. A single, richly-described publisher entity
 * (with logo + topical expertise) strengthens the brand entity in Google's
 * Knowledge Graph and is reused across every Article/Product schema.
 */
export const ORGANIZATION_LD = {
  "@type": "Organization",
  "@id": `${SITE.url}/#organization`,
  name: SITE.name,
  alternateName: "Voltguide.nl",
  url: SITE.url,
  logo: {
    "@type": "ImageObject",
    url: `${SITE.url}/icon-512.png`,
    width: 512,
    height: 512,
  },
  image: `${SITE.url}/opengraph-image`,
  description: SITE.tagline,
  slogan: SITE.tagline,
  email: SITE.email,
  foundingDate: "2026",
  knowsAbout: [
    "plug-in thuisbatterijen",
    "balkonbatterijen",
    "thuisaccu's",
    "energieopslag",
    "dynamische stroomtarieven",
    "zonnepanelen",
    "saldering",
  ],
  areaServed: { "@type": "Country", name: "Nederland" },
  sameAs: [SITE.social.x, SITE.social.youtube],
};

/**
 * Lightweight publisher/author reference for Article & Product schema.
 * Includes the logo, which Google requires for Article rich results.
 */
export const PUBLISHER_LD = {
  "@type": "Organization",
  "@id": `${SITE.url}/#organization`,
  name: SITE.name,
  url: SITE.url,
  logo: {
    "@type": "ImageObject",
    url: `${SITE.url}/icon-512.png`,
    width: 512,
    height: 512,
  },
};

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
