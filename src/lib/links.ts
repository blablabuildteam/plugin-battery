import { MODELS, getModel, getModelsByBrand } from "./data/models";
import { BRANDS, getBrand } from "./data/brands";

/**
 * URL builders — single source of truth for every page template.
 * Changing a URL pattern here updates the whole site.
 */
export const urls = {
  home: () => "/",
  allProducts: () => "/plug-in-batterij",
  product: (modelSlug: string) => `/plug-in-batterij/${modelSlug}`,
  review: (modelSlug: string) => `/${modelSlug}-review`,
  brandExperience: (brandSlug: string) => `/${brandSlug}-ervaringen`,
  brandDiscount: (brandSlug: string) => `/${brandSlug}-kortingscode`,
  modelDiscount: (modelSlug: string) => `/${modelSlug}-korting`,
  brandInstall: (brandSlug: string) => `/${brandSlug}-installeren`,
  bestList: () => "/beste-plug-in-batterij",
  compareHub: () => "/plug-in-batterij-vergelijken",
  vs: (a: string, b: string) => `/${a}-vs-${b}`,
  brand: (brandSlug: string) => `/merken/${brandSlug}`,
  guide: () => "/gids",
};

export type LinkItem = {
  href: string;
  label: string;
  kicker?: string;
  intent: string; // tiny editorial caption to explain *why* this link is relevant
};

/** Related links for a Product page. */
export function relatedForProduct(modelSlug: string): {
  reviews: LinkItem[];
  comparisons: LinkItem[];
  brand: LinkItem[];
  discounts: LinkItem[];
} {
  const m = getModel(modelSlug);
  if (!m) return { reviews: [], comparisons: [], brand: [], discounts: [] };
  const brand = getBrand(m.brandSlug)!;
  const others = MODELS.filter((x) => x.slug !== m.slug).slice(0, 3);

  return {
    reviews: [
      {
        href: urls.review(m.slug),
        label: `${m.name} review`,
        kicker: "Redactie-test",
        intent: "Onze langdurige test van dit specifieke model.",
      },
    ],
    comparisons: others.map((o) => ({
      href: urls.vs(m.slug, o.slug),
      label: `${m.name} vs ${o.name}`,
      kicker: "Head-to-head",
      intent: `Welke is beter voor jouw situatie?`,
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
        href: urls.modelDiscount(m.slug),
        label: `${m.name} korting`,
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
export function relatedForReview(modelSlug: string): {
  alternatives: LinkItem[];
  comparisons: LinkItem[];
  lists: LinkItem[];
} {
  const m = getModel(modelSlug);
  if (!m) return { alternatives: [], comparisons: [], lists: [] };
  const alternatives = MODELS.filter((x) => x.slug !== m.slug).slice(0, 3);

  return {
    alternatives: alternatives.map((a) => ({
      href: urls.product(a.slug),
      label: a.name,
      kicker: "Alternatief",
      intent: a.verdict.oneLiner,
    })),
    comparisons: alternatives.map((a) => ({
      href: urls.vs(m.slug, a.slug),
      label: `${m.name} vs ${a.name}`,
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

/** Related links for a Brand page (experience / install / discount). */
export function relatedForBrand(brandSlug: string): {
  models: LinkItem[];
  install: LinkItem[];
  discount: LinkItem[];
  reviews: LinkItem[];
} {
  const b = getBrand(brandSlug);
  if (!b) return { models: [], install: [], discount: [], reviews: [] };
  const models = getModelsByBrand(brandSlug);

  return {
    models: models.map((m) => ({
      href: urls.product(m.slug),
      label: m.name,
      kicker: `${m.specs.capacityKwh} kWh`,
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
      href: urls.review(m.slug),
      label: `${m.name} review`,
      intent: "Onze redactietest van dit model.",
    })),
  };
}

/** Related links for a Comparison page. */
export function relatedForComparison(
  aSlug: string,
  bSlug: string,
): { products: LinkItem[]; reviews: LinkItem[]; lists: LinkItem[] } {
  const a = getModel(aSlug);
  const b = getModel(bSlug);
  if (!a || !b) return { products: [], reviews: [], lists: [] };

  return {
    products: [
      {
        href: urls.product(a.slug),
        label: `${a.name} productpagina`,
        intent: "Alle specs, prijs en verdict.",
      },
      {
        href: urls.product(b.slug),
        label: `${b.name} productpagina`,
        intent: "Alle specs, prijs en verdict.",
      },
    ],
    reviews: [
      {
        href: urls.review(a.slug),
        label: `${a.name} review`,
        intent: "Langdurige test door onze redactie.",
      },
      {
        href: urls.review(b.slug),
        label: `${b.name} review`,
        intent: "Langdurige test door onze redactie.",
      },
    ],
    lists: [
      {
        href: urls.bestList(),
        label: "Beste plug-in batterij 2026",
        intent: "Bekijk waar deze modellen staan in onze ranglijst.",
      },
      {
        href: urls.compareHub(),
        label: "Vergelijk andere modellen",
        intent: "Interactieve vergelijker met alle modellen.",
      },
    ],
  };
}

/** All brand+model combinations — used by sitemap and static generation. */
export function allModelSlugs() {
  return MODELS.map((m) => m.slug);
}
export function allBrandSlugs() {
  return BRANDS.map((b) => b.slug);
}
