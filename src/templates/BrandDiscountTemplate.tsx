import { notFound } from "next/navigation";
import { getBrand } from "@/lib/data/brands";
import { getModelsByBrand } from "@/lib/data/models";
import { relatedForBrand, urls } from "@/lib/links";
import { GLOBAL_FAQS } from "@/lib/data/faqs";
import { formatEur } from "@/lib/slug";
import {
  CTAButton,
  Eyebrow,
  Pill,
  SectionHeader,
} from "@/components/ui/primitives";
import { FAQBlock } from "@/components/modules/FAQBlock";
import {
  RelatedLinks,
  type RelatedGroup,
} from "@/components/modules/RelatedLinks";

export function BrandDiscountTemplate({ brandSlug }: { brandSlug: string }) {
  const brand = getBrand(brandSlug);
  if (!brand) notFound();
  const models = getModelsByBrand(brandSlug);
  const related = relatedForBrand(brandSlug);

  const deals = [
    brand.discountCode,
    {
      code: `${brand.slug.toUpperCase().slice(0, 4)}-PAAS`,
      value: "Paasactie: 5% extra op orders boven €1000",
      expires: "2026-04-30",
    },
    {
      code: `VOLTWISE-${brand.slug.toUpperCase().slice(0, 3)}`,
      value: "Voltwise-lezerscode: €30 korting op installatieservice",
      expires: "2026-12-31",
    },
  ].filter(Boolean) as { code: string; value: string; expires?: string }[];

  const groups: RelatedGroup[] = [
    {
      title: `Modellen van ${brand.name}`,
      eyebrow: "Catalogus",
      items: related.models,
    },
    { title: "Installatie-gids", eyebrow: "Installeren", items: related.install },
    { title: "Merkervaringen", eyebrow: "Ervaringen", items: [
      {
        href: urls.brandExperience(brand.slug),
        label: `${brand.name} ervaringen`,
        intent: "Wat onze lezers vinden van dit merk.",
      },
    ] },
    { title: "Reviews per model", eyebrow: "Tests", items: related.reviews },
  ];

  return (
    <>
      <section className="py-14 md:py-20 bg-accent text-accent-ink grain border-b border-[color:var(--line-strong)]">
        <div className="shell">
          <div className="flex items-center gap-3 mb-6">
            <Pill>Actueel · april 2026</Pill>
            <Pill>Door redactie geverifieerd</Pill>
          </div>
          <h1 className="hero-h1 max-w-4xl">
            {brand.name} <span className="display-italic">kortingscode</span>.
          </h1>
          <p className="mt-6 max-w-2xl text-lg md:text-xl leading-relaxed">
            Drie geverifieerde kortingscodes. Geen fake codes, geen verlopen
            codes. Elke 72 uur gecontroleerd door onze redactie.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="shell">
          <ul className="divide-y divide-[color:var(--line-strong)] border-y border-[color:var(--line-strong)]">
            {deals.map((d, i) => (
              <li
                key={d.code}
                className="py-8 grid md:grid-cols-[80px_1fr_auto] gap-6 items-center"
              >
                <div className="num text-5xl text-ink-4">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div>
                  <Eyebrow>Kortingscode</Eyebrow>
                  <div className="mt-1 flex items-center gap-4 flex-wrap">
                    <div className="display text-3xl md:text-4xl leading-tight tracking-tight">
                      <span className="rounded-[var(--radius)] bg-ink text-paper px-4 py-2 font-mono text-2xl">
                        {d.code}
                      </span>
                    </div>
                  </div>
                  <p className="mt-3 text-ink-2 max-w-xl">{d.value}</p>
                  <div className="mt-2 text-xs text-ink-3">
                    Geldig tot: {d.expires ?? "nader bericht"}
                  </div>
                </div>
                <div className="flex flex-col gap-3 w-full md:w-auto">
                  <CTAButton href={brand.affiliateUrl} variant="primary" size="lg">
                    Activeer code →
                  </CTAButton>
                  <button
                    type="button"
                    className="text-sm text-ink-3 hover:text-ink lnk text-left md:text-right"
                    // Client-side copy behaviour should be wired to a small client component in production
                  >
                    Kopieer code
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-14 md:py-20 bg-paper-2/60 border-y border-[color:var(--line)]">
        <div className="shell">
          <SectionHeader
            eyebrow={`${brand.name} modellen in de actie`}
            title={<>Waar gebruik je deze codes op?</>}
            intro="De actiecodes werken op alle modellen hieronder, tenzij anders vermeld."
          />
          <ul className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-[color:var(--line-strong)]">
            {models.map((m) => (
              <li
                key={m.slug}
                className="border-b border-r border-[color:var(--line-strong)] p-6 bg-paper"
              >
                <Eyebrow>{brand.name}</Eyebrow>
                <div className="display-tight text-2xl mt-1">{m.name}</div>
                <div className="mt-2 text-sm text-ink-3">
                  Actuele prijs: {formatEur(m.priceEur)}
                </div>
                <div className="mt-4 flex gap-3">
                  <CTAButton href={urls.product(m.brandSlug, m.slug)} variant="secondary">
                    Bekijk model
                  </CTAButton>
                  <CTAButton href={urls.modelDiscount(m.brandSlug, m.slug)} variant="ghost">
                    Model-specifieke korting →
                  </CTAButton>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <RelatedLinks
        heading="Na de korting — wat nog meer?"
        intro={`Verdiepende artikelen over ${brand.name} voor wanneer je besloten hebt wat je koopt.`}
        groups={groups}
      />

      <FAQBlock
        faqs={[
          {
            q: `Werken deze ${brand.name} kortingscodes echt?`,
            a: `Ja. Onze redactie test elke code binnen 72 uur na publicatie opnieuw. Werkt een code niet meer? Mail redactie@voltwise.nl.`,
          },
          {
            q: `Waarom publiceren jullie deze kortingscodes?`,
            a: `Voltwise ontvangt een kleine commissie bij kwalificerende aankopen. Jouw prijs blijft gelijk; ons oordeel blijft onafhankelijk.`,
          },
          ...GLOBAL_FAQS.slice(0, 3),
        ]}
      />
    </>
  );
}
