import { BRANDS } from "./data/brands";
import { MODELS } from "./data/models";

/**
 * Parses a single root-level slug into a page type + identifier.
 * Handles patterns:
 *   - {model}-review
 *   - {brand}-ervaringen
 *   - {brand}-kortingscode
 *   - {model}-korting           (model overrides brand)
 *   - {brand}-installeren
 *   - {a}-vs-{b}
 */
export type ParsedSlug =
  | { kind: "review"; modelSlug: string }
  | { kind: "brand-experience"; brandSlug: string }
  | { kind: "brand-discount"; brandSlug: string }
  | { kind: "model-discount"; modelSlug: string }
  | { kind: "brand-install"; brandSlug: string }
  | { kind: "vs"; a: string; b: string }
  | null;

const SUFFIX_MAP: Array<{
  suffix: string;
  kind:
    | "review"
    | "brand-experience"
    | "brand-discount"
    | "model-discount"
    | "brand-install";
  matches: "model" | "brand";
}> = [
  { suffix: "-review", kind: "review", matches: "model" },
  { suffix: "-ervaringen", kind: "brand-experience", matches: "brand" },
  { suffix: "-kortingscode", kind: "brand-discount", matches: "brand" },
  { suffix: "-korting", kind: "model-discount", matches: "model" },
  { suffix: "-installeren", kind: "brand-install", matches: "brand" },
];

export function parseSlug(slug: string): ParsedSlug {
  if (!slug) return null;

  // Comparison: model-a-vs-model-b
  if (slug.includes("-vs-")) {
    const [a, b] = slug.split("-vs-");
    if (a && b) return { kind: "vs", a, b };
  }

  for (const { suffix, kind, matches } of SUFFIX_MAP) {
    if (slug.endsWith(suffix)) {
      const id = slug.slice(0, -suffix.length);
      if (matches === "model") {
        const m = MODELS.find((x) => x.slug === id);
        if (!m) continue;
        if (kind === "review") return { kind, modelSlug: id };
        if (kind === "model-discount") return { kind, modelSlug: id };
      } else {
        const b = BRANDS.find((x) => x.slug === id);
        if (!b) continue;
        if (kind === "brand-experience") return { kind, brandSlug: id };
        if (kind === "brand-discount") return { kind, brandSlug: id };
        if (kind === "brand-install") return { kind, brandSlug: id };
      }
    }
  }

  return null;
}

export function formatEur(n: number) {
  return new Intl.NumberFormat("nl-NL", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(n);
}

export function pricePerKwh(priceEur: number, kwh: number) {
  if (!kwh) return 0;
  return Math.round(priceEur / kwh);
}
