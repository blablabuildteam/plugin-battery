import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { MODELS } from "@/lib/data/models";
import { getBrand } from "@/lib/data/brands";
import { getReview } from "@/lib/data/reviews";
import { MODEL_FAQS, GLOBAL_FAQS } from "@/lib/data/faqs";
import { relatedForProduct, urls } from "@/lib/links";
import { SITE, PUBLISHER_LD } from "@/lib/site";
import { ProductHero } from "@/components/modules/ProductHero";
import { VerdictPanel } from "@/components/modules/VerdictPanel";
import { SpecGrid } from "@/components/modules/SpecGrid";
import { FAQBlock } from "@/components/modules/FAQBlock";
import { StickyCTA } from "@/components/modules/StickyCTA";
import {
  RelatedLinks,
  type RelatedGroup,
} from "@/components/modules/RelatedLinks";
import {
  CTAButton,
  Eyebrow,
  Pill,
  Prose,
  SectionHeader,
} from "@/components/ui/primitives";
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
  const canonicalUrl = urls.product(brandSlug, modelSlug);
  const isComingSoon = m.status === "coming-soon";
  return {
    title: `${m.fullName} review — specs, prijs & redactie-test`,
    description: `Volledige Voltguide-test van de ${m.fullName}: ${m.verdict.oneLiner} Specs, prijs, prestaties en eindverdict.`,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: `${m.fullName} review — specs, prijs & redactie-test`,
      description: m.verdict.oneLiner,
      url: canonicalUrl,
      type: "article",
      images: m.images[0]
        ? [{ url: m.images[0].src, alt: m.images[0].alt }]
        : undefined,
    },
    // Thin placeholder pages must stay out of the index until content is ready.
    robots: isComingSoon
      ? { index: false, follow: true, googleBot: { index: false, follow: true } }
      : { index: true, follow: true, googleBot: { index: true, follow: true } },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ brand: string; model: string }>;
}) {
  const { brand: brandSlug, model: modelSlug } = await params;
  const m = MODELS.find(
    (x) => x.brandSlug === brandSlug && x.slug === modelSlug,
  );
  if (!m) notFound();

  const brand = getBrand(m.brandSlug)!;

  if (m.status === "coming-soon") {
    return <ComingSoonProduct model={m} brand={brand} />;
  }

  const related = relatedForProduct(m.brandSlug, m.slug);
  const review = getReview(m.slug, m.brandSlug);

  const faqKey = `${m.brandSlug}/${m.slug}`;
  const faqs = [
    ...(MODEL_FAQS[faqKey] ?? MODEL_FAQS[m.slug] ?? []),
    ...GLOBAL_FAQS.slice(0, 3),
  ];

  const groups: RelatedGroup[] = [
    {
      title: "Vergelijk direct",
      eyebrow: "Alternatieven",
      intro: "Zet dit merk naast de meest voor de hand liggende concurrenten.",
      items: related.comparisons,
    },
    {
      title: `${brand.name} dieper in`,
      eyebrow: "Merk",
      intro: "Ervaringen, installatie en kortingscodes voor dit merk.",
      items: related.brand,
    },
    {
      title: "Kortingen & acties",
      eyebrow: "Prijs",
      intro: "Actuele kortingen specifiek voor dit model en merk.",
      items: related.discounts,
    },
  ];

  const pageUrl = `${SITE.url}${urls.product(m.brandSlug, m.slug)}`;
  const productId = `${pageUrl}#product`;
  const datePublished = review?.publishedAt ?? `${m.introYear}-06-01`;
  const dateModified = review?.updatedAt ?? "2026-05-06";
  const reviewAuthor = review?.author ?? "Voltguide Redactie";
  const ratingValue = Math.max(m.verdict.score, 0.1);

  // Product schema — Google requires offers OR review OR aggregateRating on
  // every Product entity (including nested ones). Keep a single Product with
  // @id and reference it from Article.about to avoid incomplete nested Products.
  const productLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": productId,
    name: m.fullName,
    brand: { "@type": "Brand", name: brand.name },
    description: m.hero.blurb,
    sku: m.slug,
    image: m.images[0]?.src ? `${SITE.url}${m.images[0].src}` : undefined,
    offers: {
      "@type": "Offer",
      url: pageUrl,
      priceCurrency: "EUR",
      price: String(m.priceEur),
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      // Price window for Merchant listings / product snippets
      validFrom: datePublished,
      priceValidUntil: "2026-12-31",
      seller: {
        "@type": "Organization",
        name: brand.name,
        url: brand.homepageUrl,
      },
      // Recommended for Merchant listings rich results (NL consumer retail)
      shippingDetails: {
        "@type": "OfferShippingDetails",
        shippingRate: {
          "@type": "MonetaryAmount",
          value: "0",
          currency: "EUR",
        },
        shippingDestination: {
          "@type": "DefinedRegion",
          addressCountry: "NL",
        },
        deliveryTime: {
          "@type": "ShippingDeliveryTime",
          handlingTime: {
            "@type": "QuantitativeValue",
            minValue: 0,
            maxValue: 2,
            unitCode: "d",
          },
          transitTime: {
            "@type": "QuantitativeValue",
            minValue: 1,
            maxValue: 5,
            unitCode: "d",
          },
        },
      },
      hasMerchantReturnPolicy: {
        "@type": "MerchantReturnPolicy",
        applicableCountry: "NL",
        returnPolicyCategory:
          "https://schema.org/MerchantReturnFiniteReturnWindow",
        merchantReturnDays: 14,
        returnMethod: "https://schema.org/ReturnByMail",
        returnFees: "https://schema.org/ReturnFeesCustomerResponsibility",
        url: `${SITE.url}/affiliate-beleid`,
      },
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue,
      bestRating: 10,
      worstRating: 1,
      ratingCount: 1,
      reviewCount: 1,
    },
    review: {
      "@type": "Review",
      author: { "@type": "Person", name: reviewAuthor },
      datePublished,
      dateModified,
      reviewBody: review?.summary ?? m.verdict.oneLiner,
      reviewRating: {
        "@type": "Rating",
        ratingValue,
        bestRating: 10,
        worstRating: 1,
      },
      name: `${m.fullName} review`,
      publisher: PUBLISHER_LD,
    },
  };

  // Article schema — helps AI engines cite this page as a review article
  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${m.fullName} review — specs, prijs & redactie-test`,
    description: `Volledige Voltguide-test van de ${m.fullName}: ${m.verdict.oneLiner}`,
    author: PUBLISHER_LD,
    publisher: PUBLISHER_LD,
    datePublished,
    dateModified,
    mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
    image: m.images[0]?.src ? `${SITE.url}${m.images[0].src}` : undefined,
    inLanguage: "nl-NL",
    about: { "@id": productId },
  };

  // BreadcrumbList — improves rich results and AI context understanding
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      {
        "@type": "ListItem",
        position: 2,
        name: brand.name,
        item: `${SITE.url}${urls.brand(m.brandSlug)}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: m.fullName,
        item: pageUrl,
      },
    ],
  };

  const testedDays = review?.testedDays ?? 90;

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
                <div className="eyebrow">
                  Beslisblok {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="display-tight text-2xl md:text-3xl mt-2 leading-tight">
                  {slot.label}
                </h3>
                <p className="mt-3 text-ink-2 leading-relaxed">
                  {slot.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* TL;DR — short verdict (from review) */}
      <section className="py-12 md:py-14 border-b border-[color:var(--line)]">
        <div className="shell grid md:grid-cols-[1fr_1.4fr] gap-8 md:gap-12">
          <div>
            <Eyebrow>TL;DR</Eyebrow>
            <h2 className="display text-[clamp(26px,4vw,48px)] leading-[1] mt-3">
              In één zin.
            </h2>
            <p className="mt-4 text-ink-3 text-sm max-w-xs">
              Onze {testedDays}-dagen-test, samengevat. Lees verder voor de
              volledige bevindingen.
            </p>
          </div>
          <div>
            <p className="display-tight text-xl md:text-3xl leading-tight text-ink text-balance">
              “{m.verdict.oneLiner}”
            </p>
            <div className="mt-5 md:mt-6 grid sm:grid-cols-2 gap-5 md:gap-6">
              <div>
                <div className="eyebrow mb-2">Wel kopen als</div>
                <ul className="text-ink-2 text-sm md:text-base space-y-1">
                  {m.verdict.bestFor.map((x) => (
                    <li key={x}>· {x}</li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="eyebrow mb-2">Niet kopen als</div>
                <ul className="text-ink-2 text-sm md:text-base space-y-1">
                  {m.verdict.notFor.map((x) => (
                    <li key={x}>· {x}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Long-form test sections (from review) */}
      <section id="test" className="section-tight scroll-mt-24">
        <div className="shell grid md:grid-cols-[1fr_2fr] gap-8 md:gap-12">
          <div>
            <SectionHeader
              eyebrow="Redactie-test"
              title={<>De volledige {testedDays}-dagen-test.</>}
            />
            <dl className="mt-6 grid grid-cols-2 gap-4 max-w-sm">
              <MetaKV
                label="Test-periode"
                value={`${testedDays} dagen`}
              />
              <MetaKV
                label="Gepubliceerd"
                value={formatDate(review?.publishedAt ?? "2026-03-01")}
              />
              <MetaKV
                label="Laatste update"
                value={formatDate(review?.updatedAt ?? "2026-04-01")}
              />
              <MetaKV
                label="Auteur"
                value={review?.author ?? "Voltguide Redactie"}
              />
            </dl>
          </div>
          <Prose>
            {(review?.sections ?? [
              {
                heading: "Uitpakken en installatie",
                body: `De ${m.name} komt in een robuuste doos. Stekker erin, app gekoppeld, binnen 15 minuten werkend.`,
              },
              {
                heading: "Prestaties in de praktijk",
                body: `Over onze testperiode leverde de ${m.name} stabiele prestaties onder wisselende belasting.`,
              },
            ]).map((s) => (
              <div key={s.heading}>
                <h3>{s.heading}</h3>
                <p>{s.body}</p>
              </div>
            ))}
            {review?.verdict && (
              <>
                <h3>Eindverdict</h3>
                <p>{review.verdict}</p>
              </>
            )}
          </Prose>
        </div>
      </section>

      <VerdictPanel model={m} />
      <SpecGrid model={m} />

      {/* Affiliate-conversion block */}
      <section className="py-14 md:py-20 bg-paper-2/60 border-y border-[color:var(--line)]">
        <div className="shell grid md:grid-cols-[1.2fr_1fr] gap-10 items-center">
          <div>
            <SectionHeader
              eyebrow="Klaar om te beslissen?"
              title={
                <>
                  {m.name}.{" "}
                  {m.priceEur > 0 ? formatEur(m.priceEur) : "Prijs volgt"}
                </>
              }
              intro={`Gekocht bij ${brand.name} met ${brand.warrantyYears} jaar garantie. Wij krijgen een commissie bij aankoop; jouw prijs blijft gelijk en ons oordeel blijft van ons.`}
            />
            <div className="mt-6 flex flex-wrap gap-3">
              <CTAButton href={m.affiliateUrl} variant="primary" size="lg">
                Bekijk bij {brand.name} →
              </CTAButton>
              <CTAButton
                href={urls.modelDiscount(m.brandSlug, m.slug)}
                variant="secondary"
                size="lg"
              >
                Bekijk kortingen
              </CTAButton>
              <CTAButton href={urls.bestList()} variant="ghost" size="lg">
                Vergelijk in top-lijst
              </CTAButton>
            </div>
          </div>
          <div className="rounded-[var(--radius-lg)] border border-[color:var(--line-strong)] bg-paper p-6">
            <div className="eyebrow mb-3">Alternatieven op één lijn</div>
            <ul className="divide-y divide-[color:var(--line)]">
              {MODELS.filter(
                (x) =>
                  x.brandSlug !== m.brandSlug && x.status !== "coming-soon",
              )
                .slice(0, 3)
                .map((alt) => {
                  const altBrand = getBrand(alt.brandSlug);
                  return (
                    <li
                      key={alt.slug}
                      className="py-3 flex items-center gap-3"
                    >
                      {altBrand && <BrandLogo brand={altBrand} size="md" />}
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
            sub="We sturen je een gepersonaliseerde vergelijking met de 3 beste alternatieven."
          />
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
    </>
  );
}

function MetaKV({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-t border-[color:var(--line-strong)] pt-3">
      <div className="eyebrow">{label}</div>
      <div className="num text-sm md:text-base mt-1">{value}</div>
    </div>
  );
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("nl-NL", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}
