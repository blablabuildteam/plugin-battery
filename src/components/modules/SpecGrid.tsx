import type { BatteryModel } from "@/lib/types";
import { KV, SectionHeader } from "@/components/ui/primitives";

export function SpecGrid({ model }: { model: BatteryModel }) {
  const s = model.specs;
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
          <KV label="Capaciteit" value={`${s.capacityKwh} kWh`} mono />
          <KV label="Bruikbaar" value={`${s.usableKwh} kWh`} mono />
          <KV label="Max uitgangsvermogen" value={`${s.maxOutputW} W`} mono />
          <KV label="Efficiëntie" value={`${s.efficiencyPct}%`} mono />
          <KV label="Cycli" value={`${s.cycleLife.toLocaleString("nl-NL")}×`} mono />
          <KV label="Chemie" value={s.chemistry} />
          <KV
            label="Uitbreiding"
            value={s.expandable ? `tot ${s.maxExpansionKwh} kWh` : "Niet uitbreidbaar"}
          />
          <KV label="Omvormer" value={s.inverterIntegrated ? "Geïntegreerd" : "Extern"} />
          <KV label="Gewicht" value={`${s.weightKg} kg`} mono />
          <KV label="Afmetingen" value={s.dimensionsCm} mono />
          <KV label="IP-rating" value={s.ipRating} />
          <KV label="Geluid (load)" value={`${s.noiseDb} dB`} mono />
          <KV label="Plaatsing" value={s.indoorOutdoor} />
          <KV label="Garantie" value={`${s.warrantyYears} jaar`} mono />
          <div className="sm:col-span-2 mt-6">
            <div className="eyebrow mb-2">Aansluitingen</div>
            <div className="flex flex-wrap gap-2">
              {s.connections.map((c) => (
                <span
                  key={c}
                  className="text-xs rounded-full border border-[color:var(--line-strong)] px-3 py-1.5 bg-paper"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
