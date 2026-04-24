export type Brand = {
  slug: string;
  name: string;
  country: string;
  foundedYear: number;
  tagline: string;
  description: string;
  strengths: string[];
  weaknesses: string[];
  supportRating: number; // 0–10
  appRating: number;
  warrantyYears: number;
  affiliateUrl: string;
  discountCode?: { code: string; value: string; expires?: string };
  // Visual identity — pick up real assets when you drop them in /public/img/brands/
  logo?: string; // e.g. "/img/brands/anker-solix.svg"
  accentColor?: string; // hex, used for branded placeholders
  homepageUrl?: string; // official manufacturer site
};

export type BatteryModel = {
  slug: string;
  brandSlug: string;
  name: string;
  fullName: string;
  tagline: string;
  introYear: number;
  priceEur: number;
  msrpEur?: number;
  affiliateUrl: string;
  hero: {
    eyebrow: string;
    heading: string;
    blurb: string;
  };
  specs: {
    capacityKwh: number;
    usableKwh: number;
    maxOutputW: number;
    inverterIntegrated: boolean;
    expandable: boolean;
    maxExpansionKwh?: number;
    cycleLife: number;
    efficiencyPct: number;
    chemistry: "LiFePO4" | "NMC";
    weightKg: number;
    dimensionsCm: string;
    ipRating: string;
    noiseDb: number;
    indoorOutdoor: "binnen" | "buiten" | "beide";
    connections: string[];
    warrantyYears: number;
  };
  verdict: {
    score: number; // 0–10
    oneLiner: string;
    bestFor: string[];
    notFor: string[];
  };
  pros: string[];
  cons: string[];
  idealFor: { label: string; description: string }[];
  // Editorial ratings 0-10 per dimension
  ratings: {
    performance: number;
    installation: number;
    app: number;
    value: number;
    support: number;
    durability: number;
  };
  images: { src: string; alt: string }[];
  // Optional external documents — when undefined, UI falls back to brand-level links
  datasheetUrl?: string;
  manualUrl?: string;
  productPageUrl?: string;
};

export type Review = {
  modelSlug: string;
  publishedAt: string; // ISO
  updatedAt: string;
  author: string;
  testedDays: number;
  summary: string;
  sections: { heading: string; body: string }[];
  verdict: string;
};

export type FAQ = { q: string; a: string };

export type Comparison = {
  aSlug: string;
  bSlug: string;
  winnerOverall: string;
  axes: {
    label: string;
    aNote: string;
    bNote: string;
    winner: "a" | "b" | "tie";
  }[];
  summary: string;
};
