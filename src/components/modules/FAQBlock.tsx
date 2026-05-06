import type { FAQ } from "@/lib/types";
import { SectionHeader } from "@/components/ui/primitives";

export function FAQBlock({
  title = "Veelgestelde vragen",
  eyebrow = "FAQ",
  faqs,
}: {
  title?: string;
  eyebrow?: string;
  faqs: FAQ[];
}) {
  return (
    <section className="section-tight">
      <div className="shell grid md:grid-cols-[1fr_1.4fr] gap-8 md:gap-12">
        <div>
          <SectionHeader eyebrow={eyebrow} title={title} />
          <p className="mt-5 md:mt-6 text-ink-3 text-sm max-w-sm">
            Deze antwoorden zijn geschreven door onze redactie en bijgewerkt na
            elke nieuwe test-iteratie. Mis je een vraag?{" "}
            <a href="mailto:redactie@voltguide.nl" className="lnk text-ink">
              Stel hem aan de redactie
            </a>
            .
          </p>
        </div>
        <div>
          <dl className="divide-y divide-[color:var(--line-strong)] border-y border-[color:var(--line-strong)]">
            {faqs.map((f, i) => (
              <details key={i} className="group">
                <summary className="cursor-pointer list-none py-4 md:py-5 flex items-center justify-between gap-4 md:gap-6">
                  <dt className="display-tight text-lg md:text-2xl leading-tight text-ink text-balance">
                    {f.q}
                  </dt>
                  <span
                    aria-hidden
                    className="shrink-0 w-8 h-8 rounded-full border border-[color:var(--line-strong)] flex items-center justify-center group-open:bg-ink group-open:text-paper group-open:border-ink transition-colors"
                  >
                    <span className="block w-3 h-[2px] bg-current" />
                    <span className="block w-[2px] h-3 bg-current -ml-[7px] group-open:hidden" />
                  </span>
                </summary>
                <dd className="pb-5 md:pb-6 text-ink-2 text-sm md:text-base leading-relaxed max-w-2xl">
                  {f.a}
                </dd>
              </details>
            ))}
          </dl>
        </div>
      </div>

      {/* JSON-LD for FAQPage */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />
    </section>
  );
}
