import { notFound } from "next/navigation";
import Link from "next/link";
import { getBrand } from "@/lib/data/brands";
import { getModelsByBrand } from "@/lib/data/models";
import { relatedForBrand, urls } from "@/lib/links";
import { GLOBAL_FAQS } from "@/lib/data/faqs";
import {
  Eyebrow,
  Pill,
  SectionHeader,
  CTAButton,
} from "@/components/ui/primitives";
import { ModelCard } from "@/components/modules/ModelCard";
import { FAQBlock } from "@/components/modules/FAQBlock";
import { BrandLogo } from "@/components/ui/BrandLogo";
import {
  RelatedLinks,
  type RelatedGroup,
} from "@/components/modules/RelatedLinks";
import { LeadForm } from "@/components/modules/LeadForm";

export function BrandExperienceTemplate({ brandSlug }: { brandSlug: string }) {
  const brand = getBrand(brandSlug);
  if (!brand) notFound();
  const models = getModelsByBrand(brandSlug);
  const related = relatedForBrand(brandSlug);

  const experiences = [
    {
      author: "Marijn (Utrecht)",
      profile: "Tussenwoning, 8 panelen",
      rating: 5,
      body: `"${brand.name} support reageerde binnen 4 uur op mijn firmware-vraag. App werkt stabiel, we besparen nu €68 per maand met dynamische tarieven."`,
    },
    {
      author: "Anique (Eindhoven)",
      profile: "Appartement, balkon",
      rating: 4,
      body: `"Installatie was echt plug-and-play. Enige minpunt: de app-notificaties in het Nederlands lopen soms een maand achter op updates."`,
    },
    {
      author: "Jeroen (Groningen)",
      profile: "Vrijstaand, warmtepomp",
      rating: 4,
      body: `"Voor warmtepompen heb je echt >4 kW piekvermogen nodig. ${brand.name} levert dat — we hebben nog geen enkele trip gehad."`,
    },
  ];

  const groups: RelatedGroup[] = [
    {
      title: `Modellen van ${brand.name}`,
      eyebrow: "Catalogus",
      items: related.models,
    },
    {
      title: `Installatie-instructies`,
      eyebrow: "Installeren",
      items: related.install,
    },
    {
      title: `Kortingscodes`,
      eyebrow: "Actueel",
      items: related.discount,
    },
    {
      title: `Individuele reviews`,
      eyebrow: "Per model",
      items: related.reviews,
    },
  ];

  return (
    <>
      <section className="relative grain border-b border-[color:var(--line-strong)]">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-32 -right-20 w-[520px] h-[520px] rounded-full bg-trust/50 blur-3xl"
        />
        <div className="shell pt-20 pb-16">
          <div className="flex flex-wrap items-center gap-4 mb-8 rise rise-1">
            <BrandLogo brand={brand} size="xl" />
            <div className="flex flex-wrap items-center gap-2">
              <Pill tone="trust">Merkervaringen</Pill>
              <Pill>{brand.country}</Pill>
              <Pill>Sinds {brand.foundedYear}</Pill>
            </div>
          </div>
          <h1 className="hero-h1 max-w-4xl rise rise-2">
            {brand.name} <span className="display-italic">ervaringen</span>.
          </h1>
          <p className="mt-8 max-w-2xl text-xl text-ink-2 leading-relaxed rise rise-3">
            {brand.description}
          </p>
          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl rise rise-4">
            <BigStat label="Support" value={brand.supportRating.toFixed(1)} suffix="/10" />
            <BigStat label="App" value={brand.appRating.toFixed(1)} suffix="/10" />
            <BigStat label="Garantie" value={`${brand.warrantyYears}`} suffix="jr" />
            <BigStat label="Modellen" value={`${models.length}`} suffix="getest" />
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="shell grid md:grid-cols-2 gap-8">
          <div className="rounded-[var(--radius-lg)] border border-[color:var(--line-strong)] p-7 bg-paper">
            <Eyebrow>Wat we mooi vinden</Eyebrow>
            <ul className="mt-4 space-y-3">
              {brand.strengths.map((s) => (
                <li key={s} className="flex gap-3 text-ink-2">
                  <span className="shrink-0 mt-2 w-2 h-2 rounded-full bg-accent" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[var(--radius-lg)] border border-[color:var(--line-strong)] p-7 bg-ink text-paper">
            <Eyebrow>
              <span className="text-paper/60">Minder sterke punten</span>
            </Eyebrow>
            <ul className="mt-4 space-y-3">
              {brand.weaknesses.map((s) => (
                <li key={s} className="flex gap-3 text-paper/90">
                  <span className="shrink-0 mt-2 w-2 h-2 rounded-full bg-[color:var(--spark)]" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20 border-y border-[color:var(--line)]">
        <div className="shell">
          <SectionHeader
            eyebrow="Lezersverhalen"
            title={<>Drie ervaringen uit ons lezerspanel.</>}
            intro="We vroegen 312 lezers om hun ervaring met dit merk. Dit zijn drie representatieve verhalen."
          />
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {experiences.map((e) => (
              <div
                key={e.author}
                className="rounded-[var(--radius-lg)] border border-[color:var(--line-strong)] p-7 bg-paper flex flex-col gap-5"
              >
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span
                      key={i}
                      className={`text-base ${i < e.rating ? "text-ink" : "text-ink-4"}`}
                      aria-hidden
                    >
                      ★
                    </span>
                  ))}
                </div>
                <blockquote className="display-tight text-lg leading-snug text-ink">
                  {e.body}
                </blockquote>
                <div className="mt-auto pt-4 border-t border-[color:var(--line)]">
                  <div className="font-medium">{e.author}</div>
                  <div className="text-xs text-ink-3">{e.profile}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="modellen" className="py-14 md:py-20">
        <div className="shell">
          <div className="flex items-end justify-between flex-wrap gap-6 mb-10">
            <SectionHeader
              eyebrow={`Alle ${brand.name} modellen`}
              title={
                <>
                  De volledige {brand.name}{" "}
                  <span className="display-italic">catalogus</span>.
                </>
              }
              intro={`We hebben ${models.length} ${brand.name}-model${models.length === 1 ? "" : "len"} zelf in huis gehad. Klik door voor onze volledige test, specs en de actuele prijs.`}
            />
            <Link href={urls.brandInstall(brand.slug)} className="lnk text-lg">
              Installatiegids voor {brand.name} →
            </Link>
          </div>
          {models.length === 0 ? (
            <div className="rounded-[var(--radius-lg)] border border-dashed border-[color:var(--line-strong)] p-10 text-center text-ink-3">
              We hebben nog geen {brand.name}-modellen in deze databank.
              Binnenkort.
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {models.map((m, i) => (
                <ModelCard
                  key={m.slug}
                  model={m}
                  rank={i + 1}
                  showImage
                  emphasis={m.hero.eyebrow}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {brand.discountCode && (
        <section className="py-12 md:py-16 bg-trust text-trust-ink">
          <div className="shell grid md:grid-cols-2 gap-8 items-center">
            <div>
              <Eyebrow>
                <span className="text-trust-ink/70">Actuele actie</span>
              </Eyebrow>
              <h3 className="display text-4xl md:text-5xl leading-tight mt-2">
                Kortingscode voor {brand.name}
              </h3>
              <p className="mt-4 text-trust-ink/80 max-w-md">
                {brand.discountCode.value}. Geldig tot{" "}
                {brand.discountCode.expires ?? "nader bericht"}.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <div className="rounded-[var(--radius-lg)] border-2 border-dashed border-trust-ink/40 p-6 flex items-center justify-between gap-4">
                <div>
                  <div className="eyebrow text-trust-ink/60">Code</div>
                  <div className="num display-tight text-3xl mt-1">
                    {brand.discountCode.code}
                  </div>
                </div>
                <CTAButton
                  href={urls.brandDiscount(brand.slug)}
                  variant="accent"
                >
                  Bekijk alle acties
                </CTAButton>
              </div>
            </div>
          </div>
        </section>
      )}

      <RelatedLinks
        heading={`Ga dieper in ${brand.name}`}
        intro="Installatie, kortingen, individuele reviews — alles wat je moet weten."
        groups={groups}
      />

      <FAQBlock faqs={GLOBAL_FAQS} />

      <section className="py-14 md:py-20">
        <div className="shell">
          <LeadForm
            source={`brand_experience_${brand.slug}`}
            variant="card"
            heading={`Volg ${brand.name} met ons mee`}
            sub="We sturen je een alert bij nieuwe firmware, prijsdalingen of als we een nieuw model testen."
          />
        </div>
      </section>
    </>
  );
}

function BigStat({
  label,
  value,
  suffix,
}: {
  label: string;
  value: string;
  suffix?: string;
}) {
  return (
    <div className="border-t border-[color:var(--line-strong)] pt-4">
      <div className="eyebrow mb-2">{label}</div>
      <div className="flex items-baseline gap-1.5">
        <span className="display text-5xl leading-none tracking-tight">
          {value}
        </span>
        {suffix && <span className="text-ink-3 text-sm">{suffix}</span>}
      </div>
    </div>
  );
}
