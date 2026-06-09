export type SectionNode =
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "callout"; variant: "tip" | "warning" | "info"; title: string; text: string }
  | { type: "table"; headers: string[]; rows: string[][] };

export interface BlogArticle {
  slug: string;
  title: string;
  description: string;
  publishDate: string; // ISO — articles with a future date are hidden until that date
  lastModified?: string;
  category: "gids" | "nieuws" | "vergelijking" | "installatie" | "financieel";
  tags: string[];
  readingTimeMin: number;
  coverAlt?: string;
  sections: SectionNode[];
  faqs: { q: string; a: string }[];
}

export const ARTICLES: BlogArticle[] = [
  // ─── Artikel 1 ────────────────────────────────────────────────────────────
  {
    slug: "plug-in-batterij-installeren-vergunning-2026",
    title: "Plug-in batterij installeren zonder vergunning — wat mag je in 2026?",
    description:
      "Wanneer heb je een vergunning nodig voor een thuisbatterij? We leggen precies uit wat de regels zijn, welke systemen vergunningsvrij zijn en wat je als huurder mag.",
    publishDate: "2026-06-10",
    category: "installatie",
    tags: ["installatie", "vergunning", "regelgeving", "huurder"],
    readingTimeMin: 6,
    coverAlt: "Plug-in batterij aangesloten op stopcontact in woonkamer",
    sections: [
      {
        type: "p",
        text: "Een plug-in thuisbatterij kopen en gewoon aansluiten op je stopcontact — klinkt simpel. Maar zodra je begint te zoeken, duiken er vragen op: heb ik een vergunning nodig? Mag dit wel in een huurwoning? En wat als mijn netbeheerder vragen stelt? In dit artikel zetten we de regels voor 2026 op een rij.",
      },
      {
        type: "h2",
        text: "Plug-in vs. vast gemonteerd: een cruciaal verschil",
      },
      {
        type: "p",
        text: "De Nederlandse wetgeving maakt onderscheid tussen twee typen thuisbatterijen. Een vast gemonteerd systeem — denk aan een Victron of SolarEdge die via een installateur op je meterkast wordt aangesloten — valt onder elektrische werkzaamheden die een erkend installateur vereisen en soms een omgevingsvergunning nodig hebben.",
      },
      {
        type: "p",
        text: "Een plug-in thuisbatterij werkt anders: je steekt hem in een gewoon stopcontact (230V, max. 16A) en het apparaat stuurt maximaal 3.680 watt terug het net op. Dit valt juridisch gezien onder zogenaamd 'kleinverbruik' en is gelijkgesteld aan andere consumentenapparaten zoals een wasdroger of omvormer. Geen vergunning vereist.",
      },
      {
        type: "callout",
        variant: "info",
        title: "De gouden regel",
        text: "Sluit je de batterij aan via een gewoon stopcontact (schuko, max. 16A) en levert het systeem niet meer dan 3.680 W terug? Dan heb je in vrijwel alle Nederlandse gemeenten geen vergunning nodig.",
      },
      {
        type: "h2",
        text: "Wat zegt de netbeheerder?",
      },
      {
        type: "p",
        text: "Netbeheerders als Enexis, Liander en Stedin hanteren de zogenaamde 'aansluitwaarde' als grens. Zolang de teruglevering via je bestaande aansluiting verloopt en de maximale stroomsterkte van 16A per fase niet overschrijdt, hoef je de batterij niet te melden. Dit geldt voor alle gangbare plug-in modellen van Anker Solix, EcoFlow, Marstek, Zendure en vergelijkbare merken.",
      },
      {
        type: "p",
        text: "Sommige netbeheerders vragen om een vrijwillige melding — dit is geen verplichting maar helpt hen het net te balanceren. Zie de website van je regionale netbeheerder voor de actuele procedure.",
      },
      {
        type: "h2",
        text: "Mag je een plug-in batterij in een huurwoning gebruiken?",
      },
      {
        type: "p",
        text: "Technisch gezien: ja, in de meeste gevallen. Een plug-in batterij is een verplaatsbaar apparaat dat geen permanente aanpassing aan de woning vereist. Je verhuurder hoeft hier geen toestemming voor te geven, net zoals je geen toestemming nodig hebt voor een vaatwasser of een airconditioner die je inplugt.",
      },
      {
        type: "p",
        text: "Let wel op twee dingen: (1) Controleer je huurcontract op clausules over stroomlevering of zonnepanelen — sommige verhuurders hebben hier aanvullende regels over. (2) Als je ook zonnepanelen op het balkon hebt, gelden er aparte regels voor de aansluiting hiervan.",
      },
      {
        type: "callout",
        variant: "warning",
        title: "Veiligheid gaat voor",
        text: "Gebruik altijd een geaard stopcontact (randaarde). Gebruik geen verlengsnoer of stekkerdoos tenzij deze expliciet geschikt is voor hoge continue belasting (minimaal 16A geaard). Goedkope verlengsnoeren kunnen oververhit raken.",
      },
      {
        type: "h2",
        text: "Opstelling en brandveiligheid",
      },
      {
        type: "p",
        text: "Een thuisbatterij bevat lithium-ijzerfosfaat (LiFePO4) cellen — dit is het veiligste lithiumtype, met een veel lagere brand- en explosiekans dan de lithiumcellen in je telefoon of laptop. Toch gelden er praktische richtlijnen:",
      },
      {
        type: "ul",
        items: [
          "Plaats de batterij niet direct naast brandbare materialen (karton, gordijnen, papier).",
          "Zorg voor minimaal 10 cm vrije ruimte rondom het apparaat.",
          "Vermijd opslag in een ruimte die boven de 40°C uitkomt (zolder in de zomer kan te warm worden).",
          "In de garage is prima, mits droog en geventileerd.",
          "Controleer de stekker en het snoer regelmatig op tekenen van slijtage.",
        ],
      },
      {
        type: "h2",
        text: "Per situatie: wat mag er?",
      },
      {
        type: "table",
        headers: ["Situatie", "Vergunning nodig?", "Bijzonderheden"],
        rows: [
          ["Koopwoning, plug-in via stopcontact", "Nee", "Geen melding vereist"],
          ["Huurwoning, plug-in via stopcontact", "Nee", "Check huurcontract op stroomclausules"],
          ["Appartement (VvE)", "Nee", "Wel verstandig om VvE te informeren"],
          ["Vast gemonteerde accu op meterkast", "Mogelijk ja", "Erkend installateur vereist"],
          ["Balkon-zonnepanelen + batterij", "Nee (< 800W paneel)", "Melding aan netbeheerder aanbevolen"],
        ],
      },
      {
        type: "h2",
        text: "Conclusie",
      },
      {
        type: "p",
        text: "Voor de overgrote meerderheid van Nederlandse huishoudens is een plug-in thuisbatterij gewoon aansluiten en klaar. Geen vergunning, geen installateur, geen gedoe. Kies een model dat aan de 16A-norm voldoet (alle modellen in onze database doen dit), stop de stekker in een geaard stopcontact en je bent klaar. Twijfel je toch? Kijk op de website van je gemeenten of netbeheerder voor de lokale regels.",
      },
    ],
    faqs: [
      {
        q: "Heb ik een vergunning nodig voor een plug-in thuisbatterij?",
        a: "Nee. Plug-in thuisbatterijen (max. 16A / 3.680W) vallen onder consumentenapparaten en zijn vergunningsvrij in alle Nederlandse gemeenten.",
      },
      {
        q: "Mag ik een thuisbatterij gebruiken in een huurwoning?",
        a: "Ja. Een plug-in batterij is een verplaatsbaar apparaat dat geen permanente aanpassing vereist. Check je huurcontract voor eventuele clausules over stroomlevering.",
      },
      {
        q: "Moet ik mijn batterij melden bij de netbeheerder?",
        a: "Een wettelijke meldplicht is er niet voor plug-in systemen onder 16A. Sommige netbeheerders vragen om een vrijwillige melding ter informatie.",
      },
      {
        q: "Op welke plek in huis mag ik een batterij plaatsen?",
        a: "Overal mits goed geventileerd, niet te warm (max. 40°C) en niet direct naast brandbare materialen. Garage, meterkast of woonkamer zijn allemaal prima.",
      },
      {
        q: "Mag een batterij op een verlengsnoer?",
        a: "Alleen op een geaard verlengsnoer dat minimaal 16A continue aankan. Goedkope verlengsnoeren zijn niet geschikt en kunnen oververhitten.",
      },
    ],
  },

  // ─── Artikel 2 ────────────────────────────────────────────────────────────
  {
    slug: "dynamische-stroomtarieven-plug-in-batterij-terugverdientijd",
    title: "Dynamische stroomtarieven en je plug-in batterij — zo bereken je de terugverdientijd",
    description:
      "Met dynamische tarieven van Tibber of ANWB Energie laad je 's nachts goedkoop en lever je overdag duur terug. We rekenen uit wanneer een plug-in batterij zichzelf terugverdient.",
    publishDate: "2026-06-17",
    category: "financieel",
    tags: ["financieel", "dynamische tarieven", "terugverdientijd", "Tibber", "ROI"],
    readingTimeMin: 7,
    coverAlt: "Grafiek met dynamische stroomtarieven en batterij laadtijden",
    sections: [
      {
        type: "p",
        text: "Vroeger was stroom simpel: je betaalde een vast tarief per kWh, dag en nacht hetzelfde. Dat tijdperk is voorbij. Met dynamische stroomcontracten — aangeboden door Tibber, ANWB Energie, Zonneplan en anderen — schommelt de prijs per uur mee met de Europese stroombeurs. En precies daar zit de kans voor een plug-in thuisbatterij.",
      },
      {
        type: "h2",
        text: "Wat zijn dynamische stroomtarieven?",
      },
      {
        type: "p",
        text: "Dynamische tarieven zijn gekoppeld aan de day-ahead marktprijs op de EPEX SPOT beurs. Die prijzen worden elke dag om 13:00 bekendgemaakt voor de 24 uur daarna. In de praktijk betekent dit: 's nachts (02:00–06:00) is stroom vaak goedkoop of zelfs negatief geprijsd, terwijl de ochtend- en avondpiek (08:00–10:00 en 17:00–20:00) duur kan zijn.",
      },
      {
        type: "callout",
        variant: "info",
        title: "Gemiddelde prijsverschil in 2025",
        text: "Het gemiddelde dagelijkse verschil tussen de goedkoopste en duurste uren bedroeg in 2025 circa €0,18–€0,28 per kWh (inclusief energiebelasting en nettarieven). Op piesdagen met veel windenergie liep dit op tot meer dan €0,50 per kWh.",
      },
      {
        type: "h2",
        text: "Hoe profiteert een batterij van dynamische tarieven?",
      },
      {
        type: "p",
        text: "De theorie is eenvoudig: laad de batterij wanneer de stroom goedkoop is (of negatief geprijsd), en gebruik die opgeslagen energie wanneer de stroom duur is. Dit heet 'arbitrage'. Een batterij van 2 kWh die dagelijks één volledig laad-/ontlaadcyclus doet met een prijsverschil van €0,20 per kWh levert:",
      },
      {
        type: "table",
        headers: ["Scenario", "Capaciteit", "Prijsverschil", "Dagelijkse besparing", "Jaarlijkse besparing"],
        rows: [
          ["Bescheiden", "1,5 kWh bruikbaar", "€0,15/kWh", "€0,23", "€82"],
          ["Gemiddeld", "2,0 kWh bruikbaar", "€0,22/kWh", "€0,44", "€161"],
          ["Optimaal", "3,0 kWh bruikbaar", "€0,28/kWh", "€0,84", "€307"],
        ],
      },
      {
        type: "p",
        text: "Houd er rekening mee dat een laad-/ontlaadcyclus niet gratis is: elke batterij heeft een eindige levensduur uitgedrukt in cycli. Een batterij met 6.000 cycli en een aanschafprijs van €900 heeft een cycluskost van €0,15 per cyclus — dit moet je aftrekken van de arbitrageopbrengst.",
      },
      {
        type: "h2",
        text: "Welke modellen ondersteunen dynamische tarieven?",
      },
      {
        type: "p",
        text: "Niet alle plug-in batterijen kunnen automatisch laden op goedkope uren. Je hebt daarvoor een model nodig dat ofwel een eigen app met tarief-koppeling heeft, of werkt met een smart home-koppeling (Home Assistant, Tibber Pulse, P1-meter).",
      },
      {
        type: "ul",
        items: [
          "Anker Solix Solarbank 2 Pro — heeft ingebouwde dynamische tariefintegratie via de Solix-app (Tibber, ENTSO-E).",
          "Zendure SolarFlow — werkt via API-koppeling met Home Assistant voor tariefgestuurde oplading.",
          "Marstek Venus E — ondersteunt tijdgestuurde oplading via de app, handmatig configureerbaar.",
          "EcoFlow PowerStream — smart schedule via EcoFlow-app, Tibber-koppeling in beta.",
        ],
      },
      {
        type: "h2",
        text: "De echte terugverdientijd berekenen",
      },
      {
        type: "p",
        text: "Een eerlijke berekening houdt rekening met: (1) aanschafprijs na eventuele korting, (2) jaarlijkse arbitrageopbrengst op basis van historische prijsdata, (3) cycluskost op basis van levensduur, (4) degradatie van de batterij (~2–3% capaciteitsverlies per jaar bij LiFePO4).",
      },
      {
        type: "callout",
        variant: "tip",
        title: "Praktijkregel",
        text: "Een plug-in batterij verdient zichzelf terug in 3–6 jaar bij dynamische tarieven, afhankelijk van het model en je energieprofiel. Met zonnepanelen erbij (eigenverbruik optimalisatie) kan dit 2–4 jaar zijn.",
      },
      {
        type: "h2",
        text: "Is dynamisch altijd beter dan vast?",
      },
      {
        type: "p",
        text: "Niet per se. Bij een vast tarief van €0,22 kWh en een dynamisch contract waarbij je gemiddeld €0,19 betaalt maar soms €0,35, is de uitkomst afhankelijk van hoe slim je je batterij inzet. Zonder automatisering is dynamisch riskant — je kunt per abuis laden op de duurste uren. Met een goed geconfigureerde automatisering win je structureel.",
      },
      {
        type: "p",
        text: "Onze conclusie: dynamische tarieven + plug-in batterij is een krachtige combinatie, maar vereist een model met goede software of bereidheid om een home automation-setup te maken.",
      },
    ],
    faqs: [
      {
        q: "Welk dynamisch stroomcontract werkt het best met een plug-in batterij?",
        a: "Tibber is momenteel het meest geïntegreerd met populaire batterijmerken via API. ANWB Energie Dynamisch en Zonneplan bieden ook day-ahead pricing maar hebben minder directe app-integraties.",
      },
      {
        q: "Kan ik geld verdienen met een plug-in batterij via dynamische tarieven?",
        a: "'Verdienen' in de zin van netto inkomsten is moeilijk — je bespaart op je stroomrekening maar levert doorgaans niet terug aan het net via een thuisbatterij. De besparing zit in het verschil tussen goedkoop laden en duur stroomverbruik vermijden.",
      },
      {
        q: "Hoe groot moet mijn batterij zijn voor zinvolle arbitrage?",
        a: "Minimaal 1,5 kWh bruikbare capaciteit is zinvol. Boven de 3 kWh wordt de jaarlijkse besparing significant (€200+). Grotere capaciteit loont meer bij huishoudens met een hoog dagverbruik.",
      },
      {
        q: "Heb ik Home Assistant nodig voor dynamische sturing?",
        a: "Niet per se. Modellen van Anker Solix en EcoFlow bieden ingebouwde tariefintegratie via hun eigen app. Home Assistant biedt meer controle maar vereist technische kennis.",
      },
      {
        q: "Wat zijn negatieve stroomprijzen en kan ik daar echt van profiteren?",
        a: "Ja — bij negatieve prijzen betaalt het stroomnet jou om stroom te verbruiken. Je batterij volladen op die momenten is gratis, of zelfs winstgevend. Dit komt gemiddeld 50–100 uur per jaar voor in Nederland.",
      },
    ],
  },

  // ─── Artikel 3 ────────────────────────────────────────────────────────────
  {
    slug: "saldering-afgebouwd-wat-betekent-dit-voor-jouw-batterij",
    title: "Saldering afgebouwd — wat betekent dit voor jouw plug-in batterij investering?",
    description:
      "De salderingsregeling wordt stap voor stap afgebouwd tot 2031. We leggen uit wat dit betekent voor zonnepaneelhouders en waarom een plug-in batterij nu interessanter is dan ooit.",
    publishDate: "2026-06-24",
    category: "financieel",
    tags: ["saldering", "zonnepanelen", "financieel", "wetgeving", "eigenverbruik"],
    readingTimeMin: 6,
    coverAlt: "Zonnepanelen op dak van woonhuis in Nederland met bewolkte lucht",
    sections: [
      {
        type: "p",
        text: "Wie zonnepanelen op zijn dak heeft, kende jarenlang één zekerheid: teruggeleverde stroom werd 1-op-1 verrekend met de stroom die je afnam. Die salderingsregeling loopt nu af. Vanaf 2025 wordt de compensatie jaarlijks verlaagd, en in 2031 is saldering volledig verdwenen. Voor mensen met zonnepanelen — en voor iedereen die er nog over nadenkt — heeft dit grote gevolgen.",
      },
      {
        type: "h2",
        text: "Wat was de salderingsregeling?",
      },
      {
        type: "p",
        text: "Saldering hield in dat je de stroom die je terugleverde aan het net, mocht aftrekken van de stroom die je afnam. Leverde je op een zonnige middag 10 kWh terug en gebruikte je die avond 10 kWh, dan betaalde je effectief niets over die 20 kWh. De netbeheerder behandelde het net als een 'virtuele batterij'.",
      },
      {
        type: "p",
        text: "Dit was financieel erg aantrekkelijk: je kreeg de volle retailprijs (inclusief energiebelasting en netkosten) als compensatie voor teruggeleverde stroom, terwijl de werkelijke marktwaarde een fractie daarvan was.",
      },
      {
        type: "h2",
        text: "Het afbouwschema",
      },
      {
        type: "table",
        headers: ["Jaar", "Salderingspercentage", "Wat je nog terugkrijgt bij €0,25/kWh"],
        rows: [
          ["2025", "64%", "€0,16/kWh"],
          ["2026", "54%", "€0,14/kWh"],
          ["2027", "44%", "€0,11/kWh"],
          ["2028", "34%", "€0,09/kWh"],
          ["2029", "24%", "€0,06/kWh"],
          ["2030", "14%", "€0,04/kWh"],
          ["2031+", "0%", "Alleen teruglevertarief (~€0,04–€0,07/kWh)"],
        ],
      },
      {
        type: "callout",
        variant: "warning",
        title: "Wat dit betekent in euro's",
        text: "Een gemiddeld gezin met 10 zonnepanelen (3.500 kWh/jaar) dat de helft teruglevert aan het net, verliest door de afbouw van saldering tot 2031 cumulatief €400–€600 aan vergoeding ten opzichte van de oude regeling.",
      },
      {
        type: "h2",
        text: "Waarom is eigenverbruik nu zo belangrijk?",
      },
      {
        type: "p",
        text: "Als je de stroom die je zelf opwekt ook zelf gebruikt, hoef je die niet terug te leveren — en hoef je er ook geen lage terugleververgoeding voor te accepteren. In plaats van 4 cent per kWh te ontvangen voor teruggeleverde stroom, vermijd je het kopen van stroom voor 25–30 cent. Dat scheelt tot 20–25 cent per kWh.",
      },
      {
        type: "p",
        text: "Precies hier komt de plug-in thuisbatterij in beeld. Overdag genereren je panelen meer dan je verbruikt — die surplus sla je op in de batterij. 's Avonds en 's nachts gebruik je die opgeslagen energie. Je eigenverbruikspercentage stijgt van typisch 30–40% naar 60–80%. Elke extra kWh die je zelf gebruikt in plaats van teruglevert is 20–25 cent waard.",
      },
      {
        type: "h2",
        text: "De rekensommen",
      },
      {
        type: "p",
        text: "Stel: je hebt 12 zonnepanelen (4.200 kWh/jaar productie), je verbruikt 3.800 kWh per jaar en je levert nu nog 2.000 kWh terug. Met een batterij van 3 kWh kun je typisch 600–900 kWh extra per jaar zelf gebruiken in plaats van terugleveren.",
      },
      {
        type: "ul",
        items: [
          "Extra eigenverbruik: 750 kWh/jaar (middenscenario)",
          "Waardesprong per kWh: €0,25 (kopen) – €0,06 (saldering 2026) = €0,19",
          "Jaarlijkse extra besparing: 750 × €0,19 = €143/jaar",
          "Batterij aanschafprijs: €700–€1.100",
          "Terugverdientijd: 5–8 jaar",
        ],
      },
      {
        type: "callout",
        variant: "tip",
        title: "Hoe meer de saldering daalt, hoe beter de businesscase",
        text: "In 2031, wanneer saldering nul is, stijgt de jaarlijkse besparing in ons rekenvoorbeeld naar €187/jaar (€0,25 – €0,05 teruglevertarief = €0,20 per kWh). De batterij wordt elk jaar een betere investering naarmate de saldering verder daalt.",
      },
      {
        type: "h2",
        text: "Plug-in batterij als alternatief voor grotere thuisopslag",
      },
      {
        type: "p",
        text: "Een vaste thuisaccu zoals een Victron of SolarEdge Home Battery kost €5.000–€12.000 inclusief installatie. Een plug-in alternatief kost €700–€1.500 en is zelf te installeren. De capaciteit is kleiner (1,5–5 kWh vs 5–15 kWh), maar voor een gemiddeld huishouden is dat vaak voldoende om het eigenverbruik significant te verhogen.",
      },
      {
        type: "p",
        text: "De plug-in batterij is hiermee voor veel huishoudens de meest toegankelijke manier om de impact van de salderingsafbouw op te vangen — zonder grote investering of ingewikkelde installatie.",
      },
    ],
    faqs: [
      {
        q: "Wanneer stopt saldering volledig?",
        a: "Per 1 januari 2031 is de salderingsregeling volledig afgebouwd. Daarna ontvang je alleen nog het gangbare teruglevertarief van je energieleverancier, dat doorgaans 3–8 cent per kWh bedraagt.",
      },
      {
        q: "Heb ik zonnepanelen nodig voor een plug-in batterij?",
        a: "Nee. Zonder zonnepanelen kun je de batterij inzetten voor tarief-arbitrage (goedkoop laden, duur verbruik vermijden). Maar de combinatie zonnepanelen + batterij levert de beste financiële resultaten.",
      },
      {
        q: "Hoe groot moet mijn batterij zijn om de salderingsafbouw op te vangen?",
        a: "Voor een gemiddeld gezin met 8–14 zonnepanelen is een batterij van 2–4 kWh capaciteit een goede match. Groter is niet altijd beter: een te grote batterij laadt 's zomers nooit volledig op.",
      },
      {
        q: "Verlies ik mijn salderingsrechten als ik een batterij aanschaf?",
        a: "Nee. De salderingsafbouw is wettelijk bepaald en geldt voor iedereen ongeacht of je een batterij hebt of niet. Een batterij beïnvloedt je salderingsrecht niet.",
      },
      {
        q: "Welk merk plug-in batterij werkt het best samen met zonnepanelen?",
        a: "Modellen van Anker Solix (Solarbank 2), Zendure (SolarFlow Hub) en EcoFlow (PowerStream) zijn specifiek ontworpen voor combinatie met balkon- of dakzonnepanelen en bieden directe zonnekoppeling.",
      },
    ],
  },
];

/** Returns only articles whose publishDate has passed. */
export function getPublishedArticles(now = new Date()): BlogArticle[] {
  return ARTICLES.filter((a) => new Date(a.publishDate) <= now).sort(
    (a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime(),
  );
}

export function getArticle(slug: string): BlogArticle | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

export const CATEGORY_LABELS: Record<BlogArticle["category"], string> = {
  gids: "Koopgids",
  nieuws: "Nieuws",
  vergelijking: "Vergelijking",
  installatie: "Installatie",
  financieel: "Financieel",
};
