import type { Metadata } from "next";
import Link from "next/link";
import { GLOSSARY } from "@/lib/data/glossary";
import { SITE } from "@/lib/site";
import { urls } from "@/lib/links";
import { Eyebrow } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Woordenlijst plug-in batterijen — alle begrippen uitgelegd",
  description:
    "kWh, LiFePO4, MPPT, saldering, P1-meter en meer: alle begrippen rond plug-in thuisbatterijen helder uitgelegd door de Voltguide-redactie.",
  alternates: { canonical: "/woordenlijst" },
};

export default function GlossaryPage() {
  const definedTermSetLd = {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    name: "Woordenlijst plug-in thuisbatterijen",
    url: `${SITE.url}/woordenlijst`,
    inLanguage: "nl-NL",
    hasDefinedTerm: GLOSSARY.map((t) => ({
      "@type": "DefinedTerm",
      "@id": `${SITE.url}/woordenlijst#${t.slug}`,
      name: t.term,
      description: t.definition,
    })),
  };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      { "@type": "ListItem", position: 2, name: "Woordenlijst", item: `${SITE.url}/woordenlijst` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(definedTermSetLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />

      {/* Hero */}
      <section className="py-12 md:py-16 border-b border-[color:var(--line-strong)]">
        <div className="shell max-w-3xl">
          <Eyebrow>Kennisbank</Eyebrow>
          <h1 className="display text-[clamp(30px,4.4vw,52px)] leading-[1.02] mt-3">
            Woordenlijst plug-in batterijen
          </h1>
          <p className="mt-5 text-lg text-ink-2 leading-relaxed">
            Elk begrip rond plug-in thuisbatterijen helder uitgelegd — van kWh en
            LiFePO4 tot saldering en dynamische tarieven.
          </p>
          {/* Jump nav */}
          <div className="mt-6 flex flex-wrap gap-2">
            {GLOSSARY.map((t) => (
              <a
                key={t.slug}
                href={`#${t.slug}`}
                className="rounded-full border border-[color:var(--line-subtle)] px-3 py-1 text-xs text-ink-2 hover:border-[color:var(--volt)] hover:text-ink-1 transition-colors"
              >
                {t.term}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Terms */}
      <section className="py-12">
        <div className="shell max-w-3xl">
          <dl className="space-y-10">
            {GLOSSARY.map((t) => (
              <div key={t.slug} id={t.slug} className="scroll-mt-24">
                <dt className="text-xl font-semibold text-ink-1">{t.term}</dt>
                <dd className="mt-2 text-ink-2 leading-relaxed">{t.definition}</dd>
                {t.related && t.related.length > 0 && (
                  <dd className="mt-3 flex flex-wrap gap-3">
                    {t.related.map((r) => (
                      <Link
                        key={r.href}
                        href={r.href}
                        className="text-sm text-[color:var(--volt)] hover:underline"
                      >
                        {r.label} →
                      </Link>
                    ))}
                  </dd>
                )}
              </div>
            ))}
          </dl>

          <div className="mt-14 pt-8 border-t border-[color:var(--line-subtle)]">
            <p className="text-ink-2 text-sm">
              Klaar om te kiezen?{" "}
              <Link href={urls.bestList()} className="text-[color:var(--volt)] hover:underline font-medium">
                Bekijk de beste plug-in batterijen →
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
