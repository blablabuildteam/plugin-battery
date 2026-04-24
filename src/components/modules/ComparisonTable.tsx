import Link from "next/link";
import type { BatteryModel } from "@/lib/types";
import { getBrand } from "@/lib/data/brands";
import { formatEur, pricePerKwh } from "@/lib/slug";
import { urls } from "@/lib/links";
import { CTAButton, Pill } from "@/components/ui/primitives";

type Row = {
  label: string;
  get: (m: BatteryModel) => string | number;
  format?: (v: string | number) => string;
  highlightHigh?: boolean;
  highlightLow?: boolean;
  mono?: boolean;
};

export const COMPARE_ROWS: Row[] = [
  {
    label: "Prijs",
    get: (m) => m.priceEur,
    format: (v) => formatEur(Number(v)),
    highlightLow: true,
    mono: true,
  },
  {
    label: "Capaciteit",
    get: (m) => m.specs.capacityKwh,
    format: (v) => `${v} kWh`,
    highlightHigh: true,
    mono: true,
  },
  {
    label: "Prijs per kWh",
    get: (m) => pricePerKwh(m.priceEur, m.specs.capacityKwh),
    format: (v) => `€${v}`,
    highlightLow: true,
    mono: true,
  },
  {
    label: "Max uitbreiding",
    get: (m) => m.specs.maxExpansionKwh ?? 0,
    format: (v) => (v ? `${v} kWh` : "—"),
    highlightHigh: true,
    mono: true,
  },
  {
    label: "Piekvermogen",
    get: (m) => m.specs.maxOutputW,
    format: (v) => `${v} W`,
    highlightHigh: true,
    mono: true,
  },
  {
    label: "Cycli",
    get: (m) => m.specs.cycleLife,
    format: (v) => `${Number(v).toLocaleString("nl-NL")}×`,
    highlightHigh: true,
    mono: true,
  },
  {
    label: "Efficiëntie",
    get: (m) => m.specs.efficiencyPct,
    format: (v) => `${v}%`,
    highlightHigh: true,
    mono: true,
  },
  {
    label: "Geluid",
    get: (m) => m.specs.noiseDb,
    format: (v) => `${v} dB`,
    highlightLow: true,
    mono: true,
  },
  {
    label: "IP-rating",
    get: (m) => m.specs.ipRating,
  },
  {
    label: "Garantie",
    get: (m) => m.specs.warrantyYears,
    format: (v) => `${v} jaar`,
    highlightHigh: true,
    mono: true,
  },
  {
    label: "Chemie",
    get: (m) => m.specs.chemistry,
  },
  {
    label: "Plaatsing",
    get: (m) => m.specs.indoorOutdoor,
  },
];

export function ComparisonTable({
  models,
  rows = COMPARE_ROWS,
  winnerFor,
}: {
  models: BatteryModel[];
  rows?: Row[];
  winnerFor?: string; // model slug flagged "Onze keuze"
}) {
  // Precompute min/max per row for highlighting
  const meta = rows.map((r) => {
    const nums = models
      .map((m) => r.get(m))
      .filter((v) => typeof v === "number") as number[];
    return { min: Math.min(...nums), max: Math.max(...nums) };
  });

  return (
    <div className="overflow-x-auto rounded-[var(--radius-lg)] border border-[color:var(--line-strong)] bg-paper">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-[color:var(--line-strong)]">
            <th className="text-left px-5 py-4 align-bottom w-[180px] eyebrow">
              Specificatie
            </th>
            {models.map((m) => {
              const brand = getBrand(m.brandSlug);
              return (
                <th
                  key={m.slug}
                  className="text-left px-5 py-4 align-bottom min-w-[220px] border-l border-[color:var(--line)]"
                >
                  <div className="flex items-center gap-2">
                    <div className="eyebrow">{brand?.name}</div>
                    {winnerFor === m.slug && <Pill tone="accent">Onze keuze</Pill>}
                  </div>
                  <Link
                    href={urls.product(m.slug)}
                    className="display-tight text-2xl mt-1 block leading-tight hover:underline underline-offset-4 decoration-accent decoration-2"
                  >
                    {m.name}
                  </Link>
                  <div className="mt-3 flex items-center gap-2">
                    <CTAButton href={m.affiliateUrl} variant="accent">
                      Prijs bekijken
                    </CTAButton>
                  </div>
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr
              key={r.label}
              className="border-b border-[color:var(--line)] hover:bg-paper-2/60"
            >
              <td className="px-5 py-4 text-ink-3">{r.label}</td>
              {models.map((m) => {
                const raw = r.get(m);
                const val = r.format ? r.format(raw) : String(raw);
                let flag = false;
                if (typeof raw === "number") {
                  if (r.highlightHigh && raw === meta[i].max) flag = true;
                  if (r.highlightLow && raw === meta[i].min) flag = true;
                }
                return (
                  <td
                    key={m.slug}
                    className={`px-5 py-4 border-l border-[color:var(--line)] ${r.mono ? "num" : ""} ${flag ? "text-ink font-medium" : "text-ink-2"}`}
                  >
                    <span className="inline-flex items-center gap-2">
                      {val}
                      {flag && (
                        <span
                          aria-label="Beste in deze rij"
                          className="inline-block w-1.5 h-1.5 rounded-full bg-accent"
                        />
                      )}
                    </span>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
