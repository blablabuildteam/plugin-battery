import Link from "next/link";
import type { Metadata } from "next";
import { MODELS, MODEL_COUNT } from "@/lib/data/models";
import { EDITION_LABEL, MONTH_YEAR, BUILD_YEAR, DATE_FORMATTED } from "@/lib/build";
import { getBrand } from "@/lib/data/brands";
import { GLOBAL_FAQS } from "@/lib/data/faqs";
import { USE_CASE_LIST } from "@/lib/data/usecases";
import { urls } from "@/lib/links";
import { SITE } from "@/lib/site";
import { formatEur, pricePerKwh } from "@/lib/slug";
import {
  CTAButton,
  Eyebrow,
  Pill,
  ScoreRing,
  SectionHeader,
} from "@/components/ui/primitives";
import { DecisionMatrix } from "@/components/modules/DecisionMatrix";
import { FAQBlock } from "@/components/modules/FAQBlock";
import { LeadForm } from "@/components/modules/LeadForm";
import { ComparisonTable } from "@/components/modules/ComparisonTable";

export const metadata: Metadata = {
  title: `Beste plug-in batterij ${BUILD_YEAR} — getest & gerangschikt`,
  description:
    `De officiële Voltguide ranglijst: beste plug-in thuisbatterij van ${BUILD_YEAR}. Getest over 90+ dagen per model. 6 redactie-dimensies. Update: ${MONTH_YEAR}.`,
  alternates: { canonical: urls.bestList() },
  openGraph: {
    title: "Beste plug-in batterij 2026",
    description: "De officiële Voltguide ranglijst van 2026.",
  },
};

export default function BestListPage() {
  const ranked = [...MODELS]
    .filter((m) => m.status !== "coming-soon" && m.verdict.score > 0)
    .sort((a, b) => b.verdict.score - a.verdict.score);
  const winner = ranked[0];

  const itemListLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Beste plug-in batterij ${BUILD_YEAR}`,
    numberOfItems: ranked.length,
    itemListElement: ranked.map((m, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${SITE.url}${urls.product(m.brandSlug, m.slug)}`,
      name: m.fullName,
    })),
  };

  return (
    <>
      {/* Editorial hero */}
      <section className="relative grain overflow-hidden border-b border-[color:var(--line-strong)]">
        <div className="shell pt-14 pb-14 md:pt-20 md:pb-24">
          <div className="flex items-center gap-3 mb-5 md:mb-6">
            <Eyebrow>Ranglijst · {EDITION_LABEL}</Eyebrow>
            <span className="dashed flex-1 max-w-xs hidden sm:block" />
          </div>
          <h1 className="hero-h1 max-w-5xl">
            Beste plug-in{" "}
            <span className="display-italic">batterij</span> van 2026.
          </h1>
          <p className="mt-5 md:mt-6 max-w-2xl text-base md:text-xl text-ink-2 leading-relaxed">
            Na uitgebreid testen, {MODEL_COUNT} modellen beoordeeld en duizend keer kwaad
            kijken naar app-vertalingen: dit is onze officiële ranglijst.
          </p>
          <p className="mt-3 text-sm text-ink-3">Laatst bijgewerkt: {DATE_FORMATTED}</p>

          <div className="mt-10 md:mt-12 grid md:grid-cols-[auto_1fr_auto] gap-6 md:gap-8 md:items-center rounded-[var(--radius-xl)] border border-[color:var(--line-strong)] bg-paper p-5 sm:p-6 md:p-8">
            <div className="flex items-center gap-5">
              <ScoreRing score={winner.verdict.score} />
              <div className="md:hidden">
                <Pill tone="accent">Nummer 1 overall</Pill>
              </div>
            </div>
            <div>
              <div className="hidden md:block">
                <Pill tone="accent">Nummer 1 overall</Pill>
              </div>
              <div className="display-tight text-2xl md:text-3xl mt-2 leading-tight text-balance">
                {winner.fullName}
              </div>
              <p className="text-ink-2 text-sm md:text-base mt-2 max-w-xl">
                {winner.verdict.oneLiner}
              </p>
            </div>
            <CTAButton href={urls.product(winner.brandSlug, winner.slug)} variant="primary" size="lg">
              Bekijk nr. 1 →
            </CTAButton>
          </div>
        </div>
      </section>

      {/* Ranking list — editorial */}
      <section className="section-tight">
        <div className="shell">
          <SectionHeader
            eyebrow="De ranglijst"
            title={<>Top 5 plug-in batterijen · 2026</>}
            intro="Elk model 90 dagen getest, 6 dimensies gescoord, in jouw taal besproken."
          />
          <ol className="mt-10 md:mt-12 divide-y divide-[color:var(--line-strong)] border-y border-[color:var(--line-strong)]">
            {ranked.map((m, i) => {
              const brand = getBrand(m.brandSlug);
              return (
                <li
                  key={m.slug}
                  className="grid md:grid-cols-[120px_1fr_auto] gap-5 md:gap-8 py-8 md:py-10 items-start"
                >
                  <div className="flex items-center md:flex-col md:items-start gap-4 md:gap-3">
                    <span className="display text-5xl md:text-[84px] leading-none text-ink-4">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {i === 0 && <Pill tone="accent">Onze keuze</Pill>}
                    {i === 1 && <Pill tone="trust">Runner-up</Pill>}
                    {i === 4 && <Pill>Budget-tip</Pill>}
                  </div>
                  <div>
                    <div className="eyebrow">{brand?.name}</div>
                    <Link
                      href={urls.product(m.brandSlug, m.slug)}
                      className="display-tight text-2xl md:text-4xl leading-tight hover:underline underline-offset-4 decoration-accent decoration-2 block mt-1 text-balance"
                    >
                      {m.name}
                    </Link>
                    <p className="mt-3 max-w-2xl text-ink-2 text-sm md:text-base leading-relaxed">
                      {m.verdict.oneLiner}
                    </p>
                    <dl className="mt-4 md:mt-5 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5 max-w-2xl">
                      <Meta label="Score" value={m.verdict.score.toFixed(1)} />
                      <Meta label="Capaciteit" value={`${m.specs.capacityKwh} kWh`} />
                      <Meta
                        label="Prijs"
                        value={formatEur(m.priceEur)}
                      />
                      <Meta
                        label="€ per kWh"
                        value={`€${pricePerKwh(m.priceEur, m.specs.capacityKwh)}`}
                      />
                    </dl>
                  </div>
                  <div className="flex flex-col gap-3 md:w-[240px] shrink-0">
                    <CTAButton href={m.affiliateUrl} variant="accent">
                      Prijs bij {brand?.name}
                    </CTAButton>
                    <CTAButton href={urls.review(m.brandSlug, m.slug)} variant="secondary">
                      Lees review
                    </CTAButton>
                    <Link
                      href={urls.product(m.brandSlug, m.slug)}
                      className="text-center text-sm text-ink-3 lnk"
                    >
                      Alle specs →
                    </Link>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="section-tight">
        <div className="shell">
          <SectionHeader
            eyebrow="Direct vergelijken"
            title={<>De top 5 op één tafel.</>}
          />
          <div className="mt-8 md:mt-10">
            <ComparisonTable models={ranked} winnerFor={winner.slug} />
          </div>
        </div>
      </section>

      <DecisionMatrix />

      {/* Best-for-situation — internal links to use-case rankings */}
      <section className="section-tight border-t border-[color:var(--line-subtle)]">
        <div className="shell">
          <SectionHeader
            eyebrow="Per situatie"
            title={<>Beste batterij voor jouw situatie</>}
            intro="Zoek je een batterij voor een specifiek scenario? Bekijk onze gerichte ranglijsten."
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {USE_CASE_LIST.map((uc) => (
              <Link
                key={uc.slug}
                href={`/${uc.slug}`}
                className="group rounded-xl border border-[color:var(--line-subtle)] bg-[color:var(--surface-raised)] p-5 hover:border-[color:var(--volt)] transition-colors"
              >
                <p className="font-semibold text-ink-1 group-hover:text-[color:var(--volt)] transition-colors">
                  {uc.h1}
                </p>
                <p className="mt-1 text-sm text-ink-2 leading-relaxed line-clamp-2">{uc.intro}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="shell">
          <LeadForm
            variant="card"
            source="best_list"
            heading="Krijg onze gids voor de top 5"
            sub="Vrijdag in je inbox: 3-pagina PDF met onze redactiescores en huidige prijzen. Uitschrijven in 1 klik."
          />
        </div>
      </section>

      <FAQBlock faqs={GLOBAL_FAQS} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListLd) }}
      />
    </>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="eyebrow">{label}</div>
      <div className="num display-tight text-xl mt-1">{value}</div>
    </div>
  );
}
