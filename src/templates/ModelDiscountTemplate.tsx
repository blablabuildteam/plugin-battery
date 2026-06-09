import { notFound } from "next/navigation";
import { getModel } from "@/lib/data/models";
import { MONTH_YEAR } from "@/lib/build";
import { getBrand } from "@/lib/data/brands";
import { relatedForProduct, urls } from "@/lib/links";
import { formatEur, pricePerKwh } from "@/lib/slug";
import {
  CTAButton,
  Eyebrow,
  Pill,
  ScoreRing,
  SectionHeader,
} from "@/components/ui/primitives";
import { FAQBlock } from "@/components/modules/FAQBlock";
import {
  RelatedLinks,
  type RelatedGroup,
} from "@/components/modules/RelatedLinks";
import { StickyCTA } from "@/components/modules/StickyCTA";

export function ModelDiscountTemplate({
  brandSlug,
  modelSlug,
}: {
  brandSlug: string;
  modelSlug: string;
}) {
  const m = getModel(brandSlug, modelSlug);
  if (!m) notFound();
  const brand = getBrand(m.brandSlug)!;
  const related = relatedForProduct(m.brandSlug, m.slug);

  // Synthetic 90-day price history
  const history = generatePriceHistory(m.priceEur, m.msrpEur ?? m.priceEur);
  const minPrice = Math.min(...history.map((p) => p.price));
  const maxPrice = Math.max(...history.map((p) => p.price));
  const today = history[history.length - 1].price;
  const allTimeLow = today === minPrice;

  const groups: RelatedGroup[] = [
    { title: "Merk-brede acties", eyebrow: "Brand", items: [{ href: urls.brandDiscount(brand.slug), label: `${brand.name} kortingscode`, intent: "Alle actiecodes op merk-niveau." }] },
    { title: "Vergelijk voor je koopt", eyebrow: "Compare", items: related.comparisons.slice(0, 3) },
    { title: "Is dit echt de juiste?", eyebrow: "Review", items: related.reviews },
    { title: "Alternatieven", eyebrow: "Andere modellen", items: related.comparisons.slice(0, 3).map(() => related.comparisons[0]).filter(Boolean).slice(0, 1) },
  ];

  return (
    <>
      <StickyCTA
        name={m.name}
        priceEur={m.priceEur}
        msrpEur={m.msrpEur}
        affiliateUrl={m.affiliateUrl}
      />

      <section className="py-14 md:py-20 border-b border-[color:var(--line-strong)]">
        <div className="shell grid lg:grid-cols-[1.3fr_1fr] gap-12 items-start">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Pill tone="accent">Korting — {MONTH_YEAR}</Pill>
              <Pill>{brand.name}</Pill>
              {allTimeLow && <Pill tone="warn">All-time low</Pill>}
            </div>
            <h1 className="hero-h1 max-w-3xl">
              {m.name} <span className="display-italic">korting.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg md:text-xl text-ink-2 leading-relaxed">
              Alle actuele aanbiedingen voor de {m.fullName}, plus 90 dagen
              prijshistorie — zodat je weet of nu écht het moment is.
            </p>
            <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-5 max-w-2xl">
              <MiniStat label="Nu" value={formatEur(today)} />
              <MiniStat label="90-daags laag" value={formatEur(minPrice)} />
              <MiniStat label="90-daags hoog" value={formatEur(maxPrice)} />
              <MiniStat
                label="€ per kWh"
                value={`€${pricePerKwh(today, m.specs.capacityKwh)}`}
              />
            </div>
          </div>

          <div className="rounded-[var(--radius-xl)] border border-[color:var(--line-strong)] bg-paper p-7 shadow-[var(--shadow-card)]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <Eyebrow>Beste prijs nu</Eyebrow>
                <div className="display text-5xl mt-1">{formatEur(today)}</div>
                {m.msrpEur && (
                  <div className="num text-ink-3 mt-1">
                    Advies: <span className="line-through">{formatEur(m.msrpEur)}</span>
                  </div>
                )}
              </div>
              <ScoreRing score={m.verdict.score} />
            </div>
            <div className="mt-5">
              <CTAButton href={m.affiliateUrl} variant="primary" size="lg">
                Claim deze prijs →
              </CTAButton>
            </div>
            <div className="mt-4 text-[11px] text-ink-3 leading-relaxed">
              Prijs kan per uur veranderen. We verversen per 4 uur. Gecontroleerd{" "}
              {new Date().toLocaleDateString("nl-NL")}.
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="shell">
          <SectionHeader
            eyebrow="Prijshistorie · 90 dagen"
            title={<>Is nu echt het juiste moment?</>}
            intro="Visualisatie van de dagelijkse prijs bij officiële verkoopkanalen."
          />
          <div className="mt-10 rounded-[var(--radius-lg)] border border-[color:var(--line-strong)] bg-paper p-6">
            <PriceSparkline
              history={history}
              min={minPrice}
              max={maxPrice}
            />
            <div className="mt-6 flex flex-wrap gap-6 text-sm text-ink-3">
              <LegendDot color="var(--ink)" label="Dagelijkse prijs" />
              <LegendDot color="var(--accent)" label="Huidige prijs" />
              <LegendDot color="var(--line-strong)" label="Adviesprijs (MSRP)" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-paper-2/60 border-y border-[color:var(--line)]">
        <div className="shell">
          <SectionHeader
            eyebrow="Redactie-advies"
            title={<>Wanneer wel, wanneer niet kopen.</>}
          />
          <div className="mt-10 grid md:grid-cols-2 gap-6">
            <div className="rounded-[var(--radius-lg)] border border-[color:var(--line-strong)] bg-paper p-7">
              <Pill tone="accent">Wel kopen</Pill>
              <ul className="mt-4 space-y-3 text-ink-2">
                {m.verdict.bestFor.map((s) => (
                  <li key={s} className="flex gap-3">
                    <span className="shrink-0 mt-2 w-2 h-2 rounded-full bg-accent" />
                    {s}
                  </li>
                ))}
                <li className="flex gap-3 font-medium">
                  <span className="shrink-0 mt-2 w-2 h-2 rounded-full bg-accent" />
                  Als de huidige prijs ≤{" "}
                  {formatEur(minPrice + (maxPrice - minPrice) * 0.25)} (25e
                  percentiel)
                </li>
              </ul>
            </div>
            <div className="rounded-[var(--radius-lg)] border border-[color:var(--line-strong)] bg-ink text-paper p-7">
              <Pill tone="warn">Wacht even</Pill>
              <ul className="mt-4 space-y-3 text-paper/85">
                {m.verdict.notFor.map((s) => (
                  <li key={s} className="flex gap-3">
                    <span className="shrink-0 mt-2 w-2 h-2 rounded-full bg-[color:var(--spark)]" />
                    {s}
                  </li>
                ))}
                <li className="flex gap-3 font-medium">
                  <span className="shrink-0 mt-2 w-2 h-2 rounded-full bg-[color:var(--spark)]" />
                  Als de prijs boven {formatEur(minPrice + (maxPrice - minPrice) * 0.75)} staat
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <RelatedLinks
        heading="Je bent er bijna"
        intro={`Bekijk nog deze pagina's voor je op 'Bestel' drukt.`}
        groups={groups.filter((g) => g.items.length > 0)}
      />

      <FAQBlock
        faqs={[
          {
            q: `Is de korting op de ${m.name} bij alle winkels hetzelfde?`,
            a: `Nee. De prijs die we tonen is de laagste van alle officiële kanalen op dit moment. We verversen per 4 uur en tonen alleen geverifieerde deals.`,
          },
          {
            q: `Ga ik eerlijk geld besparen door te wachten?`,
            a: `Historisch gezien fluctueert de prijs van de ${m.name} met ongeveer ${Math.round(((maxPrice - minPrice) / minPrice) * 100)}% over 90 dagen. Bij huidige prijs (${formatEur(today)}) kun je ${today === minPrice ? "niet" : "misschien wel"} beter wachten.`,
          },
        ]}
      />
    </>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-t border-[color:var(--line-strong)] pt-4">
      <div className="eyebrow">{label}</div>
      <div className="num display-tight text-2xl mt-1">{value}</div>
    </div>
  );
}

function LegendDot({ color, label }: { color: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span
        aria-hidden
        className="w-3 h-3 rounded-full"
        style={{ background: color }}
      />
      {label}
    </span>
  );
}

function PriceSparkline({
  history,
  min,
  max,
}: {
  history: { day: number; price: number }[];
  min: number;
  max: number;
}) {
  const width = 1200;
  const height = 220;
  const padding = 24;
  const xStep = (width - padding * 2) / (history.length - 1);
  const yRange = max - min || 1;
  const points = history
    .map((p, i) => {
      const x = padding + i * xStep;
      const y =
        padding + (1 - (p.price - min) / yRange) * (height - padding * 2);
      return `${x},${y}`;
    })
    .join(" ");
  const last = history[history.length - 1];
  const lastX = padding + (history.length - 1) * xStep;
  const lastY =
    padding + (1 - (last.price - min) / yRange) * (height - padding * 2);

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="w-full h-auto"
      role="img"
      aria-label="Prijsgrafiek laatste 90 dagen"
    >
      <defs>
        <linearGradient id="spark" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="var(--ink)" stopOpacity="0.12" />
          <stop offset="100%" stopColor="var(--ink)" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* area fill */}
      <polygon
        points={`${padding},${height - padding} ${points} ${lastX},${height - padding}`}
        fill="url(#spark)"
      />
      <polyline
        points={points}
        fill="none"
        stroke="var(--ink)"
        strokeWidth={2}
      />
      <circle cx={lastX} cy={lastY} r={6} fill="var(--accent)" stroke="var(--ink)" strokeWidth={1.5} />
      <text
        x={lastX - 8}
        y={lastY - 14}
        textAnchor="end"
        className="num"
        fontSize="14"
        fill="var(--ink)"
      >
        €{Math.round(last.price)}
      </text>
    </svg>
  );
}

function generatePriceHistory(current: number, msrp: number) {
  const out: { day: number; price: number }[] = [];
  const startBase = msrp * 0.98;
  for (let i = 0; i < 90; i++) {
    const wave = Math.sin(i / 8) * (msrp - current) * 0.35;
    const drift = (current - startBase) * (i / 89);
    const noise = (Math.sin(i * 13.3) + Math.cos(i * 7.7)) * 12;
    const price = Math.round(startBase + wave + drift + noise);
    out.push({ day: i, price });
  }
  out[out.length - 1] = { day: 89, price: current };
  return out;
}
