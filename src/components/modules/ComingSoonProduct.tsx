import Link from "next/link";
import type { BatteryModel } from "@/lib/types";
import type { Brand } from "@/lib/types";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { urls } from "@/lib/links";

export function ComingSoonProduct({
  model,
  brand,
}: {
  model: BatteryModel;
  brand: Brand;
}) {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="shell max-w-xl py-20 text-center">
        <BrandLogo brand={brand} size="xl" className="mx-auto mb-6" />

        <div className="eyebrow mb-3">Binnenkort volledig</div>
        <h1 className="display-tight text-4xl md:text-5xl leading-tight mb-4">
          {model.fullName}
        </h1>
        <p className="text-lg text-ink-2 leading-relaxed mb-8">{model.tagline}</p>

        {(model.specs.capacityKwh > 0 || model.specs.maxCapacityKwh) && (
          <div className="flex items-center justify-center gap-6 mb-8 text-sm">
            {model.specs.capacityKwh > 0 && (
              <div className="flex flex-col items-center gap-1">
                <span className="font-mono text-2xl font-semibold">
                  {model.specs.capacityKwh} kWh
                </span>
                <span className="text-ink-3 uppercase tracking-wider text-[10px]">Basis</span>
              </div>
            )}
            {model.specs.maxCapacityKwh && (
              <div className="flex flex-col items-center gap-1">
                <span className="font-mono text-2xl font-semibold">
                  {model.specs.maxCapacityKwh} kWh
                </span>
                <span className="text-ink-3 uppercase tracking-wider text-[10px]">Maximum</span>
              </div>
            )}
          </div>
        )}

        <div className="rounded-[var(--radius-lg)] border border-[color:var(--line-strong)] bg-paper-2/60 p-6 mb-8 text-left">
          <p className="text-sm text-ink-2">
            We zijn bezig met het verzamelen van specificaties, reviews en testdata voor dit model.
            Ontvang een bericht zodra de volledige pagina live is — schrijf je in voor de wekelijkse Voltguide-gids.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 justify-center">
          <Link
            href={model.affiliateUrl}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="inline-flex items-center gap-2 rounded-full bg-ink text-paper px-5 py-2.5 text-sm hover:bg-ink-2"
          >
            Bekijk bij {brand.name} →
          </Link>
          <Link
            href={urls.brand(brand.slug)}
            className="inline-flex items-center gap-2 rounded-full border border-[color:var(--line-strong)] px-5 py-2.5 text-sm hover:bg-paper-2"
          >
            Alle {brand.name} modellen
          </Link>
          <Link
            href={urls.bestList()}
            className="inline-flex items-center gap-2 rounded-full border border-[color:var(--line-strong)] px-5 py-2.5 text-sm hover:bg-paper-2"
          >
            Beste plug-in batterijen →
          </Link>
        </div>
      </div>
    </div>
  );
}
