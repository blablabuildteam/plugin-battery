import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { parseSlug } from "@/lib/slug";
import { MODELS } from "@/lib/data/models";
import { BRANDS } from "@/lib/data/brands";
import { urls } from "@/lib/links";
import { ReviewTemplate } from "@/templates/ReviewTemplate";
import { BrandExperienceTemplate } from "@/templates/BrandExperienceTemplate";
import { BrandDiscountTemplate } from "@/templates/BrandDiscountTemplate";
import { ModelDiscountTemplate } from "@/templates/ModelDiscountTemplate";
import { BrandInstallTemplate } from "@/templates/BrandInstallTemplate";
import { VsTemplate } from "@/templates/VsTemplate";

export function generateStaticParams() {
  const slugs: { slug: string }[] = [];
  for (const m of MODELS) {
    slugs.push({ slug: `${m.slug}-review` });
    slugs.push({ slug: `${m.slug}-korting` });
  }
  for (const b of BRANDS) {
    slugs.push({ slug: `${b.slug}-ervaringen` });
    slugs.push({ slug: `${b.slug}-kortingscode` });
    slugs.push({ slug: `${b.slug}-installeren` });
  }
  // Comparisons: all pairs (both directions to maximise long-tail)
  for (let i = 0; i < MODELS.length; i++) {
    for (let j = 0; j < MODELS.length; j++) {
      if (i === j) continue;
      slugs.push({ slug: `${MODELS[i].slug}-vs-${MODELS[j].slug}` });
    }
  }
  return slugs;
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> },
): Promise<Metadata> {
  const { slug } = await params;
  const parsed = parseSlug(slug);
  if (!parsed) return {};

  if (parsed.kind === "review") {
    const m = MODELS.find((x) => x.slug === parsed.modelSlug)!;
    return {
      title: `${m.fullName} review — 90 dagen getest`,
      description: `Volledige Voltwise-test van de ${m.fullName}. Stilte, prestaties, installatie en terugverdientijd in het echte leven.`,
      alternates: { canonical: urls.review(m.slug) },
    };
  }
  if (parsed.kind === "brand-experience") {
    const b = BRANDS.find((x) => x.slug === parsed.brandSlug)!;
    return {
      title: `${b.name} ervaringen — echte lezers, echte verhalen`,
      description: `Gebruikerservaringen met ${b.name}. Sterke punten, zwakke punten en wat je écht moet weten voor je koopt.`,
      alternates: { canonical: urls.brandExperience(b.slug) },
    };
  }
  if (parsed.kind === "brand-discount") {
    const b = BRANDS.find((x) => x.slug === parsed.brandSlug)!;
    return {
      title: `${b.name} kortingscode april 2026 — werkende codes`,
      description: `Actuele kortingscodes en aanbiedingen voor ${b.name}. Door de Voltwise-redactie geverifieerd.`,
      alternates: { canonical: urls.brandDiscount(b.slug) },
    };
  }
  if (parsed.kind === "model-discount") {
    const m = MODELS.find((x) => x.slug === parsed.modelSlug)!;
    return {
      title: `${m.fullName} korting — beste prijs 2026`,
      description: `Actuele aanbiedingen en kortingen voor de ${m.fullName}. Prijshistorie en beste moment om te kopen.`,
      alternates: { canonical: urls.modelDiscount(m.slug) },
    };
  }
  if (parsed.kind === "brand-install") {
    const b = BRANDS.find((x) => x.slug === parsed.brandSlug)!;
    return {
      title: `${b.name} installeren — stap voor stap`,
      description: `Complete installatiegids voor ${b.name} plug-in batterijen. Voorbereiding, plaatsing, koppeling en veiligheid.`,
      alternates: { canonical: urls.brandInstall(b.slug) },
    };
  }
  if (parsed.kind === "vs") {
    const a = MODELS.find((x) => x.slug === parsed.a);
    const b = MODELS.find((x) => x.slug === parsed.b);
    if (!a || !b) return {};
    return {
      title: `${a.name} vs ${b.name} — welke is beter in 2026?`,
      description: `Directe vergelijking van ${a.name} en ${b.name}: specs, prijs, prestaties en ons eindverdict.`,
      alternates: { canonical: urls.vs(a.slug, b.slug) },
    };
  }
  return {};
}

export default async function CatchAllPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const parsed = parseSlug(slug);
  if (!parsed) notFound();

  switch (parsed.kind) {
    case "review":
      return <ReviewTemplate modelSlug={parsed.modelSlug} />;
    case "brand-experience":
      return <BrandExperienceTemplate brandSlug={parsed.brandSlug} />;
    case "brand-discount":
      return <BrandDiscountTemplate brandSlug={parsed.brandSlug} />;
    case "model-discount":
      return <ModelDiscountTemplate modelSlug={parsed.modelSlug} />;
    case "brand-install":
      return <BrandInstallTemplate brandSlug={parsed.brandSlug} />;
    case "vs":
      return <VsTemplate aSlug={parsed.a} bSlug={parsed.b} />;
  }
}
