import type { BatteryModel } from "@/lib/types";
import { ScoreRing, Pill, SectionHeader } from "@/components/ui/primitives";

const RATING_LABELS: Record<keyof BatteryModel["ratings"], string> = {
  performance: "Prestaties",
  installation: "Installatie",
  app: "App & software",
  value: "Prijs-kwaliteit",
  support: "Support",
  durability: "Duurzaamheid",
};

export function VerdictPanel({ model }: { model: BatteryModel }) {
  return (
    <section className="py-14 md:py-20">
      <div className="shell grid md:grid-cols-[1fr_1.4fr] gap-12 items-start">
        <div>
          <SectionHeader
            eyebrow={`Redactie-oordeel · ${model.name}`}
            title={<span className="display">Het verdict.</span>}
            intro={model.verdict.oneLiner}
          />
          <div className="mt-8 flex items-center gap-6">
            <ScoreRing score={model.verdict.score} />
            <div>
              <div className="display-tight text-lg">
                {scoreLabel(model.verdict.score)}
              </div>
              <div className="text-ink-3 text-sm">
                Gebaseerd op 6 redactionele criteria
              </div>
            </div>
          </div>
          <div className="mt-8 grid gap-5">
            {(Object.keys(RATING_LABELS) as Array<keyof BatteryModel["ratings"]>).map(
              (k) => (
                <div key={k}>
                  <div className="flex items-baseline justify-between">
                    <div className="text-sm text-ink-2">{RATING_LABELS[k]}</div>
                    <div className="num text-sm">
                      {model.ratings[k].toFixed(1)}
                    </div>
                  </div>
                  <div className="mt-1.5 h-1.5 rounded-full bg-paper-2 overflow-hidden">
                    <div
                      className="h-full bg-ink"
                      style={{ width: `${(model.ratings[k] / 10) * 100}%` }}
                    />
                  </div>
                </div>
              ),
            )}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="rounded-[var(--radius-lg)] border border-[color:var(--line-strong)] p-7 bg-paper">
            <Pill tone="accent">Wat werkt</Pill>
            <ul className="mt-4 space-y-3">
              {model.pros.map((p) => (
                <li key={p} className="flex gap-3 text-ink-2 leading-relaxed">
                  <span
                    aria-hidden
                    className="shrink-0 mt-2 w-2 h-2 rounded-full bg-accent"
                  />
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[var(--radius-lg)] border border-[color:var(--line-strong)] p-7 bg-ink text-paper">
            <Pill tone="warn">Minder sterk</Pill>
            <ul className="mt-4 space-y-3">
              {model.cons.map((c) => (
                <li key={c} className="flex gap-3 leading-relaxed text-paper/85">
                  <span
                    aria-hidden
                    className="shrink-0 mt-2 w-2 h-2 rounded-full bg-[color:var(--spark)]"
                  />
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-2 grid sm:grid-cols-2 gap-6">
            <div className="rounded-[var(--radius-lg)] border border-[color:var(--line-strong)] p-6 bg-paper-2/50">
              <div className="eyebrow">Beste voor</div>
              <ul className="mt-3 space-y-2 text-ink-2">
                {model.verdict.bestFor.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-[var(--radius-lg)] border border-[color:var(--line-strong)] p-6 bg-paper-2/50">
              <div className="eyebrow">Niet geschikt voor</div>
              <ul className="mt-3 space-y-2 text-ink-2">
                {model.verdict.notFor.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function scoreLabel(n: number) {
  if (n >= 9) return "Uitstekend";
  if (n >= 8) return "Zeer goed";
  if (n >= 7) return "Goed";
  if (n >= 6) return "Redelijk";
  return "Matig";
}
