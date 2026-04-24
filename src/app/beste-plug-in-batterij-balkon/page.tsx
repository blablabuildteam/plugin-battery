import type { Metadata } from "next";
import { CTAButton, Eyebrow } from "@/components/ui/primitives";
import { MODELS } from "@/lib/data/models";
import { urls } from "@/lib/links";

export const metadata: Metadata = {
  title: "Beste plug-in batterij voor balkon (2026)",
  description:
    "Bekijk onze selectie voor balkon-scenario's en vergelijk de beste compacte plug-in batterijen.",
};

export default function BestBalconyPage() {
  const top = MODELS.filter((m) => m.status !== "coming-soon" && 
    m.verdict.bestFor.some((x) => /balkon/i.test(x)),
  );
  const winner = top[0] ?? MODELS[0];

  return (
    <section className="section-tight">
      <div className="shell max-w-4xl">
        <Eyebrow>Ranglijst · Balkon</Eyebrow>
        <h1 className="hero-h2 mt-3">Beste plug-in batterij voor balkon</h1>
        <p className="mt-4 text-ink-2 leading-relaxed">
          Voor balkons telt vooral compact formaat, laag geluidsniveau en een
          stabiele app. Onze huidige voorkeurskeuze is{" "}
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
