import type { MetadataRoute } from "next";
import { MODELS } from "@/lib/data/models";
import { BRANDS } from "@/lib/data/brands";
import { SITE } from "@/lib/site";
import { urls } from "@/lib/links";
import { getLaunchedBrands } from "@/lib/schedule";
import { getPublishedArticles } from "@/lib/data/articles";
import { USE_CASE_LIST } from "@/lib/data/usecases";

// Force dynamic so the sitemap recalculates on every request —
// brands appear automatically once their launch date passes, no redeploy needed.
export const dynamic = "force-dynamic";

/** Approximate publish date per model: first of June of the model's intro year */
function modelDate(introYear: number): Date {
  return new Date(`${introYear}-06-01`);
}

const LAUNCH_DATE = new Date("2026-05-06");
// Date the editorial pages (rankings, use-cases, glossary, about) were last
// substantially revised. Signals freshness to crawlers.
const CONTENT_UPDATED = new Date("2026-06-29");

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE.url;

  const indexedBrandsSet = new Set(getLaunchedBrands());

  if (indexedBrandsSet.size === 0) return [];

  const entries: MetadataRoute.Sitemap = [];

  // ── Static / hub pages ──────────────────────────────────────────────────────
  const staticRoutes: Array<{
    url: string;
    priority: number;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    lastMod?: Date;
  }> = [
    { url: "/", priority: 1.0, changeFrequency: "weekly", lastMod: CONTENT_UPDATED },
    { url: urls.allProducts(), priority: 0.9, changeFrequency: "weekly" },
    { url: urls.bestList(), priority: 0.95, changeFrequency: "weekly", lastMod: CONTENT_UPDATED },
    ...USE_CASE_LIST.map((uc) => ({
      url: `/${uc.slug}`,
      priority: 0.85,
      changeFrequency: "monthly" as const,
      lastMod: CONTENT_UPDATED,
    })),
    { url: urls.compareHub(), priority: 0.8, changeFrequency: "monthly" },
    { url: urls.merken(), priority: 0.8, changeFrequency: "monthly" },
    { url: urls.guide(), priority: 0.75, changeFrequency: "monthly" },
    { url: "/woordenlijst", priority: 0.7, changeFrequency: "monthly", lastMod: CONTENT_UPDATED },
    { url: urls.blog(), priority: 0.7, changeFrequency: "weekly", lastMod: CONTENT_UPDATED },
    { url: "/nieuwsbrief", priority: 0.5, changeFrequency: "monthly" },
    { url: "/over", priority: 0.6, changeFrequency: "monthly", lastMod: CONTENT_UPDATED },
    { url: "/redactiecode", priority: 0.4, changeFrequency: "yearly" },
    { url: "/affiliate-beleid", priority: 0.4, changeFrequency: "yearly" },
    { url: "/privacy", priority: 0.4, changeFrequency: "yearly" },
  ];

  for (const r of staticRoutes) {
    entries.push({
      url: `${base}${r.url}`,
      lastModified: r.lastMod ?? LAUNCH_DATE,
      changeFrequency: r.changeFrequency,
      priority: r.priority,
    });
  }

  // ── Brand-specific pages ─────────────────────────────────────────────────────
  const activeBrands = BRANDS.filter((b) => indexedBrandsSet.has(b.slug));

  for (const b of activeBrands) {
    entries.push(
      { url: `${base}${urls.brand(b.slug)}`, lastModified: LAUNCH_DATE, priority: 0.85, changeFrequency: "monthly" },
      { url: `${base}${urls.brandExperience(b.slug)}`, lastModified: LAUNCH_DATE, priority: 0.8, changeFrequency: "monthly" },
      { url: `${base}${urls.brandDiscount(b.slug)}`, lastModified: LAUNCH_DATE, priority: 0.7, changeFrequency: "weekly" },
      { url: `${base}${urls.brandInstall(b.slug)}`, lastModified: LAUNCH_DATE, priority: 0.75, changeFrequency: "yearly" },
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

  // ── VS pages — only when both brands are live ────────────────────────────────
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

  // ── Blog articles ────────────────────────────────────────────────────────────
  entries.push({
    url: `${base}/blog`,
    lastModified: LAUNCH_DATE,
    priority: 0.8,
    changeFrequency: "weekly",
  });

  for (const article of getPublishedArticles()) {
    entries.push({
      url: `${base}/blog/${article.slug}`,
      lastModified: new Date(article.lastModified ?? article.publishDate),
      priority: 0.75,
      changeFrequency: "monthly",
    });
  }

  return entries;
}
