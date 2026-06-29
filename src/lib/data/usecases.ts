import type { BatteryModel } from "../types";

export interface UseCase {
  /** Route path without leading slash, e.g. "beste-plug-in-batterij-balkon" */
  slug: string;
  eyebrow: string;
  h1: string;
  title: string;
  description: string;
  intro: string;
  /** What we weigh for this scenario */
  criteria: { label: string; detail: string }[];
  /** Predicate that selects matching models */
  match: (m: BatteryModel) => boolean;
  /** How picks are ordered */
  sortBy?: "score" | "priceAsc" | "capacityDesc";
  /** Use-case-specific reason a model is a good fit */
  reason: (m: BatteryModel) => string;
  faqs: { q: string; a: string }[];
  /** Slugs of related use-cases to cross-link */
  related: string[];
}

const has = (arr: string[] | undefined, re: RegExp) =>
  (arr ?? []).some((x) => re.test(x));

export const USE_CASES: Record<string, UseCase> = {
  balkon: {
    slug: "beste-plug-in-batterij-balkon",
    eyebrow: "Ranglijst · Balkon",
    h1: "Beste plug-in batterij voor je balkon",
    title: "Beste plug-in batterij voor balkon (2026) — getest & gerangschikt",
    description:
      "Compacte, stille plug-in batterijen die perfect passen bij balkonzonnepanelen. Onze onafhankelijke selectie voor 2026, met uitleg waarom.",
    intro:
      "Op een balkon telt vooral compact formaat, een laag geluidsniveau en een soepele koppeling met balkonzonnepanelen. We selecteerden de modellen die in onze tests het best presteren in krappe ruimtes.",
    criteria: [
      { label: "Compact formaat", detail: "Past op een balkon zonder de doorgang te blokkeren." },
      { label: "Laag geluidsniveau", detail: "Passief gekoeld of stil genoeg voor buiten bij de woonkamer." },
      { label: "Zonnekoppeling", detail: "MPPT-ingang voor directe aansluiting van balkonpanelen." },
      { label: "Weerbestendig", detail: "IP65 of hoger voor (half)buiten plaatsing." },
    ],
    match: (m) =>
      m.specs.capacityKwh <= 3.5 ||
      has(m.verdict.bestFor, /balkon|appartement|compact/i) ||
      (m.specs.outdoorRated && (m.specs.numMppt ?? 0) > 0),
    sortBy: "score",
    reason: (m) =>
      m.specs.outdoorRated
        ? `${m.specs.ipRating} en buiten-plaatsbaar — geschikt voor de balkonreling.`
        : `Compact (${m.specs.capacityKwh} kWh basis) en eenvoudig in te pluggen.`,
    faqs: [
      {
        q: "Mag een plug-in batterij op een balkon staan?",
        a: "Ja. Een plug-in batterij is een verplaatsbaar apparaat dat je via een geaard stopcontact aansluit. Voor buitenplaatsing kies je een model met IP65 of hoger, en houd je rekening met directe regen en hitte.",
      },
      {
        q: "Welke capaciteit heb ik nodig voor balkonzonnepanelen?",
        a: "Voor één of twee balkonpanelen (400–800W) is een batterij van 1–3 kWh ideaal. Grotere capaciteit laadt op een balkon zelden volledig op en is dan kapitaalverspilling.",
      },
      {
        q: "Maakt een plug-in batterij geluid op het balkon?",
        a: "De meeste modellen zijn passief gekoeld en vrijwel stil. Modellen met een ventilator maken pas geluid bij hoge doorvoer (>400W). Voor een balkon bij de woonkamer kies je bij voorkeur een passief gekoeld model.",
      },
    ],
    related: ["huurders", "met-zonnepanelen"],
  },

  huurders: {
    slug: "beste-plug-in-batterij-huurders",
    eyebrow: "Ranglijst · Huurders",
    h1: "Beste plug-in batterij voor huurders",
    title: "Beste plug-in batterij voor huurders (2026) — zonder verbouwen",
    description:
      "Plug-in batterijen die je als huurder zonder vaste installatie kunt gebruiken en weer kunt meenemen. Onze selectie voor 2026.",
    intro:
      "Als huurder wil je een batterij die je zonder boren, installateur of verbouwing kunt gebruiken — en die je bij een verhuizing gewoon meeneemt. We kozen de modellen die volledig plug-and-play werken.",
    criteria: [
      { label: "Geen vaste installatie", detail: "Werkt via een gewoon geaard stopcontact." },
      { label: "Verplaatsbaar", detail: "Eenvoudig mee te nemen naar een volgende woning." },
      { label: "Snel ingesteld", detail: "Binnen een uur werkend, zonder erkend installateur." },
      { label: "Compact", detail: "Past in een appartement of bergruimte." },
    ],
    match: (m) =>
      has(m.verdict.bestFor, /huur|appartement|balkon|flexibel|compact/i) ||
      m.specs.capacityKwh <= 5.2,
    sortBy: "score",
    reason: (m) =>
      `Plug-and-play (${m.specs.capacityKwh} kWh) — geen installateur nodig, gewoon inpluggen.`,
    faqs: [
      {
        q: "Mag ik een plug-in batterij gebruiken in een huurwoning?",
        a: "Ja. Een plug-in batterij is een verplaatsbaar apparaat dat je via het stopcontact aansluit en geen permanente aanpassing aan de woning vereist. Controleer wel je huurcontract op clausules over stroomlevering.",
      },
      {
        q: "Kan ik mijn batterij meenemen als ik verhuis?",
        a: "Ja, dat is juist het voordeel van plug-in. Je trekt de stekker eruit en sluit het apparaat in je nieuwe woning weer aan — geen installatie of demontage nodig.",
      },
      {
        q: "Heb ik toestemming van mijn verhuurder nodig?",
        a: "Voor een plug-in batterij die je inplugt doorgaans niet, net zoals voor een wasdroger. Bij twijfel of bij bijbehorende balkonpanelen is het verstandig je verhuurder vooraf te informeren.",
      },
    ],
    related: ["balkon", "dynamische-tarieven"],
  },

  "dynamische-tarieven": {
    slug: "beste-plug-in-batterij-dynamische-tarieven",
    eyebrow: "Ranglijst · Dynamische tarieven",
    h1: "Beste plug-in batterij voor dynamische tarieven",
    title: "Beste plug-in batterij voor dynamische tarieven (2026)",
    description:
      "Laad goedkoop en verbruik duur: deze plug-in batterijen sturen automatisch op dynamische stroomtarieven van Tibber, ANWB en anderen. Onze selectie 2026.",
    intro:
      "Met een dynamisch stroomcontract verdient een batterij zichzelf sneller terug — mits hij automatisch kan laden op de goedkoopste uren. We selecteerden de modellen met de beste tariefsturing en P1-koppeling.",
    criteria: [
      { label: "Tariefsturing", detail: "Laadt automatisch op de goedkoopste uren van de dag." },
      { label: "P1-koppeling", detail: "Werkt met P1-dongle, Homewizard of Shelly voor real-time data." },
      { label: "Hoog laadvermogen", detail: "Vult de batterij snel binnen een goedkoop prijsvenster." },
      { label: "Betrouwbare app", detail: "Stabiele integratie met Tibber of ENTSO-E." },
    ],
    match: (m) => m.specs.dynamicTariffs === true,
    sortBy: "score",
    reason: (m) =>
      `Tariefsturing via ${m.specs.communicationMethods[0] ?? "P1-meter"} — laadt automatisch goedkoop.`,
    faqs: [
      {
        q: "Werkt elke plug-in batterij met dynamische tarieven?",
        a: "Nee. Je hebt een model nodig dat automatisch kan laden op de goedkoopste uren, via een eigen app-integratie of een P1-koppeling met Home Assistant. De modellen in deze lijst ondersteunen dit.",
      },
      {
        q: "Hoeveel bespaar ik met tariefsturing?",
        a: "Bij een gemiddeld dagelijks prijsverschil van €0,20/kWh en één laadcyclus per dag op een batterij van 2 kWh bespaar je circa €130 per jaar — bovenop eventuele zonne-besparing.",
      },
      {
        q: "Welk dynamisch contract werkt het best?",
        a: "Tibber is momenteel het meest geïntegreerd met batterijmerken. ANWB Energie Dynamisch en Zonneplan bieden ook day-ahead prijzen en werken via Home Assistant.",
      },
    ],
    related: ["met-zonnepanelen", "noodstroom"],
  },

  "met-zonnepanelen": {
    slug: "beste-plug-in-batterij-met-zonnepanelen",
    eyebrow: "Ranglijst · Zonnepanelen",
    h1: "Beste plug-in batterij met zonnepanelen",
    title: "Beste plug-in batterij voor zonnepanelen (2026) — directe koppeling",
    description:
      "Plug-in batterijen met MPPT-ingang die je balkon- of dakpanelen direct koppelen voor maximaal eigenverbruik. Onze selectie 2026.",
    intro:
      "Nu de saldering afbouwt, is eigenverbruik koning. Een batterij met directe zonnekoppeling (MPPT) slaat je overschot op zonder omweg via het net. We selecteerden de modellen met de beste zonne-integratie.",
    criteria: [
      { label: "MPPT-ingang", detail: "Directe aansluiting van zonnepanelen zonder extra omvormer." },
      { label: "Hoog zonnevermogen", detail: "Verwerkt voldoende Wp aan panelen." },
      { label: "Eigenverbruik-sturing", detail: "Levert exact je verbruik om teruglevering te minimaliseren." },
      { label: "Uitbreidbaar", detail: "Groeit mee als je later panelen bijplaatst." },
    ],
    match: (m) =>
      (m.specs.maxSolarWp ?? 0) > 0 ||
      (m.specs.numMppt ?? 0) > 0 ||
      has(m.verdict.bestFor, /zonnepanelen|zonne/i),
    sortBy: "capacityDesc",
    reason: (m) =>
      (m.specs.numMppt ?? 0) > 0
        ? `${m.specs.numMppt} MPPT-ingangen tot ${m.specs.maxSolarWp ?? "—"} Wp — direct koppelen.`
        : `Geschikt voor combinatie met zonnepanelen voor maximaal eigenverbruik.`,
    faqs: [
      {
        q: "Kan ik mijn zonnepanelen direct op de batterij aansluiten?",
        a: "Ja, mits het model een MPPT-ingang heeft. Dan koppel je de panelen rechtstreeks aan de batterij zonder aparte omvormer. Modellen zonder MPPT laad je indirect via het stopcontact.",
      },
      {
        q: "Hoeveel eigenverbruik haal ik met een batterij?",
        a: "Zonder batterij gebruik je doorgaans 30–40% van je opgewekte zonnestroom zelf. Met een goed gedimensioneerde batterij stijgt dit naar 60–80%, wat met de afbouwende saldering steeds waardevoller wordt.",
      },
      {
        q: "Welke capaciteit past bij mijn zonnepanelen?",
        a: "Een vuistregel: kies een batterijcapaciteit van ongeveer de helft van je gemiddelde dagelijkse zonneproductie. Voor 8–12 panelen is 2–4 kWh meestal een goede match.",
      },
    ],
    related: ["dynamische-tarieven", "balkon"],
  },

  noodstroom: {
    slug: "beste-plug-in-batterij-noodstroom",
    eyebrow: "Ranglijst · Noodstroom",
    h1: "Beste plug-in batterij met noodstroom",
    title: "Beste plug-in batterij met noodstroom (2026) — back-up bij stroomuitval",
    description:
      "Plug-in batterijen met off-grid uitgang die bij stroomuitval automatisch je apparaten voeden. Onze selectie 2026.",
    intro:
      "Wil je bij een stroomstoring doorwerken of je koelkast draaiend houden? Dan heb je een batterij met off-grid uitgang nodig. We selecteerden de modellen met de beste back-upfunctie.",
    criteria: [
      { label: "Off-grid uitgang", detail: "Levert stroom door bij netuitval." },
      { label: "Voldoende vermogen", detail: "Genoeg watt voor je belangrijkste apparaten." },
      { label: "Snelle omschakeling", detail: "Neemt de last over zonder onderbreking." },
      { label: "Reservecapaciteit", detail: "Reserveert lading specifiek voor noodgevallen." },
    ],
    match: (m) => (m.specs.offGridPorts ?? 0) > 0 || (m.specs.offGridW ?? 0) > 0,
    sortBy: "score",
    reason: (m) =>
      `Off-grid uitgang tot ${m.specs.offGridW ?? m.specs.maxOutputW} W — voedt je apparaten bij uitval.`,
    faqs: [
      {
        q: "Werkt een plug-in batterij als noodstroom bij stroomuitval?",
        a: "Alleen modellen met een aparte off-grid uitgang. Een gewone plug-in batterij schakelt bij netuitval uit om veiligheidsredenen. Modellen met off-grid poort voeden specifiek aangesloten apparaten door.",
      },
      {
        q: "Hoeveel apparaten kan ik op noodstroom draaien?",
        a: "Dat hangt af van het off-grid vermogen. Met 2000–2500 W kun je een koelkast, verlichting, router en laptops tegelijk voeden. Een warmtepomp of fornuis vraagt meer en past meestal niet.",
      },
      {
        q: "Schakelt de noodstroom automatisch in?",
        a: "Bij de meeste modellen met off-grid poort schakelt de back-up automatisch en vrijwel naadloos in. Controleer de omschakeltijd in de specificaties als je gevoelige apparatuur wilt beschermen.",
      },
    ],
    related: ["dynamische-tarieven", "grote-capaciteit"],
  },

  "grote-capaciteit": {
    slug: "beste-plug-in-batterij-grote-capaciteit",
    eyebrow: "Ranglijst · Grote capaciteit",
    h1: "Beste plug-in batterij met grote capaciteit",
    title: "Beste grote plug-in batterij (2026) — uitbreidbaar tot tientallen kWh",
    description:
      "Plug-in batterijen met hoge en uitbreidbare capaciteit voor grotere woningen, warmtepompen en hoog dagverbruik. Onze selectie 2026.",
    intro:
      "Heb je een groot huishouden, een warmtepomp of een hoog dagverbruik? Dan wil je een batterij die meegroeit. We selecteerden de modellen met de hoogste en best uitbreidbare capaciteit.",
    criteria: [
      { label: "Hoge basiscapaciteit", detail: "Voldoende kWh voor een grote woning." },
      { label: "Uitbreidbaar", detail: "Koppel extra modules naarmate je behoefte groeit." },
      { label: "Hoog continu vermogen", detail: "Draait zware apparaten zoals een warmtepomp." },
      { label: "Lange levensduur", detail: "Veel laadcycli voor jaren intensief gebruik." },
    ],
    match: (m) =>
      m.specs.expandable === true ||
      (m.specs.maxCapacityKwh ?? 0) >= 10 ||
      m.specs.capacityKwh >= 4,
    sortBy: "capacityDesc",
    reason: (m) =>
      m.specs.expandable
        ? `Uitbreidbaar tot ${m.specs.maxCapacityKwh ?? "—"} kWh — groeit mee met je verbruik.`
        : `${m.specs.capacityKwh} kWh basis voor hoog dagverbruik.`,
    faqs: [
      {
        q: "Hoe groot moet mijn batterij zijn bij een warmtepomp?",
        a: "Een warmtepomp vraagt continu vermogen. Kies een model met minimaal 2000–2500 W continu vermogen en voldoende capaciteit (vanaf 5 kWh) om de avondpiek te overbruggen.",
      },
      {
        q: "Kan ik een plug-in batterij later uitbreiden?",
        a: "Bij uitbreidbare modellen koppel je extra batterijmodules zonder een nieuw systeem te kopen. Sommige modellen groeien zo door tot tientallen kWh.",
      },
      {
        q: "Is een grote plug-in batterij niet te duur?",
        a: "De startprijs ligt hoger, maar bij hoog dagverbruik of een warmtepomp is de terugverdientijd vaak gunstiger doordat je meer zelf opgewekte of goedkoop geladen energie benut.",
      },
    ],
    related: ["met-zonnepanelen", "noodstroom"],
  },
};

export const USE_CASE_LIST = Object.values(USE_CASES);
