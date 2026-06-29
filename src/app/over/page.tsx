import type { Metadata } from "next";
import Link from "next/link";
import { SITE, ORGANIZATION_LD } from "@/lib/site";
import { MODEL_COUNT } from "@/lib/data/models";
import { BRANDS } from "@/lib/data/brands";
import { EDITION_LABEL, BUILD_YEAR } from "@/lib/build";
import { urls } from "@/lib/links";
import { Eyebrow } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Over Voltguide — hoe we plug-in batterijen testen en beoordelen",
  description:
    "Voltguide is een onafhankelijk redactioneel platform voor plug-in thuisbatterijen. Lees wie we zijn, hoe we testen en hoe we onze onafhankelijkheid bewaken.",
  alternates: { canonical: "/over" },
};

const TEST_STEPS = [
  {
    title: "Specificaties verzamelen",
    detail:
      "We leggen alle modellen naast elkaar op basis van fabrieksdata, datasheets en onafhankelijke metingen: capaciteit, vermogen, rendement, garantie en cyclusduur.",
  },
  {
    title: "Praktijktest",
    detail:
      "We meten laad- en ontlaadgedrag, eigenverbruik en het gedrag bij dynamische tarieven over een testperiode van meerdere weken in een echte woonsituatie.",
  },
  {
    title: "App & installatie",
    detail:
      "We installeren elk systeem zelf en beoordelen de app, de koppeling met P1-meters en de betrouwbaarheid van automatische sturing.",
  },
  {
    title: "Scoren & rangschikken",
    detail:
      "Elk model krijgt een score op prestaties, installatie, app, prijs-kwaliteit, support en duurzaamheid. Die scores bepalen onze ranglijsten — niets anders.",
  },
];

const PRINCIPLES = [
  {
    title: "Onafhankelijk",
    detail:
      "Merken betalen niet voor een plek in onze ranglijst en zien onze beoordelingen niet vooraf. Een lager scorend model komt nooit hoger door commerciële afspraken.",
  },
  {
    title: "Transparant over inkomsten",
    detail:
      "We verdienen aan affiliate-links: koop je via onze link, dan ontvangen we soms een commissie zonder dat jij meer betaalt. Dit beïnvloedt onze scores niet.",
  },
  {
    title: "Controleerbaar",
    detail:
      "Onze verdicts zijn onderbouwd met specs en testresultaten. We benoemen ook nadrukkelijk de nadelen van elk model.",
  },
];

export default function AboutPage() {
  const aboutLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "Over Voltguide",
    url: `${SITE.url}/over`,
    mainEntity: ORGANIZATION_LD,
    inLanguage: "nl-NL",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutLd) }}
      />

      {/* Hero */}
      <section className="py-12 md:py-16 border-b border-[color:var(--line-strong)]">
        <div className="shell max-w-3xl">
          <Eyebrow>Over ons · {EDITION_LABEL}</Eyebrow>
          <h1 className="display text-[clamp(30px,4.4vw,52px)] leading-[1.02] mt-3">
            Onafhankelijke keuzes, zonder webshop-ruis
          </h1>
          <p className="mt-5 text-lg text-ink-2 leading-relaxed">
            Voltguide is een redactioneel platform dat plug-in thuisbatterijen
            test, vergelijkt en rangschikt. We schrijven voor lezers, niet voor
            fabrikanten — zodat jij sneller de juiste keuze maakt voor jouw
            woning, verbruik en budget.
          </p>
          <div className="mt-6 flex flex-wrap gap-6 text-sm text-ink-3">
            <span><strong className="text-ink-1">{MODEL_COUNT}</strong> modellen geanalyseerd</span>
            <span><strong className="text-ink-1">{BRANDS.length}</strong> merken in de database</span>
            <span>Onafhankelijk sinds <strong className="text-ink-1">2026</strong></span>
          </div>
        </div>
      </section>

      {/* How we test */}
      <section className="py-12 border-b border-[color:var(--line-subtle)]">
        <div className="shell max-w-3xl">
          <h2 className="text-2xl font-semibold text-ink-1 mb-2">Hoe we testen</h2>
          <p className="text-ink-2 leading-relaxed mb-8">
            Elke beoordeling volgt dezelfde vier stappen, zodat modellen onderling
            eerlijk vergelijkbaar zijn.
          </p>
          <ol className="space-y-6">
            {TEST_STEPS.map((s, i) => (
              <li key={s.title} className="flex gap-4">
                <span className="num shrink-0 w-8 h-8 rounded-full bg-[color:var(--volt)]/15 text-[color:var(--volt)] font-bold flex items-center justify-center">
                  {i + 1}
                </span>
                <div>
                  <p className="font-semibold text-ink-1">{s.title}</p>
                  <p className="mt-1 text-sm text-ink-2 leading-relaxed">{s.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Principles */}
      <section className="py-12 border-b border-[color:var(--line-subtle)]">
        <div className="shell max-w-3xl">
          <h2 className="text-2xl font-semibold text-ink-1 mb-8">Onze redactionele principes</h2>
          <div className="grid gap-5 sm:grid-cols-3">
            {PRINCIPLES.map((p) => (
              <div key={p.title} className="rounded-xl border border-[color:var(--line-subtle)] p-5">
                <p className="font-semibold text-ink-1">{p.title}</p>
                <p className="mt-2 text-sm text-ink-2 leading-relaxed">{p.detail}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-ink-3">
            Lees ook onze volledige{" "}
            <Link href="/redactiecode" className="text-[color:var(--volt)] hover:underline">redactiecode</Link>{" "}
            en ons{" "}
            <Link href="/affiliate-beleid" className="text-[color:var(--volt)] hover:underline">affiliate-beleid</Link>.
          </p>
        </div>
      </section>

      {/* Editorial team */}
      <section className="py-12 border-b border-[color:var(--line-subtle)]">
        <div className="shell max-w-3xl">
          <h2 className="text-2xl font-semibold text-ink-1 mb-4">De redactie</h2>
          <p className="text-ink-2 leading-relaxed">
            Achter Voltguide staat een redactioneel team dat zich specialiseert in
            thuisenergie: plug-in batterijen, balkonzonnepanelen, dynamische
            stroomtarieven en de afbouw van de saldering. We volgen de markt op de
            voet en werken onze ranglijsten en gidsen continu bij — de huidige
            editie is {EDITION_LABEL}.
          </p>
          <p className="mt-4 text-ink-2 leading-relaxed">
            Vragen, correcties of een tip? Mail de redactie via{" "}
            <a href={`mailto:${SITE.email}`} className="text-[color:var(--volt)] hover:underline">
              {SITE.email}
            </a>.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12">
        <div className="shell max-w-3xl">
          <div className="rounded-2xl bg-[color:var(--volt)]/8 border border-[color:var(--volt)]/20 p-8 flex flex-col sm:flex-row sm:items-center gap-6">
            <div className="flex-1">
              <p className="font-semibold text-ink-1 mb-1">Klaar om te kiezen?</p>
              <p className="text-sm text-ink-2">
                Bekijk onze onafhankelijke ranglijst van de beste plug-in batterijen van {BUILD_YEAR}.
              </p>
            </div>
            <Link href={urls.bestList()} className="btn-primary shrink-0">
              Beste plug-in batterij {BUILD_YEAR}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
