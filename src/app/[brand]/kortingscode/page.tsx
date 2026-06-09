import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getBrand, BRANDS } from "@/lib/data/brands";
import { MONTH_YEAR, BUILD_YEAR } from "@/lib/build";
import { urls } from "@/lib/links";
import { BrandDiscountTemplate } from "@/templates/BrandDiscountTemplate";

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
    title: `${b.name} kortingscode ${MONTH_YEAR} — werkende codes`,
    description: `Actuele kortingscodes en aanbiedingen voor ${b.name}. Door de Voltguide-redactie geverifieerd.`,
    alternates: { canonical: urls.brandDiscount(b.slug) },
  };
}

export default async function BrandKortingPage({
  params,
}: {
  params: Promise<{ brand: string }>;
}) {
  const { brand: slug } = await params;
  const b = getBrand(slug);
  if (!b) notFound();
  return <BrandDiscountTemplate brandSlug={slug} />;
}
