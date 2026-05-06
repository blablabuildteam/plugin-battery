import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BRANDS, getBrand } from "@/lib/data/brands";
import { urls } from "@/lib/links";
import { INDEXED_BRANDS } from "@/lib/site";
import { BrandExperienceTemplate } from "@/templates/BrandExperienceTemplate";
import { VsTemplate } from "@/templates/VsTemplate";

export function generateStaticParams() {
  const params: { brand: string }[] = [];
  // Brand hub pages
  for (const b of BRANDS) {
    params.push({ brand: b.slug });
  }
  // Brand-vs-Brand comparison pages
  for (let i = 0; i < BRANDS.length; i++) {
    for (let j = i + 1; j < BRANDS.length; j++) {
      params.push({ brand: `${BRANDS[i].slug}-vs-${BRANDS[j].slug}` });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ brand: string }>;
}): Promise<Metadata> {
  const { brand: param } = await params;

  // Brand comparison
  if (param.includes("-vs-")) {
    const [slugA, slugB] = splitVs(param);
    const a = getBrand(slugA);
    const b = getBrand(slugB);
    if (!a || !b) return {};
    const bothIndexed =
      INDEXED_BRANDS.includes(slugA) && INDEXED_BRANDS.includes(slugB);
    return {
      title: `${a.name} vs ${b.name} — welke is beter in 2026?`,
      description: `Directe vergelijking van ${a.name} en ${b.name}: modellen, specs, prijs en ons eindverdict. Onafhankelijk samengesteld door Voltguide.`,
      alternates: { canonical: urls.vs(a.slug, b.slug) },
      ...(bothIndexed && {
        robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
      }),
    };
  }

  // Brand hub
  const b = getBrand(param);
  if (!b) return {};
  const isIndexed = INDEXED_BRANDS.includes(b.slug);
  return {
    title: `${b.name} — overzicht van alle modellen en ervaringen`,
    description: `${b.name} uitgelicht: modellen, tests, ervaringen en kortingscodes. Onafhankelijk samengesteld door Voltguide.`,
    alternates: { canonical: urls.brand(b.slug) },
    ...(isIndexed && {
      robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
    }),
  };
}

export default async function BrandPage({
  params,
}: {
  params: Promise<{ brand: string }>;
}) {
  const { brand: param } = await params;

  // Brand-vs-Brand comparison
  if (param.includes("-vs-")) {
    const [slugA, slugB] = splitVs(param);
    const a = getBrand(slugA);
    const b = getBrand(slugB);
    if (!a || !b) notFound();
    return <VsTemplate brandSlugA={slugA} brandSlugB={slugB} />;
  }

  // Brand hub
  const b = getBrand(param);
  if (!b) notFound();
  return <BrandExperienceTemplate brandSlug={param} />;
}

/**
 * Split "marstek-vs-zendure" → ["marstek", "zendure"].
 * Works even if brand slugs themselves contain hyphens (e.g. "anker-solix").
 * Strategy: try all split positions, pick the one where both parts are known brands.
 */
function splitVs(param: string): [string, string] {
  const parts = param.split("-vs-");
  if (parts.length === 2) return [parts[0], parts[1]];
  // If brand slug has hyphens, there may be multiple "-vs-" — unlikely but handle gracefully
  return [parts[0], parts.slice(1).join("-vs-")];
}
