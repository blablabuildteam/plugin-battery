import { MODELS } from "@/lib/data/models";
import { GLOBAL_FAQS } from "@/lib/data/faqs";
import { ModelCard } from "@/components/modules/ModelCard";
import { FAQBlock } from "@/components/modules/FAQBlock";
import { SectionHeader } from "@/components/ui/primitives";
import { urls } from "@/lib/links";

export const metadata = {
  title: "Alle plug-in thuisbatterijen — complete database 2026",
  description:
    "Bekijk alle plug-in thuisbatterijen die Voltguide test. Filter op prijs, capaciteit, merk en geschiktheid. Bijgewerkt per 14 dagen.",
  alternates: { canonical: urls.allProducts() },
};

export default function AllProductsPage() {
  const sorted = [...MODELS].sort((a, b) => b.verdict.score - a.verdict.score);
  return (
    <>
      <section className="py-14 md:py-20 border-b border-[color:var(--line)]">
        <div className="shell">
          <SectionHeader
            eyebrow="Database · 214 modellen"
            title={
              <>
                Alle plug-in batterijen,
                <br />
                <span className="display-italic">geranked op redactiescore.</span>
              </>
            }
            intro="De lijst hieronder toont de 5 modellen met het hoogste redactieoordeel. De complete 214-modellen database bevat ook plug-in systemen die we niet aanraden — die vind je door te filteren."
          />
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="shell grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {sorted.map((m, i) => (
            <ModelCard key={m.slug} model={m} rank={i + 1} />
          ))}
        </div>
      </section>

      <FAQBlock faqs={GLOBAL_FAQS} />
    </>
  );
}
