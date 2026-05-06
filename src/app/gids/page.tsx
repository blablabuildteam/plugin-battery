import Link from "next/link";
import { GLOBAL_FAQS } from "@/lib/data/faqs";
import { FAQBlock } from "@/components/modules/FAQBlock";
import { SectionHeader, Eyebrow, Prose } from "@/components/ui/primitives";
import { urls } from "@/lib/links";

export const metadata = {
  title: "Plug-in batterij kopen — de complete gids",
  description:
    "De Voltguide gids voor plug-in thuisbatterijen: hoe kies je, hoe bereken je de juiste capaciteit, en welke valkuilen moet je vermijden.",
  alternates: { canonical: urls.guide() },
};

export default function Gids() {
  return (
    <>
      <section className="py-14 md:py-20 border-b border-[color:var(--line-strong)]">
        <div className="shell">
          <SectionHeader
            eyebrow="Koopgids · lente 2026"
            title={
              <>
                Plug-in batterij kopen,
                <br />
                <span className="display-italic">zonder spijt achteraf.</span>
              </>
            }
            intro="Vier vragen beantwoorden jouw keuze voor 90%. Lees de gids van boven naar beneden — of klik naar de sectie die je zoekt."
          />
          <nav className="mt-10 flex flex-wrap gap-3 text-sm">
            {[
              "Capaciteit berekenen",
              "Dynamische tarieven",
              "Plaatsing en geluid",
              "Garantie & veiligheid",
              "Kopen of wachten",
            ].map((item, i) => (
              <Link
                key={item}
                href={`#s-${i}`}
                className="rounded-full border border-[color:var(--line-strong)] px-4 py-2 hover:bg-paper-2"
              >
                {String(i + 1).padStart(2, "0")} · {item}
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="shell grid md:grid-cols-[1fr_2fr] gap-14">
          <aside className="text-sm text-ink-3 space-y-5 md:sticky md:top-24 h-fit">
            <Eyebrow>In deze gids</Eyebrow>
            <ol className="space-y-2">
              {[
                "Hoe groot moet jouw batterij zijn?",
                "Heb je dynamische tarieven?",
                "Binnen of buiten plaatsen?",
                "Wat dekt de garantie?",
                "Wanneer is nu het juiste moment?",
              ].map((s, i) => (
                <li key={i}>
                  <a href={`#s-${i}`} className="lnk text-ink">
                    {s}
                  </a>
                </li>
              ))}
            </ol>
          </aside>
          <div className="space-y-16">
            {guideSections.map((s, i) => (
              <article key={s.title} id={`s-${i}`} className="scroll-mt-24">
                <div className="eyebrow mb-3">
                  Hoofdstuk {String(i + 1).padStart(2, "0")}
                </div>
                <h2 className="display text-5xl md:text-6xl leading-[0.95]">
                  {s.title}
                </h2>
                <Prose>
                  <p className="mt-4 text-lg">{s.body}</p>
                  {s.bullets && (
                    <ul>
                      {s.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}
                </Prose>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FAQBlock faqs={GLOBAL_FAQS} />
    </>
  );
}

const guideSections = [
  {
    title: "Hoe groot moet jouw batterij zijn?",
    body: "De vuistregel: 40 tot 60 procent van je gemiddelde dagverbruik in kWh. Een huishouden met 10 kWh per dag zit goed met een systeem van 4 tot 6 kWh. Groter is vaak onnodig — je betaalt voor capaciteit die je niet vult.",
    bullets: [
      "Kleine woning / appartement: 2-3 kWh",
      "Tussenwoning zonder warmtepomp: 4-5 kWh",
      "Vrijstaand / warmtepomp: 6-10 kWh",
      "Meerdere EV's: check piekvermogen, niet alleen capaciteit",
    ],
  },
  {
    title: "Heb je dynamische tarieven?",
    body: "Als je al op een dynamisch contract zit (Tibber, Frank Energie, ANWB), verdient elke plug-in batterij met smart-charging zichzelf 30% sneller terug. Zonder dynamisch contract: haal je primair rendement uit eigen PV-opslag.",
  },
  {
    title: "Binnen of buiten plaatsen?",
    body: "LiFePO4-systemen met IP65 kunnen veilig op een overdekt balkon. Binnen plaatsen betekent rekening houden met geluid: meer dan 40 dB is op de slaapkamer ondraaglijk. Check altijd onze geluidsmeting per model.",
  },
  {
    title: "Wat dekt de garantie?",
    body: "Kijk verder dan het cijfer: 10 jaar garantie op een systeem met 3000 cycli klinkt mooi, maar betekent maximaal 8 jaar dagelijks gebruik voor de BMS kaput gaat. Wij rapporteren cycli, niet alleen jaren.",
  },
  {
    title: "Wanneer is nu het juiste moment?",
    body: "De prijzen van LiFePO4-systemen dalen gemiddeld 7-9% per jaar. Tegelijk: elk jaar uitstel is een jaar gemiste besparing. Onze stelregel: koop als het systeem binnen 5 jaar terugverdient op jouw tarief.",
  },
];
