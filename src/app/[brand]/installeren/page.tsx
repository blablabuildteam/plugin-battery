import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getBrand, BRANDS } from "@/lib/data/brands";
import { urls } from "@/lib/links";
import { BrandInstallTemplate } from "@/templates/BrandInstallTemplate";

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
    title: `${b.name} installeren — stap voor stap`,
    description: `Complete installatiegids voor ${b.name} plug-in batterijen. Voorbereiding, plaatsing, koppeling en veiligheid.`,
    alternates: { canonical: urls.brandInstall(b.slug) },
  };
}

export default async function BrandInstallerenPage({
  params,
}: {
  params: Promise<{ brand: string }>;
}) {
  const { brand: slug } = await params;
  const b = getBrand(slug);
  if (!b) notFound();
  return <BrandInstallTemplate brandSlug={slug} />;
}
