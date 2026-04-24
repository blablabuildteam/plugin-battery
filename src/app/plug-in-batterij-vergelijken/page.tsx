import Link from "next/link";
import { MODELS } from "@/lib/data/models";
import { GLOBAL_FAQS } from "@/lib/data/faqs";
import { urls } from "@/lib/links";
import { ComparisonTable } from "@/components/modules/ComparisonTable";
import { FAQBlock } from "@/components/modules/FAQBlock";
import { SectionHeader } from "@/components/ui/primitives";

export const metadata = {
  title: "Plug-in batterij vergelijken — head-to-head 2026",
  description:
    "Vergelijk alle plug-in thuisbatterijen van 2026 op één pagina. Prijs, capaciteit, piekvermogen, garantie en redactiescore.",
  alternates: { canonical: urls.compareHub() },
};

export default function CompareHub() {
  const models = [...MODELS].sort((a, b) => b.verdict.score - a.verdict.score);
  // Build a matrix of all head-to-head comparison URLs
  const pairs: Array<[string, string]> = [];
  for (let i = 0; i < models.length; i++) {
    for (let j = i + 1; j < models.length; j++) {
      pairs.push([models[i].slug, models[j].slug]);
    }
  }

  return (
    <>
      <section className="py-14 md:py-20 border-b border-[color:var(--line)]">
        <div className="shell">
          <SectionHeader
            eyebrow="Vergelijker · 2026"
            title={
              <>
                Plug-in batterij vergelijken,
                <br />
                <span className="display-italic">één keer goed.</span>
              </>
            }
            intro="Alle modellen naast elkaar — met highlighting op wat écht anders is. Tabelspecs komen direct uit onze testresultaten."
          />
        </div>
      </section>

      <section className="py-12">
        <div className="shell">
          <ComparisonTable models={models} winnerFor={models[0].slug} />
        </div>
      </section>

      <section className="py-14 md:py-20 bg-paper-2/60 border-y border-[color:var(--line)]">
        <div className="shell">
          <SectionHeader
            eyebrow="Head-to-head"
            title={<>Directe vergelijkingen per paar.</>}
            intro="Elke combinatie heeft een eigen pagina met verdict, specs en winner-per-dimensie."
          />
          <ul className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-[color:var(--line-strong)]">
            {pairs.map(([a, b]) => {
              const ma = MODELS.find((m) => m.slug === a)!;
              const mb = MODELS.find((m) => m.slug === b)!;
              return (
                <li
                  key={`${a}-${b}`}
                  className="border-b border-r border-[color:var(--line-strong)]"
                >
                  <Link
                    href={urls.vs(a, b)}
                    className="block p-6 hover:bg-paper transition-colors group"
                  >
                    <div className="eyebrow mb-2">Head-to-head</div>
                    <div className="display-tight text-xl leading-tight">
                      {ma.name}
                      <span className="mx-2 text-ink-3">vs</span>
                      {mb.name}
                    </div>
                    <div className="mt-3 text-sm text-ink-3 group-hover:text-ink">
                      Bekijk winner-per-dimensie →
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <FAQBlock faqs={GLOBAL_FAQS} />
    </>
  );
}
