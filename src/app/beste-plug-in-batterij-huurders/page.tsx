import type { Metadata } from "next";
import { CTAButton, Eyebrow } from "@/components/ui/primitives";
import { MODELS } from "@/lib/data/models";
import { urls } from "@/lib/links";

export const metadata: Metadata = {
  title: "Beste plug-in batterij voor huurders (2026)",
  description:
    "Onze keuze voor huurders: plug-and-play modellen die zonder meterkastaanpassing werken.",
};

export default function BestRentersPage() {
  const top = MODELS.filter((m) => m.status !== "coming-soon" &&  m.verdict.bestFor.some((x) => /huurder/i.test(x)));
  const winner = top[0] ?? MODELS[0];

  return (
    <section className="section-tight">
      <div className="shell max-w-4xl">
        <Eyebrow>Ranglijst · Huurders</Eyebrow>
        <h1 className="hero-h2 mt-3">Beste plug-in batterij voor huurders</h1>
        <p className="mt-4 text-ink-2 leading-relaxed">
          Huurders hebben vooral baat bij modellen die snel te plaatsen en
          eenvoudig te verhuizen zijn. Onze voorkeurskeuze is{" "}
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
