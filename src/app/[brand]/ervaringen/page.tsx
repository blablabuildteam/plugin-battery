import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getBrand, BRANDS } from "@/lib/data/brands";
import { urls } from "@/lib/links";
import { BrandExperienceTemplate } from "@/templates/BrandExperienceTemplate";

export function generateStaticParams() {
  return BRANDS.map((b) => ({ brand: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ brand: string }>;
}): Promise<Metadata> {
  const { brand: slug } = await params;
  const b = getBrand(slug);
  if (!b) return {};
  return {
    title: `${b.name} ervaringen — echte lezers, echte verhalen`,
    description: `Gebruikerservaringen met ${b.name}. Sterke punten, zwakke punten en wat je écht moet weten voor je koopt.`,
    alternates: { canonical: urls.brandExperience(b.slug) },
  };
}

export default async function BrandErvaringenPage({
  params,
}: {
  params: Promise<{ brand: string }>;
}) {
  const { brand: slug } = await params;
  const b = getBrand(slug);
  if (!b) notFound();
  return <BrandExperienceTemplate brandSlug={slug} />;
}
