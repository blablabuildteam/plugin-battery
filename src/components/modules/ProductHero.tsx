import type { BatteryModel } from "@/lib/types";
import { getBrand } from "@/lib/data/brands";
import { formatEur, pricePerKwh } from "@/lib/slug";
import { CTAButton, Pill, ScoreRing } from "@/components/ui/primitives";
import { urls } from "@/lib/links";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { ModelImage } from "@/components/ui/ModelImage";
import Link from "next/link";

export function ProductHero({ model }: { model: BatteryModel }) {
  const brand = getBrand(model.brandSlug)!;
  const discount =
    model.msrpEur && model.msrpEur > model.priceEur
      ? Math.round(((model.msrpEur - model.priceEur) / model.msrpEur) * 100)
      : 0;

  return (
    <section className="relative grain pt-8 pb-14 md:pt-10 md:pb-20 bg-paper-2/50 border-b border-[color:var(--line)]">
      <div className="shell">
        <nav
          aria-label="Kruimelpad"
          className="text-xs text-ink-3 mb-8 md:mb-10 rise rise-1 overflow-x-auto whitespace-nowrap"
        >
          <Link href="/" className="hover:text-ink">
            Voltguide
          </Link>
          <span className="mx-2">/</span>
          <Link href={urls.allProducts()} className="hover:text-ink">
            Plug-in batterijen
          </Link>
          <span className="mx-2">/</span>
          <Link href={urls.brand(brand.slug)} className="hover:text-ink">
            {brand.name}
          </Link>
          <span className="mx-2">/</span>
          <span className="text-ink">{model.name}</span>
        </nav>

        <div className="grid lg:grid-cols-[1.4fr_1fr] gap-8 lg:gap-12 items-start">
          <div>
            <div className="flex flex-wrap items-center gap-3 mb-5 md:mb-6 rise rise-1">
              <Link
                href={urls.brand(brand.slug)}
                className="flex items-center gap-2 rounded-full border border-[color:var(--line-strong)] bg-paper pl-1.5 pr-3 py-1 hover:bg-paper-2 transition-colors"
              >
                <BrandLogo brand={brand} size="md" />
                <span className="text-[11px] tracking-[0.14em] uppercase text-ink-2">
                  {brand.name}
                </span>
              </Link>
              <Pill tone="accent">{model.hero.eyebrow}</Pill>
              <Pill>{model.specs.capacityKwh} kWh</Pill>
              <Pill>{model.specs.chemistry}</Pill>
            </div>
            <h1 className="hero-h1-tight rise rise-2">{model.hero.heading}</h1>
            <p className="mt-5 md:mt-6 max-w-xl text-base md:text-lg text-ink-2 leading-relaxed rise rise-3">
              {model.hero.blurb}
            </p>

            <div className="mt-8 md:mt-10 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 rise rise-4">
              <HeroStat
                label="Capaciteit"
                value={`${model.specs.capacityKwh} kWh`}
              />
              <HeroStat
                label="Uitbreiding"
                value={
                  model.specs.expandable
                    ? `${model.specs.maxCapacityKwh} kWh`
                    : "—"
                }
              />
              <HeroStat
                label="Cycli"
                value={`${((model.specs.warrantyCycles ?? model.specs.cycleLife ?? 0) / 1000).toFixed(1)}k`}
              />
              <HeroStat
                label="Garantie"
                value={`${model.specs.warrantyYears} jr`}
              />
            </div>
          </div>

          <aside className="lg:sticky lg:top-24 rise rise-5">
            <div className="rounded-[var(--radius-xl)] border border-[color:var(--line-strong)] bg-paper overflow-hidden shadow-[var(--shadow-card)]">
              <ModelImage
                model={model}
                brand={brand}
                aspect="4/3"
                rounded={false}
                priority
                className="!border-0 !border-b !rounded-none"
              />

              <div className="p-5 sm:p-6 md:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="eyebrow mb-2">Actuele prijs</div>
                    <div className="flex items-baseline gap-3 flex-wrap">
                      <span className="display-tight text-4xl md:text-5xl">
                        {formatEur(model.priceEur)}
                      </span>
                      {model.msrpEur && (
                        <span className="num text-ink-3 line-through text-base md:text-lg">
                          {formatEur(model.msrpEur)}
                        </span>
                      )}
                    </div>
                    <div className="text-sm text-ink-3 mt-1 num">
                      €
                      {pricePerKwh(model.priceEur, model.specs.capacityKwh)}{" "}
                      per kWh · incl. BTW
                    </div>
                  </div>
                  <ScoreRing score={model.verdict.score} />
                </div>

                {discount > 0 && (
                  <div className="mt-5 flex items-center gap-2 rounded-full bg-accent/20 border border-accent px-3 py-2 text-sm">
                    <span className="w-2 h-2 rounded-full bg-accent shrink-0" />
                    <span className="min-w-0">
                      Bespaar{" "}
                      {formatEur((model.msrpEur ?? 0) - model.priceEur)} (
                      {discount}%)
                    </span>
                  </div>
                )}

                <div className="mt-6 flex flex-col gap-3">
                  <CTAButton
                    href={model.affiliateUrl}
                    variant="primary"
                    size="lg"
                  >
                    Bekijk bij {brand.name} →
                  </CTAButton>
                  <CTAButton
                    href={urls.reviewSection(model.brandSlug, model.slug)}
                    variant="secondary"
                  >
                    Spring naar test ↓
                  </CTAButton>
                </div>
                <div className="mt-4 text-[11px] text-ink-3 leading-relaxed">
                  Affiliate-link. Wij krijgen een kleine commissie als je
                  koopt; de prijs voor jou blijft gelijk en ons verdict blijft
                  onafhankelijk.
                </div>

                <div className="mt-6 pt-5 border-t border-[color:var(--line)]">
                  <div className="eyebrow mb-3">Documentatie</div>
                  <ul className="flex flex-col gap-2 text-sm">
                    <li>
                      <Link
                        href={urls.brandInstall(brand.slug)}
                        className="inline-flex items-center gap-2 text-ink hover:text-ink-2"
                      >
                        <IconFile />
                        Installatiegids {brand.name}
                      </Link>
                    </li>
                    {model.datasheetUrl && (
                      <li>
                        <a
                          href={model.datasheetUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-ink hover:text-ink-2"
                        >
                          <IconFile />
                          Datasheet {model.name}
                          <span className="text-[10px] tracking-[0.14em] uppercase text-ink-3">
                            PDF
                          </span>
                        </a>
                      </li>
                    )}
                    {model.manualUrl && (
                      <li>
                        <a
                          href={model.manualUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-ink hover:text-ink-2"
                        >
                          <IconFile />
                          Handleiding {model.name}
                          <span className="text-[10px] tracking-[0.14em] uppercase text-ink-3">
                            PDF
                          </span>
                        </a>
                      </li>
                    )}
                    {model.productPageUrl && (
                      <li>
                        <a
                          href={model.productPageUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-ink hover:text-ink-2"
                        >
                          <IconExternal />
                          Officiële productpagina
                        </a>
                      </li>
                    )}
                  </ul>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

function HeroStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-t border-[color:var(--line-strong)] pt-3 md:pt-4">
      <div className="eyebrow mb-1">{label}</div>
      <div className="num display-tight text-2xl md:text-3xl leading-none text-ink">
        {value}
      </div>
    </div>
  );
}

function IconFile() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className="shrink-0 text-ink-3"
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
    </svg>
  );
}

function IconExternal() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className="shrink-0 text-ink-3"
    >
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}
