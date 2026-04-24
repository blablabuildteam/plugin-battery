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
      modelSlug: "solarbank-2-e1600-pro",
      reason: "Plug-and-play, 10 jaar garantie, IP65 outdoor-ready.",
    },
    {
      title: "Beste voor balkon",
      who: "Appartement, 2-4 panelen",
      modelSlug: "solarflow-800-pro",
      reason: "Open API, compact, directe Home Assistant-koppeling.",
    },
    {
      title: "Beste uitbreidbaar",
      who: "Als je wil groeien naar 20+ kWh",
      modelSlug: "stream-ultra-x",
      reason: "23 kWh maximaal met 4 MPPT-ingangen en dynamische tarieven.",
    },
    {
      title: "Beste voor veiligheid",
      who: "Brandblusser en extra IP-rating",
      modelSlug: "as-bbl-08",
      reason: "IP66 en ingebouwde brandblusser. 15 jaar garantie.",
    },
    {
      title: "Beste voor dynamische tarieven",
      who: "Tibber, Frank of ANWB-gebruikers",
      modelSlug: "solarbank-3-e2700-pro",
      reason: "Automatisch laden bij laagste stroomprijs. 16 kWh max.",
    },
    {
      title: "Beste voor huurders",
      who: "Geen ingreep in meterkast toegestaan",
      modelSlug: "solarbank-2-e1600-pro",
      reason: "Echt plug-in, verhuisbaar in 20 minuten.",
    },
  ];
  const final = (slots ?? defaults)
    .map((s, i) => ({
      ...s,
      model: MODELS.find((m) => m.slug === s.modelSlug),
      index: i + 1,
    }))
    .filter((s) => s.model !== undefined) as Array<
    DecisionSlot & { model: NonNullable<(typeof MODELS)[number]>; index: number }
  >;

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
                  href={urls.product(s.model.brandSlug, s.model.slug)}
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
