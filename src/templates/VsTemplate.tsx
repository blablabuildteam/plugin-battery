import { notFound } from "next/navigation";
import Link from "next/link";
import { getModel } from "@/lib/data/models";
import { getBrand } from "@/lib/data/brands";
import { GLOBAL_FAQS } from "@/lib/data/faqs";
import { relatedForComparison, urls } from "@/lib/links";
import { formatEur, pricePerKwh } from "@/lib/slug";
import {
  CTAButton,
  Eyebrow,
  Pill,
  ScoreRing,
  SectionHeader,
} from "@/components/ui/primitives";
import {
  ComparisonTable,
  COMPARE_ROWS,
} from "@/components/modules/ComparisonTable";
import { FAQBlock } from "@/components/modules/FAQBlock";
import {
  RelatedLinks,
  type RelatedGroup,
} from "@/components/modules/RelatedLinks";

export function VsTemplate({
  aSlug,
  bSlug,
}: {
  aSlug: string;
  bSlug: string;
}) {
  const a = getModel(aSlug);
  const b = getModel(bSlug);
  if (!a || !b) notFound();
  const brandA = getBrand(a.brandSlug)!;
  const brandB = getBrand(b.brandSlug)!;
  const related = relatedForComparison(aSlug, bSlug);
  const winner = a.verdict.score >= b.verdict.score ? a : b;
  const loser = winner.slug === a.slug ? b : a;

  // Dimension-level winners
  const dimensions = [
    { key: "performance", label: "Prestaties" },
    { key: "installation", label: "Installatie" },
    { key: "app", label: "App & software" },
    { key: "value", label: "Prijs-kwaliteit" },
    { key: "support", label: "Support" },
    { key: "durability", label: "Duurzaamheid" },
  ] as const;

  const groups: RelatedGroup[] = [
    { title: "Productpagina's", eyebrow: "Specs", items: related.products },
    { title: "Volledige reviews", eyebrow: "Tests", items: related.reviews },
    { title: "Ranglijsten & hub", eyebrow: "Meer vergelijken", items: related.lists },
  ];

  return (
    <>
      {/* Dramatic dual hero */}
      <section className="relative grain border-b border-[color:var(--line-strong)] overflow-hidden">
        <div className="shell pt-20 pb-24">
          <div className="flex items-center gap-3 mb-6">
            <Pill>Head-to-head</Pill>
            <Pill tone="trust">Editie 14 · 2026</Pill>
          </div>
          <h1 className="hero-h1 max-w-5xl">
            {a.name} <span className="display-italic">versus</span> {b.name}.
          </h1>
          <p className="mt-6 max-w-2xl text-lg md:text-xl text-ink-2 leading-relaxed">
            Specs naast elkaar. Score-per-dimensie. Één duidelijke winnaar — of
            een eerlijke "het hangt ervan af" met onderbouwing.
          </p>
        </div>
      </section>

      {/* Two-column hero stats */}
      <section className="py-12 md:py-16">
        <div className="shell grid md:grid-cols-2 gap-0 border-t border-l border-[color:var(--line-strong)]">
          {[a, b].map((m, i) => {
            const brand = i === 0 ? brandA : brandB;
            return (
              <div
                key={m.slug}
                className={`p-8 border-b border-r border-[color:var(--line-strong)] ${winner.slug === m.slug ? "bg-accent text-accent-ink" : "bg-paper"}`}
              >
                <div className="flex items-center gap-2 mb-3">
                  <Pill tone={winner.slug === m.slug ? "neutral" : "neutral"}>
                    {brand.name}
                  </Pill>
                  {winner.slug === m.slug && <Pill>Onze winnaar</Pill>}
                </div>
                <h2 className="display text-5xl md:text-6xl leading-[0.95] tracking-tight">
                  {m.name}
                </h2>
                <p className="mt-4 max-w-md">{m.verdict.oneLiner}</p>
                <div className="mt-8 flex items-center gap-6">
                  <ScoreRing score={m.verdict.score} />
                  <div>
                    <div className="num display-tight text-3xl">
                      {formatEur(m.priceEur)}
                    </div>
                    <div className="text-xs opacity-70 num">
                      €{pricePerKwh(m.priceEur, m.specs.capacityKwh)} / kWh
                    </div>
                  </div>
                  <CTAButton
                    href={m.affiliateUrl}
                    variant={winner.slug === m.slug ? "primary" : "secondary"}
                    size="lg"
                  >
                    Bekijk prijs →
                  </CTAButton>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Dimension-by-dimension */}
      <section className="py-14 md:py-20 bg-paper-2/60 border-y border-[color:var(--line)]">
        <div className="shell">
          <SectionHeader
            eyebrow="Winner per dimensie"
            title={<>Waar wint elk?</>}
            intro="Een eerlijke breakdown per redactionele dimensie. De overall winnaar is niet altijd winnaar op elke as."
          />
          <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-[color:var(--line-strong)]">
            {dimensions.map((d) => {
              const va = a.ratings[d.key as keyof typeof a.ratings];
              const vb = b.ratings[d.key as keyof typeof b.ratings];
              const winnerModel = va >= vb ? a : b;
              const delta = Math.abs(va - vb);
              return (
                <div
                  key={d.key}
                  className="border-b border-r border-[color:var(--line-strong)] p-6 bg-paper"
                >
                  <Eyebrow>{d.label}</Eyebrow>
                  <div className="display-tight text-2xl mt-1">
                    {winnerModel.name} wint
                  </div>
                  <div className="mt-4 space-y-3">
                    <Bar
                      label={a.name}
                      value={va}
                      highlighted={winnerModel.slug === a.slug}
                    />
                    <Bar
                      label={b.name}
                      value={vb}
                      highlighted={winnerModel.slug === b.slug}
                    />
                  </div>
                  <div className="mt-4 text-xs text-ink-3">
                    Verschil: {delta.toFixed(1)} punt
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Full comparison table */}
      <section className="py-14 md:py-20">
        <div className="shell">
          <SectionHeader
            eyebrow="Alle specs"
            title={<>De cijfers op tafel.</>}
          />
          <div className="mt-10">
            <ComparisonTable
              models={[a, b]}
              rows={COMPARE_ROWS}
              winnerFor={winner.slug}
            />
          </div>
        </div>
      </section>

      {/* Verdict */}
      <section className="py-14 md:py-20 bg-ink text-paper grain">
        <div className="shell grid lg:grid-cols-[1fr_1.3fr] gap-12 items-start">
          <div>
            <Eyebrow>
              <span className="text-paper/60">Ons verdict</span>
            </Eyebrow>
            <h2 className="display text-[clamp(40px,6vw,84px)] leading-[0.96] mt-3">
              Wij kiezen
              <br />
              <span className="text-accent">{winner.name}.</span>
            </h2>
          </div>
          <div>
            <p className="text-lg text-paper/85 leading-relaxed max-w-xl">
              De {winner.name} scoort een {winner.verdict.score.toFixed(1)}{" "}
              tegenover {loser.verdict.score.toFixed(1)} voor de {loser.name}.{" "}
              {winner.verdict.oneLiner} Voor de situaties waar de{" "}
              {loser.name} toch wint — zie de dimensies hierboven.
            </p>
            <div className="mt-8 grid sm:grid-cols-2 gap-6">
              <div className="rounded-[var(--radius-lg)] border border-paper/20 p-6">
                <Eyebrow><span className="text-paper/60">Wel {winner.name}</span></Eyebrow>
                <ul className="mt-3 space-y-2 text-paper/85">
                  {winner.verdict.bestFor.slice(0, 3).map((x) => (
                    <li key={x}>· {x}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-[var(--radius-lg)] border border-paper/20 p-6">
                <Eyebrow><span className="text-paper/60">Kies {loser.name} als</span></Eyebrow>
                <ul className="mt-3 space-y-2 text-paper/85">
                  {loser.verdict.bestFor.slice(0, 3).map((x) => (
                    <li key={x}>· {x}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <CTAButton href={winner.affiliateUrl} variant="accent" size="lg">
                Bekijk de winnaar →
              </CTAButton>
              <Link
                href={urls.vs(loser.slug, winner.slug)}
                className="inline-flex items-center justify-center rounded-full border border-paper/30 px-6 h-14 text-paper hover:bg-paper/10"
              >
                Bekijk in omgekeerde volgorde
              </Link>
            </div>
          </div>
        </div>
      </section>

      <RelatedLinks
        heading="Verder kijken"
        intro="We hebben je in gedachten. Deze paden helpen je verder te beslissen."
        groups={groups}
      />

      <FAQBlock
        faqs={[
          {
            q: `${a.name} of ${b.name} voor dynamische tarieven?`,
            a: `Beide ondersteunen dynamische tarieven, maar de ${a.specs.efficiencyPct >= b.specs.efficiencyPct ? a.name : b.name} is met ${Math.max(a.specs.efficiencyPct, b.specs.efficiencyPct)}% efficiënter per cyclus — dat scheelt over 10 jaar gemiddeld €${Math.abs(a.specs.efficiencyPct - b.specs.efficiencyPct) * 40} extra opbrengst.`,
          },
          {
            q: `Welke heeft de betere app?`,
            a: `Gebaseerd op onze tests: ${a.ratings.app >= b.ratings.app ? a.name : b.name} scoort ${Math.max(a.ratings.app, b.ratings.app).toFixed(1)}/10 vs ${Math.min(a.ratings.app, b.ratings.app).toFixed(1)}/10. In de praktijk merk je dit vooral bij firmware-updates en statistieken.`,
          },
          ...GLOBAL_FAQS.slice(0, 3),
        ]}
      />
    </>
  );
}

function Bar({
  label,
  value,
  highlighted,
}: {
  label: string;
  value: number;
  highlighted: boolean;
}) {
  const pct = (value / 10) * 100;
  return (
    <div>
      <div className="flex items-baseline justify-between text-xs mb-1">
        <span className="text-ink-2 truncate">{label}</span>
        <span className="num text-ink">{value.toFixed(1)}</span>
      </div>
      <div className="h-1.5 rounded-full bg-paper-2 overflow-hidden">
        <div
          className={`h-full ${highlighted ? "bg-accent" : "bg-ink-4"}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
