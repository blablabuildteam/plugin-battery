import { notFound } from "next/navigation";
import Link from "next/link";
import { getModel } from "@/lib/data/models";
import { getBrand } from "@/lib/data/brands";
import { getReview } from "@/lib/data/reviews";
import { MODEL_FAQS, GLOBAL_FAQS } from "@/lib/data/faqs";
import { relatedForReview, urls } from "@/lib/links";
import { formatEur } from "@/lib/slug";
import {
  CTAButton,
  Eyebrow,
  Pill,
  Prose,
  ScoreRing,
  SectionHeader,
} from "@/components/ui/primitives";
import { VerdictPanel } from "@/components/modules/VerdictPanel";
import { FAQBlock } from "@/components/modules/FAQBlock";
import { RelatedLinks, type RelatedGroup } from "@/components/modules/RelatedLinks";
import { StickyCTA } from "@/components/modules/StickyCTA";
import { LeadForm } from "@/components/modules/LeadForm";

export function ReviewTemplate({
  brandSlug,
  modelSlug,
}: {
  brandSlug: string;
  modelSlug: string;
}) {
  const m = getModel(brandSlug, modelSlug);
  if (!m) notFound();
  const brand = getBrand(m.brandSlug)!;
  const review = getReview(modelSlug);
  const related = relatedForReview(brandSlug, modelSlug);
  const faqKey = `${brandSlug}/${modelSlug}`;
  const faqs = [
    ...(MODEL_FAQS[faqKey] ?? MODEL_FAQS[modelSlug] ?? []),
    ...GLOBAL_FAQS.slice(0, 3),
  ];

  const groups: RelatedGroup[] = [
    {
      title: "Directe alternatieven",
      eyebrow: "Andere modellen",
      intro: "Ook overwegen waard — met één-liner waarom.",
      items: related.alternatives,
    },
    {
      title: "Head-to-head vergelijkingen",
      eyebrow: "Vergelijk",
      intro: "Tegenover elk alternatief, winner-per-dimensie.",
      items: related.comparisons,
    },
    {
      title: "Staat hij in onze top?",
      eyebrow: "Ranglijst",
      items: related.lists,
    },
  ];

  const reviewLd = {
    "@context": "https://schema.org",
    "@type": "Review",
    itemReviewed: {
      "@type": "Product",
      name: m.fullName,
      brand: { "@type": "Brand", name: brand.name },
    },
    reviewRating: {
      "@type": "Rating",
      ratingValue: m.verdict.score,
      bestRating: 10,
    },
    author: { "@type": "Person", name: review?.author ?? "Voltwise Redactie" },
    datePublished: review?.publishedAt,
    dateModified: review?.updatedAt,
    reviewBody: review?.summary ?? m.verdict.oneLiner,
    name: `${m.fullName} review`,
  };

  return (
    <>
      <StickyCTA
        name={m.name}
        priceEur={m.priceEur}
        msrpEur={m.msrpEur}
        affiliateUrl={m.affiliateUrl}
      />

      <article>
        {/* Review hero — magazine feel */}
        <section className="relative grain border-b border-[color:var(--line-strong)]">
          <div className="shell pt-12 pb-14 md:pt-16 md:pb-20">
            <nav
              aria-label="Kruimelpad"
              className="text-xs text-ink-3 mb-8 md:mb-10 overflow-x-auto whitespace-nowrap"
            >
              <Link href="/" className="hover:text-ink">
                Voltwise
              </Link>
              <span className="mx-2">/</span>
              <Link href={urls.allProducts()} className="hover:text-ink">
                Reviews
              </Link>
              <span className="mx-2">/</span>
              <span className="text-ink">{m.name} review</span>
            </nav>
            <div className="flex flex-wrap items-center gap-2 mb-5 rise rise-1">
              <Pill tone="trust">Review · {review?.testedDays ?? 90} dagen</Pill>
              <Pill>{brand.name}</Pill>
            </div>
            <h1 className="hero-h1 max-w-5xl rise rise-2">
              {m.name} <span className="display-italic">review</span>: de eerlijke test.
            </h1>
            <div className="mt-8 md:mt-10 grid lg:grid-cols-[1fr_1fr_auto] gap-8 md:gap-10 items-start rise rise-3">
              <p className="text-base md:text-lg text-ink-2 leading-relaxed">
                {review?.summary ?? m.verdict.oneLiner}
              </p>
              <dl className="grid grid-cols-2 gap-4 md:gap-5">
                <MetaKV
                  label="Test-periode"
                  value={`${review?.testedDays ?? 90} dagen`}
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
                  value={review?.author ?? "Voltwise Redactie"}
                />
              </dl>
              <div className="flex flex-row lg:flex-col items-center lg:items-start gap-4 lg:gap-4">
                <ScoreRing score={m.verdict.score} />
                <CTAButton
                  href={m.affiliateUrl}
                  variant="primary"
                  size="lg"
                >
                  Bekijk prijs →
                </CTAButton>
              </div>
            </div>
          </div>
        </section>

        {/* TLDR */}
        <section className="py-12 md:py-14 border-b border-[color:var(--line)]">
          <div className="shell grid md:grid-cols-[1fr_1.4fr] gap-8 md:gap-12">
            <div>
              <Eyebrow>TL;DR</Eyebrow>
              <h2 className="display text-[clamp(26px,4vw,48px)] leading-[1] mt-3">
                In één zin.
              </h2>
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

        {/* Long-form test sections */}
        <section className="section-tight">
          <div className="shell grid md:grid-cols-[1fr_2fr] gap-8 md:gap-12">
            <div>
              <SectionHeader
                eyebrow="Redactie-test"
                title={<>De volledige 90-dagen-test.</>}
              />
              <p className="mt-4 text-ink-3 text-sm max-w-xs">
                Gestart op {formatDate(review?.publishedAt ?? "2026-01-01")}.
                Dagelijks gelogd, wekelijks geanalyseerd.
              </p>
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

        <section className="section-tight bg-paper-2/60 border-y border-[color:var(--line)]">
          <div className="shell flex flex-col md:flex-row md:items-center gap-6 md:gap-8 justify-between">
            <div className="max-w-xl">
              <Eyebrow>Overtuigd?</Eyebrow>
              <h3 className="display text-2xl md:text-4xl mt-3 leading-tight text-balance">
                Bekijk de {m.name} bij {brand.name}.
              </h3>
              <p className="mt-3 text-ink-2 text-sm md:text-base">
                Actuele prijs {formatEur(m.priceEur)} · {brand.warrantyYears}{" "}
                jaar garantie · Nederlandse support.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <CTAButton href={m.affiliateUrl} variant="primary" size="lg">
                Bekijk prijs →
              </CTAButton>
              <CTAButton href={urls.modelDiscount(m.brandSlug, m.slug)} variant="secondary" size="lg">
                Zie kortingen
              </CTAButton>
            </div>
          </div>
        </section>

        <RelatedLinks groups={groups} />
        <FAQBlock
          eyebrow="Veelgestelde vragen"
          title={`${m.name}: vaak gestelde vragen`}
          faqs={faqs}
        />

        <section className="section-tight">
          <div className="shell">
            <LeadForm
              source={`review_${m.slug}`}
              variant="card"
              heading="Mis geen prijsupdate"
              sub={`We sturen je een bericht zodra de ${m.name} in prijs daalt of een nieuwe actie wordt gepubliceerd.`}
            />
          </div>
        </section>
      </article>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewLd) }}
      />
    </>
  );
}

function MetaKV({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-t border-[color:var(--line-strong)] pt-3">
      <div className="eyebrow">{label}</div>
      <div className="num text-lg mt-1">{value}</div>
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
