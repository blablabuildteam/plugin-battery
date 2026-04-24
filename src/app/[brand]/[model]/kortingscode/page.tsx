import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { MODELS } from "@/lib/data/models";
import { urls } from "@/lib/links";
import { ModelDiscountTemplate } from "@/templates/ModelDiscountTemplate";

export function generateStaticParams() {
  return MODELS.filter((m) => m.status !== "coming-soon").map((m) => ({
    brand: m.brandSlug,
    model: m.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ brand: string; model: string }>;
}): Promise<Metadata> {
  const { brand: brandSlug, model: modelSlug } = await params;
  const m = MODELS.find((x) => x.brandSlug === brandSlug && x.slug === modelSlug);
  if (!m) return {};
  return {
    title: `${m.fullName} korting — beste prijs 2026`,
    description: `Actuele aanbiedingen en kortingen voor de ${m.fullName}. Prijshistorie en beste moment om te kopen.`,
    alternates: { canonical: urls.modelDiscount(brandSlug, modelSlug) },
  };
}

export default async function ModelKortingPage({
  params,
}: {
  params: Promise<{ brand: string; model: string }>;
}) {
  const { brand: brandSlug, model: modelSlug } = await params;
  const m = MODELS.find((x) => x.brandSlug === brandSlug && x.slug === modelSlug);
  if (!m || m.status === "coming-soon") notFound();
  return <ModelDiscountTemplate brandSlug={brandSlug} modelSlug={modelSlug} />;
}
