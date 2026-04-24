import type { BatteryModel } from "@/lib/types";
import { KV, SectionHeader } from "@/components/ui/primitives";

export function SpecGrid({ model }: { model: BatteryModel }) {
  const s = model.specs;
  const cycles = s.warrantyCycles ?? s.cycleLife;
  return (
    <section id="specs" className="py-14 md:py-20">
      <div className="shell grid md:grid-cols-[1fr_1.6fr] gap-12">
        <div>
          <SectionHeader
            eyebrow="Alle specificaties"
            title={<>Alles wat telt, netjes op een rij.</>}
            intro="Bijgewerkt na elke grote firmware-update. Onze testmethode vind je onderaan."
          />
        </div>
        <div className="grid sm:grid-cols-2 gap-x-8">
          <KV label="Capaciteit (basis)" value={`${s.capacityKwh} kWh`} mono />
          {s.maxCapacityKwh && (
            <KV label="Max capaciteit" value={`${s.maxCapacityKwh} kWh`} mono />
          )}
          {s.usableKwh && (
            <KV label="Bruikbaar" value={`${s.usableKwh} kWh`} mono />
          )}
          <KV label="Laadvermogen" value={s.inputMaxW ? `${s.inputMaxW} W` : "—"} mono />
          <KV label="Ontlaadvermogen" value={`${s.maxOutputW} W`} mono />
          {s.offGridW && (
            <KV label="Off-grid vermogen" value={`${s.offGridW} W`} mono />
          )}
          {s.numMppt !== undefined && (
            <KV label="Aantal MPPT's" value={`${s.numMppt}`} mono />
          )}
          {s.maxSolarWp !== undefined && (
            <KV label="Max zonnepanelen" value={`${s.maxSolarWp} Wp`} mono />
          )}
          {cycles ? (
            <KV label="Laadcycli" value={`${cycles.toLocaleString("nl-NL")}×`} mono />
          ) : null}
          {s.efficiencyPct !== undefined && (
            <KV label="Efficiëntie" value={`${s.efficiencyPct}%`} mono />
          )}
          <KV label="IP-rating" value={s.ipRating} />
          <KV label="Buiten plaatsbaar" value={s.outdoorRated ? "Ja" : "Nee"} />
          <KV label="Brandblusser" value={s.hasFireSuppression ? "Ja" : "Nee"} />
          <KV label="Dynamische tarieven" value={s.dynamicTariffs ? "Ja" : "Nee"} />
          <KV label="Garantie" value={`${s.warrantyYears} jaar`} mono />
          {s.chemistry && <KV label="Chemie" value={s.chemistry} />}
          {s.weightKg && (
            <KV label="Gewicht" value={`${s.weightKg} kg`} mono />
          )}
          {s.dimensionsCm && <KV label="Afmetingen" value={s.dimensionsCm} mono />}
          {s.communicationMethods.length > 0 && (
            <div className="sm:col-span-2 mt-6">
              <div className="eyebrow mb-2">Communicatie / koppeling</div>
              <div className="flex flex-wrap gap-2">
                {s.communicationMethods.map((c) => (
                  <span
                    key={c}
                    className="text-xs rounded-full border border-[color:var(--line-strong)] px-3 py-1.5 bg-paper"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
