import type { MetadataRoute } from "next";
import { MODELS } from "@/lib/data/models";
import { BRANDS } from "@/lib/data/brands";
import { SITE } from "@/lib/site";
import { urls } from "@/lib/links";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE.url;
  const now = new Date();

  const staticRoutes = [
    "/",
    urls.allProducts(),
    urls.bestList(),
    "/beste-plug-in-batterij-balkon",
    "/beste-plug-in-batterij-huurders",
    "/beste-plug-in-batterij-dynamische-tarieven",
    urls.compareHub(),
    urls.merken(),
    urls.guide(),
    urls.blog(),
    "/nieuwsbrief",
    "/over",
    "/redactiecode",
    "/affiliate-beleid",
    "/privacy",
  ];

  const entries: MetadataRoute.Sitemap = staticRoutes.map((r) => ({
    url: `${base}${r}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: r === "/" ? 1 : r === urls.bestList() ? 0.95 : 0.8,
  }));

  for (const m of MODELS) {
    entries.push(
      {
        url: `${base}${urls.product(m.brandSlug, m.slug)}`,
        lastModified: now,
        priority: m.status === "coming-soon" ? 0.6 : 0.9,
        changeFrequency: "weekly",
      },
    );
    if (m.status !== "coming-soon") {
      entries.push(
        { url: `${base}${urls.review(m.brandSlug, m.slug)}`, lastModified: now, priority: 0.85, changeFrequency: "monthly" },
        { url: `${base}${urls.modelDiscount(m.brandSlug, m.slug)}`, lastModified: now, priority: 0.7, changeFrequency: "daily" },
      );
    }
  }

  for (const b of BRANDS) {
    entries.push(
      { url: `${base}${urls.brand(b.slug)}`, lastModified: now, priority: 0.85, changeFrequency: "weekly" },
      { url: `${base}${urls.brandExperience(b.slug)}`, lastModified: now, priority: 0.8, changeFrequency: "weekly" },
      { url: `${base}${urls.brandDiscount(b.slug)}`, lastModified: now, priority: 0.7, changeFrequency: "daily" },
      { url: `${base}${urls.brandInstall(b.slug)}`, lastModified: now, priority: 0.75, changeFrequency: "monthly" },
    );
  }

  // Brand-vs-Brand comparison pages
  for (let i = 0; i < BRANDS.length; i++) {
    for (let j = i + 1; j < BRANDS.length; j++) {
      entries.push({
        url: `${base}${urls.vs(BRANDS[i].slug, BRANDS[j].slug)}`,
        lastModified: now,
        priority: 0.7,
        changeFrequency: "monthly",
      });
    }
  }

  return entries;
}
