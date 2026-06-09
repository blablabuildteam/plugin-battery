import { notFound } from "next/navigation";
import Link from "next/link";
import { EDITION, BUILD_YEAR } from "@/lib/build";
import { getModelsByBrand } from "@/lib/data/models";
import { getBrand } from "@/lib/data/brands";
import { GLOBAL_FAQS } from "@/lib/data/faqs";
import { relatedForComparison, urls } from "@/lib/links";
import { formatEur } from "@/lib/slug";
import {
  CTAButton,
  Eyebrow,
  Pill,
  SectionHeader,
} from "@/components/ui/primitives";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { ModelCard } from "@/components/modules/ModelCard";
import { FAQBlock } from "@/components/modules/FAQBlock";
import { RelatedLinks, type RelatedGroup } from "@/components/modules/RelatedLinks";

export function VsTemplate({
  brandSlugA,
  brandSlugB,
}: {
  brandSlugA: string;
  brandSlugB: string;
}) {
  const brandA = getBrand(brandSlugA);
  const brandB = getBrand(brandSlugB);
  if (!brandA || !brandB) notFound();

  const related = relatedForComparison(brandSlugA, brandSlugB);
  const modelsA = getModelsByBrand(brandSlugA).filter((m) => m.status !== "coming-soon");
  const modelsB = getModelsByBrand(brandSlugB).filter((m) => m.status !== "coming-soon");

  // Pick top models (best score)
  const topA = modelsA.sort((a, b) => b.verdict.score - a.verdict.score)[0];
  const topB = modelsB.sort((a, b) => b.verdict.score - a.verdict.score)[0];

  const winnerBrand =
    (brandA.supportRating + brandA.appRating) >= (brandB.supportRating + brandB.appRating)
      ? brandA
      : brandB;
  const loserBrand = winnerBrand.slug === brandA.slug ? brandB : brandA;

  const dimensions: { key: keyof typeof brandA; label: string }[] = [
    { key: "supportRating", label: "Support" },
    { key: "appRating", label: "App & software" },
    { key: "warrantyYears", label: "Garantie (jaar)" },
  ];

  const groups: RelatedGroup[] = [
    {
      title: `${brandA.name} — alle modellen`,
      eyebrow: brandA.name,
      items: related.brands.filter((x) => x.href.includes(brandA.slug)),
    },
    {
      title: `${brandB.name} — alle modellen`,
      eyebrow: brandB.name,
      items: related.brands.filter((x) => x.href.includes(brandB.slug)),
    },
    { title: "Vergelijkbare zoektermen", eyebrow: "Meer vergelijken", items: related.lists },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative grain border-b border-[color:var(--line-strong)] overflow-hidden">
        <div className="shell pt-20 pb-24">
          <div className="flex items-center gap-3 mb-6">
            <Pill>Head-to-head</Pill>
            <Pill tone="trust">Editie {EDITION} · {BUILD_YEAR}</Pill>
          </div>
          <div className="flex items-center gap-4 mb-6">
            <BrandLogo brand={brandA} size="xl" />
            <span className="display-tight text-4xl text-ink-3">vs</span>
            <BrandLogo brand={brandB} size="xl" />
          </div>
          <h1 className="hero-h1 max-w-5xl">
            {brandA.name} <span className="display-italic">versus</span> {brandB.name}.
          </h1>
          <p className="mt-6 max-w-2xl text-lg md:text-xl text-ink-2 leading-relaxed">
            Merkvergelijking: support, app, garantie en modellenaanbod naast elkaar. Één duidelijke
            winnaar — of een eerlijke "het hangt ervan af".
          </p>
        </div>
      </section>

      {/* Two-column brand stats */}
      <section className="py-12 md:py-16">
        <div className="shell grid md:grid-cols-2 gap-0 border-t border-l border-[color:var(--line-strong)]">
          {[brandA, brandB].map((brand) => {
            const isWinner = brand.slug === winnerBrand.slug;
            return (
              <div
                key={brand.slug}
                className={`p-8 border-b border-r border-[color:var(--line-strong)] ${isWinner ? "bg-accent text-accent-ink" : "bg-paper"}`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <BrandLogo brand={brand} size="lg" />
                  <div className="flex flex-wrap gap-2">
                    <Pill tone="neutral">{brand.country}</Pill>
                    {isWinner && <Pill>Onze keus</Pill>}
                  </div>
                </div>
                <h2 className="display-tight text-4xl md:text-5xl leading-tight">{brand.name}</h2>
                <p className="mt-3 text-sm leading-relaxed opacity-90 max-w-md">{brand.tagline}</p>
                <dl className="mt-6 grid grid-cols-3 gap-4">
                  <BrandStat label="Support" value={brand.supportRating.toFixed(1)} suffix="/10" />
                  <BrandStat label="App" value={brand.appRating.toFixed(1)} suffix="/10" />
                  <BrandStat label="Garantie" value={`${brand.warrantyYears}`} suffix="jr" />
                </dl>
                {brand.discountCode && (
                  <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-paper/20 border border-paper/30 px-4 py-2 text-sm">
                    Code: <strong>{brand.discountCode.code}</strong>
                    <span className="text-xs opacity-70">· {brand.discountCode.value}</span>
                  </div>
                )}
                <div className="mt-6">
                  <CTAButton
                    href={urls.brand(brand.slug)}
                    variant={isWinner ? "primary" : "secondary"}
                    size="lg"
                  >
                    Bekijk {brand.name} modellen →
                  </CTAButton>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Dimension comparison */}
      <section className="py-14 md:py-20 bg-paper-2/60 border-y border-[color:var(--line)]">
        <div className="shell">
          <SectionHeader
            eyebrow="Dimensie-analyse"
            title={<>Waar wint elk merk?</>}
            intro="Objectieve vergelijking op de meest impactvolle aspecten voor de koper."
          />
          <div className="mt-10 grid md:grid-cols-3 gap-0 border-t border-l border-[color:var(--line-strong)]">
            {dimensions.map((d) => {
              const va = Number(brandA[d.key as keyof typeof brandA] ?? 0);
              const vb = Number(brandB[d.key as keyof typeof brandB] ?? 0);
              const winner = va >= vb ? brandA : brandB;
              return (
                <div
                  key={String(d.key)}
                  className="border-b border-r border-[color:var(--line-strong)] p-6 bg-paper"
                >
                  <Eyebrow>{d.label}</Eyebrow>
                  <div className="display-tight text-xl mt-1">{winner.name} wint</div>
                  <div className="mt-4 space-y-3">
                    <DimBar label={brandA.name} value={va} max={d.key === "warrantyYears" ? 15 : 10} highlighted={brandA.slug === winner.slug} />
                    <DimBar label={brandB.name} value={vb} max={d.key === "warrantyYears" ? 15 : 10} highlighted={brandB.slug === winner.slug} />
                  </div>
                  <div className="mt-3 text-xs text-ink-3">
                    {brandA.name}: {va} · {brandB.name}: {vb}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Top model picks */}
      {(topA || topB) && (
        <section className="py-14 md:py-20">
          <div className="shell">
            <SectionHeader
              eyebrow="Beste model per merk"
              title={<>Concrete keuze per merk.</>}
              intro="Ons best beoordeelde model van elk merk op basis van onze redactie-testen."
            />
            <div className="mt-10 grid md:grid-cols-2 gap-6">
              {topA && <ModelCard model={topA} showImage emphasis="Beste van merknaam" />}
              {topB && <ModelCard model={topB} showImage emphasis="Beste van merknaam" />}
            </div>
          </div>
        </section>
      )}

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
              <span className="text-accent">{winnerBrand.name}.</span>
            </h2>
          </div>
          <div>
            <p className="text-lg text-paper/85 leading-relaxed max-w-xl">
              {winnerBrand.tagline}. Voor de situaties waar {loserBrand.name} toch beter past
              — zie de dimensies hierboven.
            </p>
            <div className="mt-8 grid sm:grid-cols-2 gap-6">
              <div className="rounded-[var(--radius-lg)] border border-paper/20 p-6">
                <Eyebrow><span className="text-paper/60">Kies {winnerBrand.name}</span></Eyebrow>
                <ul className="mt-3 space-y-2 text-paper/85">
                  {winnerBrand.strengths.slice(0, 3).map((x) => (
                    <li key={x}>· {x}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-[var(--radius-lg)] border border-paper/20 p-6">
                <Eyebrow><span className="text-paper/60">Kies {loserBrand.name}</span></Eyebrow>
                <ul className="mt-3 space-y-2 text-paper/85">
                  {loserBrand.strengths.slice(0, 3).map((x) => (
                    <li key={x}>· {x}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <CTAButton href={urls.brand(winnerBrand.slug)} variant="accent" size="lg">
                Bekijk {winnerBrand.name} modellen →
              </CTAButton>
              <Link
                href={urls.vs(brandSlugB, brandSlugA)}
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
        intro="We hebben je in gedachten. Volgende stappen."
        groups={groups.filter((g) => g.items.length > 0)}
      />

      <FAQBlock
        faqs={[
          {
            q: `${brandA.name} of ${brandB.name} voor dynamische tarieven?`,
            a: `Bekijk het overzicht van ${brandA.name} en ${brandB.name} voor de meest recente informatie over P1-compatibiliteit en dynamische tarieven.`,
          },
          {
            q: `Welk merk biedt de beste garantie?`,
            a: `${winnerBrand.warrantyYears >= loserBrand.warrantyYears ? winnerBrand.name : loserBrand.name} biedt ${Math.max(winnerBrand.warrantyYears, loserBrand.warrantyYears)} jaar garantie. Dit is een van de langste op de markt.`,
          },
          ...GLOBAL_FAQS.slice(0, 2),
        ]}
      />
    </>
  );
}

function BrandStat({
  label,
  value,
  suffix,
}: {
  label: string;
  value: string;
  suffix?: string;
}) {
  return (
    <div>
      <div className="eyebrow text-[10px] opacity-70">{label}</div>
      <div className="flex items-baseline gap-1 mt-1">
        <span className="num display-tight text-2xl">{value}</span>
        {suffix && <span className="text-xs opacity-60">{suffix}</span>}
      </div>
    </div>
  );
}

function DimBar({
  label,
  value,
  max = 10,
  highlighted,
}: {
  label: string;
  value: number;
  max?: number;
  highlighted: boolean;
}) {
  const pct = (value / max) * 100;
  return (
    <div>
      <div className="flex items-baseline justify-between text-xs mb-1">
        <span className="text-ink-2 truncate">{label}</span>
        <span className="num text-ink">{value}</span>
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
