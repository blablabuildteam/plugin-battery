import Link from "next/link";
import type { BatteryModel } from "@/lib/types";
import { getBrand } from "@/lib/data/brands";
import { formatEur, pricePerKwh } from "@/lib/slug";
import { urls } from "@/lib/links";
import { Pill } from "@/components/ui/primitives";

export function ModelCard({
  model,
  rank,
  emphasis,
}: {
  model: BatteryModel;
  rank?: number;
  emphasis?: string;
}) {
  const brand = getBrand(model.brandSlug);
  return (
    <article className="group relative rounded-[var(--radius-lg)] border border-[color:var(--line-strong)] bg-paper p-5 sm:p-6 flex flex-col gap-4 sm:gap-5 transition-all hover:-translate-y-0.5 hover:shadow-[var(--shadow-card)]">
      <header className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          {rank !== undefined && (
            <span className="num display-tight text-3xl sm:text-4xl leading-none text-ink-4 tabular-nums shrink-0">
              {String(rank).padStart(2, "0")}
            </span>
          )}
          <div className="min-w-0">
            <div className="eyebrow truncate">{brand?.name}</div>
            <h3 className="display-tight text-xl sm:text-2xl leading-tight mt-1 text-balance">
              {model.name}
            </h3>
          </div>
        </div>
        {emphasis && <Pill tone="accent">{emphasis}</Pill>}
      </header>

      <p className="text-ink-2 text-sm leading-relaxed">
        {model.verdict.oneLiner}
      </p>

      <dl className="grid grid-cols-3 gap-2 sm:gap-3 pt-4 sm:pt-5 border-t border-[color:var(--line)]">
        <Fact label="Capaciteit" value={`${model.specs.capacityKwh} kWh`} />
        <Fact
          label="Uitbreiding"
          value={
            model.specs.expandable
              ? `${model.specs.maxExpansionKwh} kWh`
              : "nee"
          }
        />
        <Fact label="Garantie" value={`${model.specs.warrantyYears} jr`} />
      </dl>

      <footer className="flex items-center justify-between gap-3 pt-4 border-t border-[color:var(--line)]">
        <div className="min-w-0">
          <div className="num text-xl sm:text-2xl">{formatEur(model.priceEur)}</div>
          <div className="text-[11px] text-ink-3">
            €{pricePerKwh(model.priceEur, model.specs.capacityKwh)} / kWh
          </div>
        </div>
        <Link
          href={urls.product(model.slug)}
          className="inline-flex items-center gap-2 rounded-full border border-[color:var(--line-strong)] px-3 sm:px-4 py-2 text-sm shrink-0 hover:bg-ink hover:text-paper hover:border-ink transition-colors"
        >
          Bekijken <span aria-hidden>→</span>
        </Link>
      </footer>
    </article>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-[10px] tracking-[0.14em] uppercase text-ink-3">
        {label}
      </div>
      <div className="num text-sm text-ink mt-1">{value}</div>
    </div>
  );
}
