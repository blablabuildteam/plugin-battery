import { MODELS, getModelsByBrand } from "./data/models";
import { BRANDS, getBrand } from "./data/brands";

/**
 * URL builders — single source of truth for every page template.
 *
 * New structure (from sheet):
 *   /[brand]                    → brand hub
 *   /[brand]/ervaringen         → brand experience
 *   /[brand]/[model]            → product page
 *   /[brand]/[model]/review     → product review
 *   /[brand-a]-vs-[brand-b]     → brand comparison (root level, detected in [brand] route)
 *   /merken                     → brands overview
 *   /beste-plug-in-batterij     → ranking page
 *   /plug-in-batterij-vergelijken → comparison hub
 *   /blog / /blog/[slug]        → editorial content
 */
export const urls = {
  home: () => "/",
  allProducts: () => "/plug-in-batterij",
  merken: () => "/merken",
  bestList: () => "/beste-plug-in-batterij",
  compareHub: () => "/plug-in-batterij-vergelijken",
  guide: () => "/gids",
  blog: () => "/blog",

  // Brand pages — root level
  brand: (brandSlug: string) => `/${brandSlug}`,
  brandExperience: (brandSlug: string) => `/${brandSlug}/ervaringen`,
  brandInstall: (brandSlug: string) => `/${brandSlug}/installeren`,
  brandDiscount: (brandSlug: string) => `/${brandSlug}/kortingscode`,

  // Product pages — nested under brand
  product: (brandSlug: string, modelSlug: string) => `/${brandSlug}/${modelSlug}`,
  review: (brandSlug: string, modelSlug: string) => `/${brandSlug}/${modelSlug}/review`,
  modelDiscount: (brandSlug: string, modelSlug: string) =>
    `/${brandSlug}/${modelSlug}/kortingscode`,

  // Brand-vs-Brand comparison (root level slug)
  vs: (brandSlugA: string, brandSlugB: string) => `/${brandSlugA}-vs-${brandSlugB}`,
};

export type LinkItem = {
  href: string;
  label: string;
  kicker?: string;
  intent: string;
};

/** Related links for a Product page. */
export function relatedForProduct(brandSlug: string, modelSlug: string): {
  reviews: LinkItem[];
  comparisons: LinkItem[];
  brand: LinkItem[];
  discounts: LinkItem[];
} {
  const m = MODELS.find((x) => x.brandSlug === brandSlug && x.slug === modelSlug);
  if (!m) return { reviews: [], comparisons: [], brand: [], discounts: [] };
  const brand = getBrand(m.brandSlug)!;
  const others = MODELS.filter(
    (x) => x.slug !== m.slug && x.status !== "coming-soon",
  ).slice(0, 3);

  return {
    reviews: [
      {
        href: urls.review(m.brandSlug, m.slug),
        label: `${m.name} review`,
        kicker: "Redactie-test",
        intent: "Onze langdurige test van dit specifieke model.",
      },
    ],
    comparisons: others.map((o) => ({
      href: urls.vs(m.brandSlug, o.brandSlug),
      label: `${brand.name} vs ${getBrand(o.brandSlug)?.name ?? o.brandSlug}`,
      kicker: "Head-to-head",
      intent: "Welke is beter voor jouw situatie?",
    })),
    brand: [
      {
        href: urls.brandExperience(brand.slug),
        label: `${brand.name} ervaringen`,
        intent: "Echte gebruikerservaringen over dit merk.",
      },
      {
        href: urls.brandInstall(brand.slug),
        label: `${brand.name} installeren`,
        intent: "Stap-voor-stap installatiegids van dit merk.",
      },
    ],
    discounts: [
      {
        href: urls.modelDiscount(m.brandSlug, m.slug),
        label: `${m.name} kortingscode`,
        kicker: "Actueel",
        intent: "Laatste aanbiedingen specifiek voor dit model.",
      },
      {
        href: urls.brandDiscount(brand.slug),
        label: `${brand.name} kortingscode`,
        kicker: "Kortingscode",
        intent: "Werkende kortingscodes voor dit merk.",
      },
    ],
  };
}

/** Related links for a Review page. */
export function relatedForReview(brandSlug: string, modelSlug: string): {
  alternatives: LinkItem[];
  comparisons: LinkItem[];
  lists: LinkItem[];
} {
  const m = MODELS.find((x) => x.brandSlug === brandSlug && x.slug === modelSlug);
  if (!m) return { alternatives: [], comparisons: [], lists: [] };
  const alternatives = MODELS.filter(
    (x) => x.slug !== m.slug && x.status !== "coming-soon",
  ).slice(0, 3);

  return {
    alternatives: alternatives.map((a) => ({
      href: urls.product(a.brandSlug, a.slug),
      label: a.name,
      kicker: "Alternatief",
      intent: a.verdict.oneLiner,
    })),
    comparisons: alternatives.map((a) => ({
      href: urls.vs(m.brandSlug, a.brandSlug),
      label: `${getBrand(m.brandSlug)?.name} vs ${getBrand(a.brandSlug)?.name}`,
      kicker: "Vergelijk direct",
      intent: "Specs, prijs en verdict naast elkaar.",
    })),
    lists: [
      {
        href: urls.bestList(),
        label: "Beste plug-in batterij 2026",
        kicker: "Ranglijst",
        intent: "Waar staat dit model op onze officiële ranglijst?",
      },
    ],
  };
}

/** Related links for a Brand page. */
export function relatedForBrand(brandSlug: string): {
  models: LinkItem[];
  install: LinkItem[];
  discount: LinkItem[];
  reviews: LinkItem[];
} {
  const b = getBrand(brandSlug);
  if (!b) return { models: [], install: [], discount: [], reviews: [] };
  const models = getModelsByBrand(brandSlug).filter(
    (m) => m.status !== "coming-soon",
  );

  return {
    models: models.map((m) => ({
      href: urls.product(b.slug, m.slug),
      label: m.name,
      kicker: m.specs.capacityKwh > 0 ? `${m.specs.capacityKwh} kWh` : "specs binnenkort",
      intent: m.verdict.oneLiner,
    })),
    install: [
      {
        href: urls.brandInstall(b.slug),
        label: `${b.name} installeren`,
        intent: "Stap-voor-stap installatiehandleiding voor dit merk.",
      },
    ],
    discount: [
      {
        href: urls.brandDiscount(b.slug),
        label: `${b.name} kortingscode`,
        kicker: "Actueel",
        intent: "Werkende kortingscodes en acties.",
      },
    ],
    reviews: models.map((m) => ({
      href: urls.review(b.slug, m.slug),
      label: `${m.name} review`,
      intent: "Onze redactietest van dit model.",
    })),
  };
}

/** Related links for a Comparison page. */
export function relatedForComparison(
  brandSlugA: string,
  brandSlugB: string,
): { brands: LinkItem[]; models: LinkItem[]; lists: LinkItem[] } {
  const brandA = getBrand(brandSlugA);
  const brandB = getBrand(brandSlugB);
  if (!brandA || !brandB) return { brands: [], models: [], lists: [] };
  const modelsA = getModelsByBrand(brandSlugA).filter((m) => m.status !== "coming-soon").slice(0, 2);
  const modelsB = getModelsByBrand(brandSlugB).filter((m) => m.status !== "coming-soon").slice(0, 2);

  return {
    brands: [
      {
        href: urls.brand(brandA.slug),
        label: `${brandA.name} — alle modellen`,
        intent: "Volledig overzicht van dit merk.",
      },
      {
        href: urls.brand(brandB.slug),
        label: `${brandB.name} — alle modellen`,
        intent: "Volledig overzicht van dit merk.",
      },
    ],
    models: [
      ...modelsA.map((m) => ({
        href: urls.product(brandA.slug, m.slug),
        label: `${m.name} productpagina`,
        intent: "Alle specs, prijs en verdict.",
      })),
      ...modelsB.map((m) => ({
        href: urls.product(brandB.slug, m.slug),
        label: `${m.name} productpagina`,
        intent: "Alle specs, prijs en verdict.",
      })),
    ],
    lists: [
      {
        href: urls.bestList(),
        label: "Beste plug-in batterij 2026",
        intent: "Bekijk de volledige ranglijst.",
      },
      {
        href: urls.compareHub(),
        label: "Vergelijk andere merken",
        intent: "Interactieve vergelijker met alle merken.",
      },
    ],
  };
}

/** All brand slugs — used by sitemap and static generation. */
export function allBrandSlugs() {
  return BRANDS.map((b) => b.slug);
}

/** All brand+model pairs — used by sitemap and static generation. */
export function allModelPairs() {
  return MODELS.map((m) => ({ brand: m.brandSlug, model: m.slug }));
}
