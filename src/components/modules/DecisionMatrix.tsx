import Link from "next/link";
import { urls } from "@/lib/links";
import { MODELS } from "@/lib/data/models";
import { SectionHeader } from "@/components/ui/primitives";

/**
 * Decision blocks — "best for X". Core UX mechanic:
 * short, opinionated routing for high-intent visitors.
 */
type DecisionSlot = {
  title: string;
  who: string;
  modelSlug: string;
  reason: string;
};

export function DecisionMatrix({
  slots,
  heading = "Welke past bij jou?",
  eyebrow = "Beslishulp",
  intro = "Zes profielen, zes duidelijke antwoorden. Geen 'het hangt ervan af'.",
}: {
  slots?: DecisionSlot[];
  heading?: string;
  eyebrow?: string;
  intro?: string;
}) {
  const defaults: DecisionSlot[] = [
    {
      title: "Beste overall",
      who: "Voor 8 van de 10 huishoudens",
      modelSlug: "anker-solix-solarbank-2-e1600",
      reason:
        "Plug-and-play, 10 jaar garantie, stil genoeg voor de woonkamer.",
    },
    {
      title: "Beste voor balkon",
      who: "Appartement, 2-4 panelen",
      modelSlug: "zendure-solarflow-hyper-2000",
      reason: "Lokale API, compact, directe Home Assistant-koppeling.",
    },
    {
      title: "Beste uitbreidbaar",
      who: "Als je wil groeien naar 20+ kWh",
      modelSlug: "ecoflow-delta-pro-3",
      reason: "Enige plug-in die serieus schaalt en echte UPS biedt.",
    },
    {
      title: "Beste prijs-kwaliteit",
      who: "Maximale kWh voor minimale euro's",
      modelSlug: "bluetti-ac500-b300s",
      reason: "Laagste prijs per kWh in deze test, LiFePO4 cellen.",
    },
    {
      title: "Beste design",
      who: "Batterij staat zichtbaar in je huis",
      modelSlug: "jackery-home-plus-2000",
      reason: "Aluminium unibody, 18 dB onder belasting.",
    },
    {
      title: "Beste voor huurders",
      who: "Geen ingreep in meterkast toegestaan",
      modelSlug: "anker-solix-solarbank-2-e1600",
      reason: "Echt plug-in, verhuisbaar in 20 minuten.",
    },
  ];
  const final = (slots ?? defaults).map((s, i) => ({
    ...s,
    model: MODELS.find((m) => m.slug === s.modelSlug)!,
    index: i + 1,
  }));

  return (
    <section className="section">
      <div className="shell">
        <SectionHeader eyebrow={eyebrow} title={heading} intro={intro} />
        <div className="mt-10 md:mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-[color:var(--line-strong)]">
          {final.map((s) => (
            <div
              key={s.title}
              className="border-b border-r border-[color:var(--line-strong)] p-6 sm:p-7 md:p-8 bg-paper hover:bg-paper-2 transition-colors group"
            >
              <div className="flex items-center gap-3 mb-3 md:mb-4">
                <span className="num text-xs text-ink-3">
                  {String(s.index).padStart(2, "0")}
                </span>
                <div className="eyebrow">{s.who}</div>
              </div>
              <h3 className="display-tight text-2xl md:text-3xl leading-tight mb-2 text-balance">
                {s.title}
              </h3>
              <div className="mt-3 md:mt-4 text-ink-2 text-sm leading-relaxed">
                {s.reason}
              </div>
              <div className="mt-5 md:mt-6 flex items-center justify-between gap-3 pt-4 border-t border-[color:var(--line)]">
                <div className="min-w-0">
                  <div className="eyebrow">Winnaar</div>
                  <div className="display-tight text-base md:text-lg mt-1 leading-tight text-balance">
                    {s.model.name}
                  </div>
                </div>
                <Link
                  href={urls.product(s.model.slug)}
                  className="shrink-0 inline-flex items-center gap-2 rounded-full bg-ink text-paper px-3 md:px-4 py-2 text-sm opacity-80 group-hover:opacity-100"
                >
                  Bekijk →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
