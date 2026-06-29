import Link from "next/link";
import { MODELS } from "@/lib/data/models";
import { getBrand } from "@/lib/data/brands";
import { USE_CASES, type UseCase } from "@/lib/data/usecases";
import { urls } from "@/lib/links";
import { SITE, PUBLISHER_LD } from "@/lib/site";
import { DATE_FORMATTED, BUILD_YEAR } from "@/lib/build";
import { formatEur } from "@/lib/slug";
import { CTAButton, Eyebrow, Pill } from "@/components/ui/primitives";
import { FAQBlock } from "@/components/modules/FAQBlock";
import type { BatteryModel } from "@/lib/types";

function selectPicks(uc: UseCase): BatteryModel[] {
  const live = MODELS.filter(
    (m) => m.status !== "coming-soon" && m.verdict.score > 0,
  );
  const cap = (m: BatteryModel) => m.specs.maxCapacityKwh ?? m.specs.capacityKwh;
  const sorters: Record<string, (a: BatteryModel, b: BatteryModel) => number> = {
    score: (a, b) => b.verdict.score - a.verdict.score,
    priceAsc: (a, b) => a.priceEur - b.priceEur,
    capacityDesc: (a, b) => cap(b) - cap(a),
  };
  const sortFn = sorters[uc.sortBy ?? "score"];

  let matched = live.filter(uc.match).sort(sortFn);
  if (matched.length < 3) {
    const extra = live
      .filter((m) => !matched.includes(m))
      .sort((a, b) => b.verdict.score - a.verdict.score);
    matched = [...matched, ...extra];
  }
  return matched.slice(0, 5);
}

export function UseCaseTemplate({ slugKey }: { slugKey: string }) {
  const uc = USE_CASES[slugKey];
  const picks = selectPicks(uc);
  const winner = picks[0];
  const pageUrl = `${SITE.url}/${uc.slug}`;

  const itemListLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: uc.h1,
    description: uc.description,
    numberOfItems: picks.length,
    itemListElement: picks.map((m, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${SITE.url}${urls.product(m.brandSlug, m.slug)}`,
      name: m.fullName,
    })),
  };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      { "@type": "ListItem", position: 2, name: "Beste plug-in batterij", item: `${SITE.url}${urls.bestList()}` },
      { "@type": "ListItem", position: 3, name: uc.h1, item: pageUrl },
    ],
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: uc.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: uc.h1,
    description: uc.description,
    datePublished: `${BUILD_YEAR}-01-01`,
    dateModified: new Date().toISOString().slice(0, 10),
    author: PUBLISHER_LD,
    publisher: PUBLISHER_LD,
    mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
    inLanguage: "nl-NL",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />

      {/* Breadcrumb */}
      <nav className="py-4 border-b border-[color:var(--line-subtle)]">
        <div className="shell">
          <ol className="flex items-center gap-2 text-sm text-ink-3">
            <li><Link href="/" className="hover:text-ink-1 transition-colors">Home</Link></li>
            <li className="text-ink-4">/</li>
            <li><Link href={urls.bestList()} className="hover:text-ink-1 transition-colors">Beste batterij</Link></li>
            <li className="text-ink-4">/</li>
            <li className="text-ink-2">{uc.eyebrow.split("·").pop()?.trim()}</li>
          </ol>
        </div>
      </nav>

      {/* Header */}
      <section className="py-12 md:py-16 border-b border-[color:var(--line-strong)]">
        <div className="shell max-w-4xl">
          <Eyebrow>{uc.eyebrow}</Eyebrow>
          <h1 className="display text-[clamp(30px,4.4vw,52px)] leading-[1.02] mt-3">{uc.h1}</h1>
          <p className="mt-5 text-lg text-ink-2 leading-relaxed max-w-2xl">{uc.intro}</p>
          <p className="mt-4 text-sm text-ink-3">Laatst bijgewerkt: {DATE_FORMATTED}</p>
          {winner && (
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <CTAButton href={urls.product(winner.brandSlug, winner.slug)} variant="primary">
                Onze nummer 1: {winner.name} →
              </CTAButton>
              <CTAButton href={urls.bestList()} variant="secondary">
                Volledige ranglijst
              </CTAButton>
            </div>
          )}
        </div>
      </section>

      {/* Criteria */}
      <section className="py-12 border-b border-[color:var(--line-subtle)]">
        <div className="shell max-w-4xl">
          <h2 className="text-xl font-semibold text-ink-1 mb-6">Waar we op letten</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {uc.criteria.map((c) => (
              <div key={c.label} className="rounded-xl border border-[color:var(--line-subtle)] p-5">
                <p className="font-semibold text-ink-1">{c.label}</p>
                <p className="mt-1 text-sm text-ink-2 leading-relaxed">{c.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ranked picks */}
      <section className="py-12 border-b border-[color:var(--line-subtle)]">
        <div className="shell max-w-4xl">
          <h2 className="text-xl font-semibold text-ink-1 mb-6">Onze selectie voor {BUILD_YEAR}</h2>
          <div className="flex flex-col gap-4">
            {picks.map((m, i) => {
              const brand = getBrand(m.brandSlug);
              return (
                <div
                  key={`${m.brandSlug}-${m.slug}`}
                  className="group flex flex-col sm:flex-row sm:items-center gap-4 rounded-2xl border border-[color:var(--line-subtle)] bg-[color:var(--surface-raised)] p-5 hover:border-[color:var(--volt)] transition-colors"
                >
                  <div className="flex items-center gap-4 sm:w-12 shrink-0">
                    <span className="num text-2xl font-bold text-[color:var(--volt)]">{i + 1}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 flex-wrap">
                      <Link
                        href={urls.product(m.brandSlug, m.slug)}
                        className="text-lg font-semibold text-ink-1 group-hover:text-[color:var(--volt)] transition-colors"
                      >
                        {m.fullName}
                      </Link>
                      <Pill>{m.verdict.score.toFixed(1)}/10</Pill>
                      {i === 0 && <Pill>Onze keuze</Pill>}
                    </div>
                    <p className="mt-1 text-sm text-ink-2 leading-relaxed">{uc.reason(m)}</p>
                  </div>
                  <div className="flex items-center gap-4 shrink-0">
                    {m.priceEur > 0 && (
                      <span className="text-sm font-semibold text-ink-1 whitespace-nowrap">
                        {formatEur(m.priceEur)}
                      </span>
                    )}
                    <CTAButton href={urls.product(m.brandSlug, m.slug)} variant="secondary">
                      Bekijk
                    </CTAButton>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Related use-cases */}
      <section className="py-12 border-b border-[color:var(--line-subtle)]">
        <div className="shell max-w-4xl">
          <h2 className="text-xl font-semibold text-ink-1 mb-6">Andere situaties</h2>
          <div className="flex flex-wrap gap-3">
            {uc.related.map((slugKey) => {
              const r = USE_CASES[slugKey];
              if (!r) return null;
              return (
                <Link
                  key={slugKey}
                  href={`/${r.slug}`}
                  className="rounded-full border border-[color:var(--line-subtle)] px-4 py-2 text-sm text-ink-2 hover:border-[color:var(--volt)] hover:text-ink-1 transition-colors"
                >
                  {r.h1}
                </Link>
              );
            })}
            <Link
              href={urls.compareHub()}
              className="rounded-full border border-[color:var(--line-subtle)] px-4 py-2 text-sm text-ink-2 hover:border-[color:var(--volt)] hover:text-ink-1 transition-colors"
            >
              Zelf vergelijken
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12">
        <div className="shell max-w-3xl">
          <FAQBlock faqs={uc.faqs} title="Veelgestelde vragen" />
        </div>
      </section>
    </>
  );
}
