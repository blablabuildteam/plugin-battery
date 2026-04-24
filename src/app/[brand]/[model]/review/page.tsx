import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { MODELS } from "@/lib/data/models";
import { urls } from "@/lib/links";
import { ReviewTemplate } from "@/templates/ReviewTemplate";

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
    title: `${m.fullName} review — ${m.specs.warrantyYears} jaar garantie, ${m.specs.capacityKwh} kWh`,
    description: `Volledige Voltwise-test van de ${m.fullName}. Prestaties, installatie en terugverdientijd.`,
    alternates: { canonical: urls.review(brandSlug, modelSlug) },
  };
}

export default async function ReviewPage({
  params,
}: {
  params: Promise<{ brand: string; model: string }>;
}) {
  const { brand: brandSlug, model: modelSlug } = await params;
  const m = MODELS.find((x) => x.brandSlug === brandSlug && x.slug === modelSlug);
  if (!m || m.status === "coming-soon") notFound();
  return <ReviewTemplate brandSlug={brandSlug} modelSlug={modelSlug} />;
}
