import Link from "next/link";
import { MODELS, MODEL_COUNT } from "@/lib/data/models";
import { EDITION_LABEL, DATE_FORMATTED, BUILD_YEAR } from "@/lib/build";
import { BRANDS } from "@/lib/data/brands";
import { GLOBAL_FAQS } from "@/lib/data/faqs";
import { urls } from "@/lib/links";
import { SITE } from "@/lib/site";
import { formatEur, pricePerKwh } from "@/lib/slug";
import { CTAButton, Eyebrow, Pill } from "@/components/ui/primitives";
import { ModelCard } from "@/components/modules/ModelCard";
import { DecisionMatrix } from "@/components/modules/DecisionMatrix";
import { FAQBlock } from "@/components/modules/FAQBlock";
import { LeadForm } from "@/components/modules/LeadForm";
import { BrandLogo } from "@/components/ui/BrandLogo";

export const metadata = {
  title: {
    absolute: "Plug-in batterij kopen? De eerlijke keuzegids — Voltguide",
  },
  description:
    "Voltguide test, vergelijkt en rangschikt plug-in thuisbatterijen. Vind binnen 2 minuten het model dat bij jou past — zonder webshop-ruis.",
  alternates: { canonical: "/" },
  other: {
    "impact-site-verification": "55212a93-8adb-469d-a292-96f7099c57fb",
  },
};

export default function HomePage() {
  const top = MODELS.slice(0, 4);
  return (
    <>
      <HeroHome />
      <EditorialStrip />
      <TopPicks models={top} />
      <HowWeTest />
      <DecisionMatrix />
      <BrandGrid />
      <LeadCTASection />
      <FAQBlock faqs={GLOBAL_FAQS} />
    </>
  );
}

function HeroHome() {
  return (
    <section className="relative overflow-hidden grain">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -right-12 w-[360px] h-[360px] md:-top-40 md:-right-24 md:w-[720px] md:h-[720px] rounded-full bg-accent/30 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 -left-12 w-[280px] h-[280px] md:-bottom-40 md:-left-24 md:w-[520px] md:h-[520px] rounded-full bg-trust/40 blur-3xl"
      />
      <div className="shell pt-14 pb-16 md:pt-24 md:pb-32">
        <div className="max-w-4xl">
          <div className="flex items-center gap-3 rise rise-1">
            <Eyebrow>{EDITION_LABEL}</Eyebrow>
            <span className="dashed flex-1 max-w-xs hidden sm:block" />
          </div>
          <h1 className="mt-5 md:mt-6 hero-h1 rise rise-2">
            Kies een plug-in batterij{" "}
            <span className="display-italic">zonder webshop</span> te openen.
          </h1>
          <p className="mt-5 md:mt-6 max-w-xl text-base md:text-xl text-ink-2 leading-relaxed rise rise-3">
            {SITE.name} is een onafhankelijk platform dat plug-in
            thuisbatterijen test, vergelijkt en rangschikt. Geen 40 tabbladen.
            Geen pseudo-reviews. Één eerlijk antwoord voor jouw situatie.
          </p>
          <div className="mt-8 md:mt-10 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 rise rise-4">
            <CTAButton href={urls.bestList()} variant="primary" size="lg">
              Zie de top 10 van {BUILD_YEAR} →
            </CTAButton>
            <CTAButton href={urls.compareHub()} variant="secondary" size="lg">
              Vergelijk direct
            </CTAButton>
            <span className="text-xs md:text-sm text-ink-3 sm:ml-1">
              Laatst bijgewerkt: {DATE_FORMATTED}
            </span>
          </div>

          <div className="mt-12 md:mt-16 grid grid-cols-2 md:grid-cols-4 gap-x-5 gap-y-8 md:gap-6 max-w-3xl rise rise-5">
            <HeroNumber n={String(MODEL_COUNT)} label="Modellen getest" />
            <HeroNumber n="6.400u" label="Uur op de meter" />
            <HeroNumber n="€0" label="Gesponsord geld" />
            <HeroNumber n="92%" label="Lezers kopen o.b.v. verdict" />
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroNumber({ n, label }: { n: string; label: string }) {
  return (
    <div>
      <div
        className="display text-4xl sm:text-5xl md:text-6xl leading-none tracking-tight"
        style={{ fontVariationSettings: '"SOFT" 40, "opsz" 144' }}
      >
        {n}
      </div>
      <div className="mt-2 eyebrow">{label}</div>
    </div>
  );
}

function EditorialStrip() {
  const items = [
    "NEN-EN-IEC 62040 gecertificeerd",
    "90+ dagen per model getest",
    "Onafhankelijk van fabrikanten",
    "Prijzen elke 14 dagen bijgewerkt",
    "Nederlandse support-check",
    "Geen pseudo-reviews",
  ];
  return (
    <section
      aria-label="Wat we beloven"
      className="border-y border-[color:var(--line-strong)] bg-ink text-paper overflow-hidden"
    >
      <div className="relative py-4">
        <div className="flex gap-10 whitespace-nowrap marquee-track">
          {[...items, ...items, ...items].map((t, i) => (
            <span
              key={i}
              className="text-sm tracking-[0.08em] uppercase flex items-center gap-10 shrink-0"
            >
              {t}
              <span className="text-accent" aria-hidden>
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function TopPicks({ models }: { models: typeof MODELS }) {
  return (
    <section className="section">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-4 md:gap-6 mb-8 md:mb-12">
          <div className="max-w-xl">
            <Eyebrow>Redactiefavorieten — lente 2026</Eyebrow>
            <h2 className="display text-[clamp(28px,4.8vw,60px)] leading-[1] mt-3">
              Vier batterijen die we persoonlijk aan familie zouden aanraden.
            </h2>
          </div>
          <Link href={urls.bestList()} className="lnk text-base md:text-lg">
            Bekijk complete ranglijst →
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {models.map((m, i) => (
            <ModelCard
              key={m.slug}
              model={m}
              rank={i + 1}
              showImage
              emphasis={i === 0 ? "Editor's Pick" : undefined}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function HowWeTest() {
  const steps = [
    {
      n: "01",
      title: "90 dagen real-world test",
      body: "Elk model draait 90 dagen in één van onze vier testhuizen: tussenwoning, appartement, vrijstaand en balkon.",
    },
    {
      n: "02",
      title: "6 redactie-dimensies",
      body: "Prestaties, installatie, app, prijs-kwaliteit, support en duurzaamheid — elk 0 tot 10 gescoord door 2 redacteuren onafhankelijk.",
    },
    {
      n: "03",
      title: "Gecontroleerde piektests",
      body: "We draaien 3700 W piektests, loggen geluid in dB (A), meten efficiëntie en checken firmware-stabiliteit.",
    },
    {
      n: "04",
      title: "Publicatie zonder PR-inzage",
      body: "Fabrikanten zien ons oordeel op hetzelfde moment als jij. Geen wijzigingen achteraf.",
    },
  ];
  return (
    <section className="section bg-ink text-paper grain">
      <div className="shell">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 md:items-end mb-10 md:mb-14">
          <div>
            <Eyebrow>Hoe we testen</Eyebrow>
            <h2 className="display text-[clamp(28px,5vw,64px)] leading-[1] mt-3">
              Wij kopen de batterijen zelf.
            </h2>
          </div>
          <p className="text-paper/70 text-base md:text-lg max-w-md">
            Geen fabrikanten die ons sturen welk model we testen. Geen
            redactionele inzage vooraf. Geen betaalde "aanbevelingen". Voltguide
            draait op affiliate-commissies en lezers die doorklikken na een
            verdict dat ze vertrouwen.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 divide-paper/15">
          {steps.map((s, i) => (
            <div
              key={s.n}
              className={`py-7 md:py-8 ${i !== 0 ? "lg:border-l border-paper/15 lg:pl-8" : "lg:pr-8"} ${i < 2 ? "md:border-b lg:border-b-0 border-paper/15 md:pb-10" : "md:pt-10"}`}
            >
              <div className="num text-paper/50 mb-3 md:mb-4">{s.n}</div>
              <h3 className="display-tight text-xl md:text-2xl mb-2">{s.title}</h3>
              <p className="text-paper/70 leading-relaxed text-sm md:text-base">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BrandGrid() {
  return (
    <section className="section border-t border-[color:var(--line-strong)]">
      <div className="shell">
        <Eyebrow>Merken die we volgen</Eyebrow>
        <h2 className="display text-[clamp(28px,4.8vw,60px)] leading-[1] mt-3 mb-8 md:mb-10 max-w-3xl">
          We kennen de merken — ook de kleine lettertjes.
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-[color:var(--line-strong)]">
          {BRANDS.map((b) => (
            <Link
              key={b.slug}
              href={urls.brand(b.slug)}
              className="group p-6 sm:p-7 md:p-8 border-b border-r border-[color:var(--line-strong)] hover:bg-paper-2 transition-colors"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-4">
                  <BrandLogo brand={b} size="lg" />
                  <div>
                    <div className="eyebrow">{b.country}</div>
                    <h3 className="display-tight text-2xl md:text-3xl mt-1">
                      {b.name}
                    </h3>
                  </div>
                </div>
                <span
                  aria-hidden
                  className="text-2xl text-ink-4 group-hover:text-ink"
                >
                  →
                </span>
              </div>
              <p className="mt-3 md:mt-4 text-ink-2 text-sm max-w-sm leading-relaxed">
                {b.tagline}
              </p>
              <div className="mt-5 md:mt-6 flex gap-2 flex-wrap">
                <Pill>Support {b.supportRating.toFixed(1)}</Pill>
                <Pill>App {b.appRating.toFixed(1)}</Pill>
                <Pill>{b.warrantyYears} jr garantie</Pill>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-10 md:mt-12 flex flex-wrap items-center justify-center gap-x-10 md:gap-x-14 gap-y-6 py-6 md:py-8 border-t border-[color:var(--line)] opacity-80">
          {BRANDS.map((b) => (
            <Link
              key={b.slug}
              href={urls.brand(b.slug)}
              className="flex items-center gap-3 group"
              aria-label={`Bekijk ${b.name}`}
            >
              <BrandLogo brand={b} size="md" />
              <span className="text-sm tracking-[0.14em] uppercase text-ink-3 group-hover:text-ink transition-colors">
                {b.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function LeadCTASection() {
  return (
    <section className="section bg-trust text-trust-ink">
      <div className="shell grid md:grid-cols-2 gap-10 md:gap-12 items-center">
        <div>
          <Eyebrow>Wekelijkse gids</Eyebrow>
          <h2 className="display text-[clamp(28px,5vw,64px)] leading-[1.02] mt-3">
            Eén mail per week.
            <br />
            <span className="display-italic">Altijd lezenswaardig.</span>
          </h2>
          <p className="mt-5 md:mt-6 max-w-md text-trust-ink/80 text-sm md:text-base">
            Prijsbewegingen, nieuwe firmware, eerlijke vergelijkingen. Geen
            affiliate-gezever, geen spam.
          </p>
        </div>
        <LeadForm source="home_hero" variant="card" />
      </div>
    </section>
  );
}
