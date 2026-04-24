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
  logo?: string; // /img/brands/<slug>.svg — auto-used by BrandLogo
  accentColor?: string; // hex
  homepageUrl?: string;
};

export type BatteryModel = {
  slug: string; // model-only slug, e.g. "solarbank-3-e2700-pro" (no brand prefix)
  brandSlug: string;
  name: string; // short display name
  fullName: string;
  tagline: string;
  introYear: number;
  priceEur: number;
  msrpEur?: number;
  affiliateUrl: string;
  // "coming-soon" = real entry but specs incomplete; renders minimal page
  status?: "live" | "coming-soon";
  hero: {
    eyebrow: string;
    heading: string;
    blurb: string;
  };
  specs: {
    // Capacity
    capacityKwh: number; // base/starter capacity (min capacity from sheet)
    maxCapacityKwh?: number; // max expandable capacity
    usableKwh?: number;
    // Power (W)
    inputMaxW?: number; // laadvermogen
    maxOutputW: number; // ontlaadvermogen
    offGridW?: number; // off-grid output power (often = maxOutputW)
    // Solar
    numMppt?: number; // number of MPPT inputs (undefined if nvt)
    maxSolarWp?: number; // max connected solar WP (undefined if nvt)
    // Build
    inverterIntegrated?: boolean;
    expandable?: boolean;
    cycleLife?: number;
    warrantyCycles?: number;
    efficiencyPct?: number;
    chemistry?: "LiFePO4" | "NMC";
    weightKg?: number;
    dimensionsCm?: string;
    ipRating: string;
    noiseDb?: number;
    indoorOutdoor?: "binnen" | "buiten" | "beide";
    connections?: string[];
    // Warranty
    warrantyYears: number;
    // Features from sheet
    outdoorRated: boolean; // "Kan buiten geplaatst worden?"
    hasFireSuppression: boolean; // "Interne brandblusser"
    offGridPorts?: number; // "Aantal off-grid poorten"
    dynamicTariffs: boolean; // "Geschikt voor dynamische tarieven?"
    communicationMethods: string[]; // P1 dongle / Shelly CT / etc.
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
  ratings: {
    performance: number;
    installation: number;
    app: number;
    value: number;
    support: number;
    durability: number;
  };
  images: { src: string; alt: string }[];
  datasheetUrl?: string;
  manualUrl?: string;
  productPageUrl?: string;
};

export type Review = {
  modelSlug: string;
  brandSlug: string;
  publishedAt: string;
  updatedAt: string;
  author: string;
  testedDays: number;
  summary: string;
  sections: { heading: string; body: string }[];
  verdict: string;
};

export type FAQ = { q: string; a: string };

export type Comparison = {
  aSlug: string; // brand slug
  bSlug: string; // brand slug
  winnerOverall: string;
  axes: {
    label: string;
    aNote: string;
    bNote: string;
    winner: "a" | "b" | "tie";
  }[];
  summary: string;
};
