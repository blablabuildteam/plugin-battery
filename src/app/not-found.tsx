import Link from "next/link";
import { urls } from "@/lib/links";
import { Eyebrow, CTAButton } from "@/components/ui/primitives";

export default function NotFound() {
  return (
    <section className="py-32">
      <div className="shell grid md:grid-cols-[1.2fr_1fr] gap-16 items-start">
        <div>
          <Eyebrow>404 · Pagina niet gevonden</Eyebrow>
          <h1 className="display text-[clamp(64px,11vw,200px)] leading-[0.88] tracking-[-0.04em] mt-6">
            Zoek je
            <br />
            <span className="display-italic">een antwoord?</span>
          </h1>
          <p className="mt-8 max-w-xl text-lg text-ink-2 leading-relaxed">
            Deze pagina bestaat niet (meer). We kunnen je wel door de catalogus
            loodsen — of je start meteen met onze ranglijst van 2026.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <CTAButton href={urls.bestList()} variant="primary" size="lg">
              Beste plug-in batterij 2026 →
            </CTAButton>
            <CTAButton href={urls.compareHub()} variant="secondary" size="lg">
              Open de vergelijker
            </CTAButton>
          </div>
        </div>
        <div className="rounded-[var(--radius-xl)] border border-[color:var(--line-strong)] p-7 bg-paper-2/70">
          <Eyebrow>Populair nu</Eyebrow>
          <ul className="mt-4 space-y-3 text-ink-2">
            <li>
              <Link href={urls.product("anker-solix-solarbank-2-e1600")} className="lnk text-ink">
                Anker Solix Solarbank 2 E1600
              </Link>{" "}
              — onze #1 van 2026
            </li>
            <li>
              <Link href="/anker-solix-solarbank-2-e1600-vs-ecoflow-delta-pro-3" className="lnk text-ink">
                Solarbank 2 vs DELTA Pro 3
              </Link>
            </li>
            <li>
              <Link href="/anker-solix-kortingscode" className="lnk text-ink">
                Anker Solix kortingscode
              </Link>
            </li>
            <li>
              <Link href={urls.guide()} className="lnk text-ink">
                Koopgids 2026
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
