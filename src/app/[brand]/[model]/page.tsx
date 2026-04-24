import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { MODELS, getModelsByBrand } from "@/lib/data/models";
import { getBrand } from "@/lib/data/brands";
import { MODEL_FAQS, GLOBAL_FAQS } from "@/lib/data/faqs";
import { relatedForProduct, urls } from "@/lib/links";
import { ProductHero } from "@/components/modules/ProductHero";
import { VerdictPanel } from "@/components/modules/VerdictPanel";
import { SpecGrid } from "@/components/modules/SpecGrid";
import { FAQBlock } from "@/components/modules/FAQBlock";
import { StickyCTA } from "@/components/modules/StickyCTA";
import { RelatedLinks, type RelatedGroup } from "@/components/modules/RelatedLinks";
import { SectionHeader, CTAButton } from "@/components/ui/primitives";
import { LeadForm } from "@/components/modules/LeadForm";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { formatEur } from "@/lib/slug";
import { ComingSoonProduct } from "@/components/modules/ComingSoonProduct";

export function generateStaticParams() {
  return MODELS.map((m) => ({ brand: m.brandSlug, model: m.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ brand: string; model: string }>;
}): Promise<Metadata> {
  const { brand: brandSlug, model: modelSlug } = await params;
  const m = MODELS.find((x) => x.brandSlug === brandSlug && x.slug === modelSlug);
  if (!m) return {};
  const brand = getBrand(m.brandSlug)!;
  return {
    title: `${m.fullName} — prijs, specs & redactie-test`,
    description: `Alles over de ${m.fullName}: ${m.verdict.oneLiner} Getest door Voltwise.`,
    alternates: { canonical: urls.product(brandSlug, modelSlug) },
    openGraph: { title: m.fullName, description: m.verdict.oneLiner },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ brand: string; model: string }>;
}) {
  const { brand: brandSlug, model: modelSlug } = await params;
  const m = MODELS.find((x) => x.brandSlug === brandSlug && x.slug === modelSlug);
  if (!m) notFound();

  const brand = getBrand(m.brandSlug)!;

  // Coming soon — render simplified page
  if (m.status === "coming-soon") {
    return <ComingSoonProduct model={m} brand={brand} />;
  }

  const related = relatedForProduct(m.brandSlug, m.slug);
  // Look up model-level FAQ by "brandSlug/modelSlug" key
  const faqKey = `${m.brandSlug}/${m.slug}`;
  const faqs = [...(MODEL_FAQS[faqKey] ?? MODEL_FAQS[m.slug] ?? []), ...GLOBAL_FAQS.slice(0, 3)];

  const groups: RelatedGroup[] = [
    { title: "Lees de test", eyebrow: "Review", items: related.reviews },
    {
      title: "Vergelijk direct",
      eyebrow: "Alternatieven",
      intro: "Zet dit merk naast de meest voor de hand liggende concurrenten.",
      items: related.comparisons,
    },
    {
      title: `${brand.name} dieper in`,
      eyebrow: "Merk",
      intro: "Ervaringen, installatie, en kortingscodes voor dit merk.",
      items: related.brand,
    },
    {
      title: "Kortingen & acties",
      eyebrow: "Prijs",
      intro: "Actuele kortingen specifiek voor dit model en merk.",
      items: related.discounts,
    },
  ];

  const productLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: m.fullName,
    brand: { "@type": "Brand", name: brand.name },
    description: m.hero.blurb,
    offers: {
      "@type": "Offer",
      priceCurrency: "EUR",
      price: m.priceEur,
      availability: "https://schema.org/InStock",
      url: m.affiliateUrl,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: m.verdict.score,
      bestRating: 10,
      ratingCount: 1,
    },
  };

  return (
    <>
      <StickyCTA
        name={m.name}
        priceEur={m.priceEur}
        msrpEur={m.msrpEur}
        affiliateUrl={m.affiliateUrl}
        note="Affiliate-link — prijs voor jou blijft gelijk."
      />

      <ProductHero model={m} />

      {/* Ideal-for blocks */}
      {m.idealFor.length > 0 && (
        <section className="py-12 md:py-16 border-b border-[color:var(--line)]">
          <div className="shell grid md:grid-cols-2 gap-0 border-t border-l border-[color:var(--line-strong)]">
            {m.idealFor.map((slot, i) => (
              <div
                key={slot.label}
                className="border-b border-r border-[color:var(--line-strong)] p-8 bg-paper"
              >
                <div className="eyebrow">Beslisblok {String(i + 1).padStart(2, "0")}</div>
                <h3 className="display-tight text-2xl md:text-3xl mt-2 leading-tight">
                  {slot.label}
                </h3>
                <p className="mt-3 text-ink-2 leading-relaxed">{slot.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <VerdictPanel model={m} />
      <SpecGrid model={m} />

      {/* Affiliate-conversion block */}
      <section className="py-14 md:py-20 bg-paper-2/60 border-y border-[color:var(--line)]">
        <div className="shell grid md:grid-cols-[1.2fr_1fr] gap-10 items-center">
          <div>
            <SectionHeader
              eyebrow="Klaar om te beslissen?"
              title={<>{m.name}. {m.priceEur > 0 ? formatEur(m.priceEur) : "Prijs volgt"}</>}
              intro={`Gekocht bij ${brand.name} met ${brand.warrantyYears} jaar garantie. Wij krijgen een commissie bij aankoop; jouw prijs blijft gelijk en ons oordeel blijft van ons.`}
            />
            <div className="mt-6 flex flex-wrap gap-3">
              <CTAButton href={m.affiliateUrl} variant="primary" size="lg">
                Bekijk bij {brand.name} →
              </CTAButton>
              <CTAButton href={urls.modelDiscount(m.brandSlug, m.slug)} variant="secondary" size="lg">
                Bekijk kortingen
              </CTAButton>
              <CTAButton href={urls.review(m.brandSlug, m.slug)} variant="ghost" size="lg">
                Lees de test
              </CTAButton>
            </div>
          </div>
          <div className="rounded-[var(--radius-lg)] border border-[color:var(--line-strong)] bg-paper p-6">
            <div className="eyebrow mb-3">Alternatieven op één lijn</div>
            <ul className="divide-y divide-[color:var(--line)]">
              {MODELS.filter((x) => x.brandSlug !== m.brandSlug && x.status !== "coming-soon")
                .slice(0, 3)
                .map((alt) => {
                  const altBrand = getBrand(alt.brandSlug);
                  return (
                    <li key={alt.slug} className="py-3 flex items-center gap-3">
                      {altBrand && <BrandLogo brand={altBrand} size="sm" />}
                      <div className="min-w-0 flex-1">
                        <div className="font-medium truncate">{alt.name}</div>
                        <div className="text-xs text-ink-3 line-clamp-1">
                          {alt.verdict.oneLiner}
                        </div>
                      </div>
                      <Link
                        href={urls.vs(m.brandSlug, alt.brandSlug)}
                        className="lnk shrink-0 text-sm"
                      >
                        vs →
                      </Link>
                    </li>
                  );
                })}
            </ul>
          </div>
        </div>
      </section>

      <RelatedLinks groups={groups} />

      <FAQBlock
        eyebrow={`FAQ — ${m.name}`}
        title={`Veelgestelde vragen over de ${m.name}`}
        faqs={faqs}
      />

      <section className="py-14 md:py-20">
        <div className="shell">
          <LeadForm
            source={`product_${m.brandSlug}_${m.slug}`}
            variant="card"
            heading={`Weet binnen een week of ${m.name} de juiste keus is`}
            sub={`We sturen je een gepersonaliseerde vergelijking met de 3 beste alternatieven.`}
          />
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productLd) }}
      />
    </>
  );
}
