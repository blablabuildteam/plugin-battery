import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BrandExperienceTemplate } from "@/templates/BrandExperienceTemplate";
import { BRANDS, getBrand } from "@/lib/data/brands";
import { urls } from "@/lib/links";

export function generateStaticParams() {
  return BRANDS.map((b) => ({ brand: b.slug }));
}

export async function generateMetadata(
  { params }: { params: Promise<{ brand: string }> },
): Promise<Metadata> {
  const { brand: slug } = await params;
  const b = getBrand(slug);
  if (!b) return {};
  return {
    title: `${b.name} — overzicht van alle modellen en ervaringen`,
    description: `${b.name} uitgelicht: modellen, tests, ervaringen, installatie en kortingscodes. Onafhankelijk samengesteld door Voltwise.`,
    alternates: { canonical: urls.brand(b.slug) },
  };
}

export default async function BrandHub({
  params,
}: {
  params: Promise<{ brand: string }>;
}) {
  const { brand: slug } = await params;
  const b = getBrand(slug);
  if (!b) notFound();
  // Brand hub reuses the experience template (same data, same structure)
  return <BrandExperienceTemplate brandSlug={slug} />;
}
