import Link from "next/link";
import { BRANDS } from "@/lib/data/brands";
import { getModelsByBrand } from "@/lib/data/models";
import { urls } from "@/lib/links";
import { SectionHeader, Pill } from "@/components/ui/primitives";

export const metadata = {
  title: "Alle merken plug-in batterijen",
  description:
    "Overzicht van alle merken plug-in thuisbatterijen die Voltguide test: Anker Solix, EcoFlow, Zendure, Jackery, Bluetti en meer.",
  alternates: { canonical: "/merken" },
};

export default function BrandsIndex() {
  return (
    <>
      <section className="py-14 md:py-20 border-b border-[color:var(--line-strong)]">
        <div className="shell">
          <SectionHeader
            eyebrow="Merken"
            title={
              <>
                De 5 merken die ertoe doen
                <br />
                <span className="display-italic">in 2026.</span>
              </>
            }
            intro="Wij testen alleen merken met NEN-conforme modellen, Nederlandse support en minimaal 2 modellen in de lineup."
          />
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="shell grid md:grid-cols-2 gap-0 border-t border-l border-[color:var(--line-strong)]">
          {BRANDS.map((b) => {
            const models = getModelsByBrand(b.slug);
            return (
              <Link
                key={b.slug}
                href={urls.brand(b.slug)}
                className="group p-10 border-b border-r border-[color:var(--line-strong)] hover:bg-paper-2 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="eyebrow">{b.country}</div>
                  <span className="text-3xl text-ink-4 group-hover:text-ink" aria-hidden>
                    →
                  </span>
                </div>
                <h3 className="display text-5xl leading-tight mt-3">
                  {b.name}
                </h3>
                <p className="mt-4 text-ink-2 max-w-lg">{b.description}</p>
                <div className="mt-6 flex gap-2 flex-wrap">
                  <Pill>Support {b.supportRating.toFixed(1)}</Pill>
                  <Pill>App {b.appRating.toFixed(1)}</Pill>
                  <Pill>{b.warrantyYears} jr garantie</Pill>
                  <Pill tone="trust">{models.length} modellen</Pill>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}
