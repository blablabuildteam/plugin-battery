import type { Metadata } from "next";
import { CTAButton, Eyebrow } from "@/components/ui/primitives";
import { MODELS } from "@/lib/data/models";
import { urls } from "@/lib/links";

export const metadata: Metadata = {
  title: "Beste plug-in batterij voor dynamische tarieven (2026)",
  description:
    "Vergelijk de beste plug-in batterijen voor huishoudens met dynamische energietarieven.",
};

export default function BestDynamicTariffsPage() {
  const top = MODELS.filter((m) => m.status !== "coming-soon" && 
    m.verdict.bestFor.some((x) => /dynamische tarieven/i.test(x)),
  );
  const winner = top[0] ?? MODELS[0];

  return (
    <section className="section-tight">
      <div className="shell max-w-4xl">
        <Eyebrow>Ranglijst · Dynamische tarieven</Eyebrow>
        <h1 className="hero-h2 mt-3">
          Beste plug-in batterij voor dynamische tarieven
        </h1>
        <p className="mt-4 text-ink-2 leading-relaxed">
          Bij dynamische tarieven draait alles om slim laden en ontladen op
          prijsfluctuaties. Onze huidige voorkeurskeuze is{" "}
          <strong>{winner.name}</strong>.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          <CTAButton href={urls.product(winner.brandSlug, winner.slug)} variant="primary">
            Bekijk {winner.name} →
          </CTAButton>
          <CTAButton href={urls.bestList()} variant="secondary">
            Bekijk volledige top 10
          </CTAButton>
        </div>
      </div>
    </section>
  );
}
