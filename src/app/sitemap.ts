import type { MetadataRoute } from "next";
import { MODELS } from "@/lib/data/models";
import { BRANDS } from "@/lib/data/brands";
import { SITE, INDEXED_BRANDS } from "@/lib/site";
import { urls } from "@/lib/links";

/** Approximate publish date per model: first of June of the model's intro year */
function modelDate(introYear: number): Date {
  return new Date(`${introYear}-06-01`);
}

/** Fixed date for pages whose content doesn't change often */
const LAUNCH_DATE = new Date("2026-05-06");

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE.url;

  // Pre-launch: nothing indexed yet → return empty sitemap
  if (INDEXED_BRANDS.length === 0) {
    return [];
  }

  const entries: MetadataRoute.Sitemap = [];

  // ── Static / hub pages ──────────────────────────────────────────────────────
  const staticRoutes: Array<{ url: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }> = [
    { url: "/", priority: 1.0, changeFrequency: "weekly" },
    { url: urls.allProducts(), priority: 0.9, changeFrequency: "weekly" },
    { url: urls.bestList(), priority: 0.95, changeFrequency: "weekly" },
    { url: "/beste-plug-in-batterij-balkon", priority: 0.85, changeFrequency: "monthly" },
    { url: "/beste-plug-in-batterij-huurders", priority: 0.85, changeFrequency: "monthly" },
    { url: "/beste-plug-in-batterij-dynamische-tarieven", priority: 0.85, changeFrequency: "monthly" },
    { url: urls.compareHub(), priority: 0.8, changeFrequency: "monthly" },
    { url: urls.merken(), priority: 0.8, changeFrequency: "monthly" },
    { url: urls.guide(), priority: 0.75, changeFrequency: "monthly" },
    { url: urls.blog(), priority: 0.7, changeFrequency: "weekly" },
    { url: "/nieuwsbrief", priority: 0.5, changeFrequency: "monthly" },
    { url: "/over", priority: 0.5, changeFrequency: "yearly" },
    { url: "/redactiecode", priority: 0.4, changeFrequency: "yearly" },
    { url: "/affiliate-beleid", priority: 0.4, changeFrequency: "yearly" },
    { url: "/privacy", priority: 0.4, changeFrequency: "yearly" },
  ];

  for (const r of staticRoutes) {
    entries.push({
      url: `${base}${r.url}`,
      lastModified: LAUNCH_DATE,
      changeFrequency: r.changeFrequency,
      priority: r.priority,
    });
  }

  // ── Brand-specific pages ─────────────────────────────────────────────────────
  const indexedBrandsSet = new Set(INDEXED_BRANDS);
  const activeBrands = BRANDS.filter((b) => indexedBrandsSet.has(b.slug));

  for (const b of activeBrands) {
    entries.push(
      {
        url: `${base}${urls.brand(b.slug)}`,
        lastModified: LAUNCH_DATE,
        priority: 0.85,
        changeFrequency: "monthly",
      },
      {
        url: `${base}${urls.brandExperience(b.slug)}`,
        lastModified: LAUNCH_DATE,
        priority: 0.8,
        changeFrequency: "monthly",
      },
      {
        url: `${base}${urls.brandDiscount(b.slug)}`,
        lastModified: LAUNCH_DATE,
        priority: 0.7,
        changeFrequency: "weekly",
      },
      {
        url: `${base}${urls.brandInstall(b.slug)}`,
        lastModified: LAUNCH_DATE,
        priority: 0.75,
        changeFrequency: "yearly",
      },
    );
  }

  // ── Model pages ──────────────────────────────────────────────────────────────
  const activeModels = MODELS.filter((m) => indexedBrandsSet.has(m.brandSlug));

  for (const m of activeModels) {
    entries.push({
      url: `${base}${urls.product(m.brandSlug, m.slug)}`,
      lastModified: modelDate(m.introYear),
      priority: m.status === "coming-soon" ? 0.5 : 0.9,
      changeFrequency: "monthly",
    });

    if (m.status !== "coming-soon") {
      entries.push({
        url: `${base}${urls.modelDiscount(m.brandSlug, m.slug)}`,
        lastModified: LAUNCH_DATE,
        priority: 0.65,
        changeFrequency: "weekly",
      });
    }
  }

  // ── Brand-vs-Brand comparison pages (only both brands indexed) ───────────────
  for (let i = 0; i < activeBrands.length; i++) {
    for (let j = i + 1; j < activeBrands.length; j++) {
      entries.push({
        url: `${base}${urls.vs(activeBrands[i].slug, activeBrands[j].slug)}`,
        lastModified: LAUNCH_DATE,
        priority: 0.7,
        changeFrequency: "monthly",
      });
    }
  }

  return entries;
}
