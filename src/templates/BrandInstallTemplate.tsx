import { notFound } from "next/navigation";
import { getBrand } from "@/lib/data/brands";
import { getModelsByBrand } from "@/lib/data/models";
import { relatedForBrand, urls } from "@/lib/links";
import {
  Eyebrow,
  Pill,
  Prose,
  SectionHeader,
  CTAButton,
} from "@/components/ui/primitives";
import { FAQBlock } from "@/components/modules/FAQBlock";
import {
  RelatedLinks,
  type RelatedGroup,
} from "@/components/modules/RelatedLinks";

export function BrandInstallTemplate({ brandSlug }: { brandSlug: string }) {
  const brand = getBrand(brandSlug);
  if (!brand) notFound();
  const models = getModelsByBrand(brandSlug);
  const related = relatedForBrand(brandSlug);

  const steps = [
    {
      n: "01",
      title: "Veiligheidscheck meterkast",
      minutes: 5,
      body: `Controleer of je stopcontact minimaal 16 A aardlekbeveiligd is. Voor ${brand.name} modellen >2 kW is een aparte groep aanbevolen.`,
    },
    {
      n: "02",
      title: "Uitpakken en fysieke plaatsing",
      minutes: 10,
      body: `Plaats het apparaat tegen een niet-brandbare wand, minimaal 10 cm vrije ruimte aan alle zijden voor ventilatie. ${brand.name} adviseert een droge, schaduwrijke locatie met temperatuur tussen 0 en 40°C.`,
    },
    {
      n: "03",
      title: "Elektrische aansluiting",
      minutes: 5,
      body: `Sluit de Schuko-stekker aan op een geaard stopcontact. Als je zonnepanelen hebt, sluit je de MC4-connectors aan voor PV-input. Het systeem controleert automatisch de netspanning (NA-beveiliging).`,
    },
    {
      n: "04",
      title: "App-koppeling en configuratie",
      minutes: 8,
      body: `Download de ${brand.name}-app. Koppel via Bluetooth, voeg toe aan je wifi-netwerk. Stel je energietarieven in (vast of dynamisch zoals Tibber/Frank/ANWB).`,
    },
    {
      n: "05",
      title: "Eerste volledige cyclus",
      minutes: 720,
      body: `Laat het systeem één volledige cyclus voltooien voor kalibratie. Dit neemt 10-14 uur. Daarna werkt het in je voorkeursmodus (bijv. dynamisch optimaliseren).`,
    },
  ];

  const groups: RelatedGroup[] = [
    {
      title: `Alle ${brand.name} modellen`,
      eyebrow: "Catalogus",
      items: related.models,
    },
    {
      title: "Kortingscodes",
      eyebrow: "Actueel",
      items: related.discount,
    },
    {
      title: "Ervaringen met dit merk",
      eyebrow: "Lezers",
      items: [
        {
          href: urls.brandExperience(brand.slug),
          label: `${brand.name} ervaringen`,
          intent: "Wat 312 lezers vinden van dit merk.",
        },
      ],
    },
    {
      title: "Individuele reviews",
      eyebrow: "Tests",
      items: related.reviews,
    },
  ];

  const howToLd = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: `${brand.name} plug-in batterij installeren`,
    totalTime: "PT35M",
    step: steps.map((s) => ({
      "@type": "HowToStep",
      name: s.title,
      text: s.body,
    })),
  };

  return (
    <>
      <section className="relative grain border-b border-[color:var(--line-strong)]">
        <div className="shell pt-20 pb-16">
          <div className="flex items-center gap-3 mb-6">
            <Pill tone="trust">Installatiegids</Pill>
            <Pill>{brand.name}</Pill>
            <Pill>Lezen: 4 min</Pill>
          </div>
          <h1 className="hero-h1 max-w-4xl">
            {brand.name} <span className="display-italic">installeren</span>.
          </h1>
          <p className="mt-6 max-w-2xl text-lg md:text-xl text-ink-2 leading-relaxed">
            Complete stap-voor-stap gids om een {brand.name} plug-in batterij
            in jouw huis te installeren. Gemiddeld klaar in 35 minuten —
            inclusief app-setup.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="shell grid md:grid-cols-[260px_1fr] gap-12">
          <aside className="md:sticky md:top-24 h-fit">
            <Eyebrow>Stappen</Eyebrow>
            <ol className="mt-4 space-y-3">
              {steps.map((s) => (
                <li key={s.n}>
                  <a
                    href={`#stap-${s.n}`}
                    className="flex items-baseline gap-3 text-sm hover:text-ink text-ink-2"
                  >
                    <span className="num text-ink-4">{s.n}</span>
                    <span>{s.title}</span>
                  </a>
                </li>
              ))}
            </ol>
          </aside>
          <div className="space-y-16">
            {steps.map((s) => (
              <article
                key={s.n}
                id={`stap-${s.n}`}
                className="scroll-mt-24"
              >
                <div className="flex items-baseline gap-4">
                  <span className="display text-7xl leading-none text-ink-4">
                    {s.n}
                  </span>
                  <div>
                    <div className="eyebrow">
                      {s.minutes < 60
                        ? `${s.minutes} min`
                        : `${Math.round(s.minutes / 60)} u`}{" "}
                      · stap {s.n}
                    </div>
                    <h2 className="display-tight text-4xl leading-tight mt-1">
                      {s.title}
                    </h2>
                  </div>
                </div>
                <div className="mt-6 grid md:grid-cols-[1fr_1fr] gap-8">
                  <Prose>
                    <p>{s.body}</p>
                  </Prose>
                  <div className="rounded-[var(--radius-lg)] border border-[color:var(--line-strong)] bg-paper-2/70 p-6">
                    <Eyebrow>Redactietip</Eyebrow>
                    <p className="mt-3 text-ink-2 leading-relaxed">
                      {installTips[Number(s.n.slice(1)) - 1] ??
                        "Neem de tijd voor deze stap — haasten leidt tot foutieve app-configuratie."}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20 bg-paper-2/60 border-y border-[color:var(--line)]">
        <div className="shell">
          <SectionHeader
            eyebrow={`${brand.name} modellen`}
            title={<>Welke {brand.name} wil je installeren?</>}
            intro="Sommige stappen verschillen per model — tik door voor model-specifieke aanwijzingen."
          />
          <ul className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-[color:var(--line-strong)]">
            {models.map((m) => (
              <li
                key={m.slug}
                className="border-b border-r border-[color:var(--line-strong)] p-6 bg-paper"
              >
                <Eyebrow>{brand.name}</Eyebrow>
                <div className="display-tight text-2xl mt-1">{m.name}</div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Pill>{m.specs.capacityKwh} kWh</Pill>
                  <Pill>{m.specs.outdoorRated ? "buiten" : "binnen"}</Pill>
                  <Pill>{m.specs.ipRating}</Pill>
                </div>
                <div className="mt-5">
                  <CTAButton href={urls.product(m.brandSlug, m.slug)} variant="secondary">
                    Naar productpagina →
                  </CTAButton>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <RelatedLinks
        heading={`${brand.name} — lees verder`}
        groups={groups}
      />

      <FAQBlock
        faqs={[
          {
            q: `Moet ik een elektricien inhuren voor ${brand.name}?`,
            a: `Nee. Plug-in batterijen van ${brand.name} voldoen aan NEN-EN-IEC 62040 met NA-beveiliging. Je plugt hem gewoon in een geaard stopcontact. Voor modellen boven 2,5 kW is een aparte groep wel aanbevolen.`,
          },
          {
            q: `Moet de installatie gemeld worden bij mijn netbeheerder?`,
            a: `Ja. Alle opwek- en opslagsystemen aan het net moeten worden geregistreerd bij energieleveren.nl. Neemt ongeveer 5 minuten — bewijs bewaren voor eventuele controle.`,
          },
          {
            q: `Wat als mijn ${brand.name} niet verbindt met wifi?`,
            a: `Check eerst of je router op 2.4 GHz uitzendt (${brand.name} ondersteunt vaak geen 5 GHz). Anders: reset de batterij (houd de powerknop 10 seconden ingedrukt) en start de app-koppeling opnieuw.`,
          },
        ]}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToLd) }}
      />
    </>
  );
}

const installTips = [
  "Veel oudere stopcontacten in NL hebben geen aardlekbeveiliging. Twijfel? Laat een elektricien even kijken — meestal €50 inspectie.",
  "Ventilatie is de nummer één fout. 10 cm vrije ruimte minimum, liefst 15 cm. In een dichtgetimmerde kast: niet doen.",
  "Sluit eerst de AC aan, dan pas de PV-connectors. Bij omgekeerde volgorde kan een interne reset nodig zijn.",
  "Bewaar de factuur én een foto van het serienummer — je hebt ze nodig voor de 10-jaar garantie.",
  "Gedurende de eerste cyclus: laat het apparaat met rust. Dit kalibreert de BMS-software; onderbreken leidt tot onnauwkeurige capaciteitsmetingen.",
];
