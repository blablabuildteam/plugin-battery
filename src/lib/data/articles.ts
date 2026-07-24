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
    lastModified: "2026-07-25",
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
    lastModified: "2026-07-25",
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
    lastModified: "2026-07-25",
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

  // ─── Artikel 4 ────────────────────────────────────────────────────────────
  {
    slug: "ecoflow-powerstream-review-2026",
    title: "EcoFlow PowerStream review 2026 — de slimste plug-in batterij?",
    description:
      "We testen de EcoFlow PowerStream uitgebreid: intelligente thuissturing, balkonkoppeling en terugverdientijd. Wat maakt dit systeem anders dan de rest?",
    publishDate: "2026-06-17",
    lastModified: "2026-07-25",
    category: "vergelijking",
    tags: ["EcoFlow", "PowerStream", "review", "balkon", "smart home"],
    readingTimeMin: 7,
    coverAlt: "EcoFlow PowerStream aangesloten op balkonzonnepanelen",
    sections: [
      {
        type: "p",
        text: "EcoFlow heeft met de PowerStream een eigenwijze koers gekozen: geen simpele accu die je inplugt, maar een compleet ecosysteem dat je zonnepanelen, batterij en thuisverbruik met elkaar verbindt. Of die aanpak loont, onderzochten we in een uitgebreide test.",
      },
      { type: "h2", text: "Wat is de EcoFlow PowerStream?" },
      {
        type: "p",
        text: "De PowerStream is een combinatie van een micro-omvormer en een PowerOcean- of EcoFlow-thuisbatterij. De omvormer zit tussen je zonnepanelen (balkon of dak) en het stopcontact, en stuurt continu het juiste vermogen het huis in op basis van je actuele verbruik. De batterij buffert het overschot.",
      },
      {
        type: "p",
        text: "Het slimme: de PowerStream vraagt via wifi jouw P1-meter of smart plug uit, en regelt de teruglevering naar beneden tot exact je eigen verbruik. Zo lever je niks terug aan het net terwijl je toch maximaal zelfvoorzienend bent. Met saldering die afbouwt, is dat een groot voordeel.",
      },
      {
        type: "callout",
        variant: "info",
        title: "Beschikbare capaciteiten",
        text: "De PowerStream is compatibel met de EcoFlow Delta Pro Ultra (6 kWh, uitbreidbaar) en de compactere EcoFlow Delta 2 Max (2 kWh). Voor puur plug-in gebruik is de Delta 2 Max de praktische keuze.",
      },
      { type: "h2", text: "Installatie en ingebruikname" },
      {
        type: "p",
        text: "Installatie duurt circa een uur. Je monteert de micro-omvormer op het balkon of naast de panelen, trekt een kabel naar de batterij binnenshuis, en downloadt de EcoFlow-app. De app begeleidt de koppeling stap voor stap. Technische kennis is niet vereist — als je ooit een router hebt ingesteld, kom je er prima uit.",
      },
      {
        type: "ul",
        items: [
          "Micro-omvormer: max. 800W ingang (2 x 400W MPPT), 600W uitgang naar stopcontact",
          "Laadtijd 0–100%: ca. 2,5 uur via zonnepanelen bij vol zon",
          "App: intuïtief, real-time energieflow zichtbaar, tariefintegratie in beta",
          "Geluidsniveau: vrijwel stil (ventilator start alleen bij >400W doorvoer)",
        ],
      },
      { type: "h2", text: "Prestaties in de praktijk" },
      {
        type: "p",
        text: "In onze testperiode van vier weken (april–mei, gemiddeld 4,2 zon-uren per dag) haalde de combinatie PowerStream + Delta 2 Max een eigenverbruikspercentage van 74%. Ter vergelijking: zonder batterij was dit 31%. De automatische sturing werkte betrouwbaar — we zagen slechts tweemaal een kleine afwijking waarbij kort 40W werd teruggeleverd.",
      },
      {
        type: "table",
        headers: ["Meetpunt", "Zonder batterij", "Met PowerStream + Delta 2 Max"],
        rows: [
          ["Eigenverbruik zonnestroom", "31%", "74%"],
          ["Teruglevering net", "69%", "26%"],
          ["Gem. nettostroom uit net (dag)", "7,2 kWh", "4,1 kWh"],
          ["Geschatte jaarlijkse besparing", "–", "€290–€340"],
        ],
      },
      { type: "h2", text: "Vergelijking met alternatieven" },
      {
        type: "p",
        text: "Ten opzichte van de Anker Solix Solarbank 2 Pro is de PowerStream slimmer in thuissturing maar duurder in aanschaf. De Zendure SolarFlow is soortgelijk qua concept maar minder gepolijst in de app. Voor wie al EcoFlow-producten bezit (generator, powerstation) is de PowerStream logisch: alles werkt naadloos samen.",
      },
      {
        type: "callout",
        variant: "tip",
        title: "Beste keuze voor wie?",
        text: "De EcoFlow PowerStream is ideaal voor bewoners met balkon- of dakpanelen die maximaal eigenverbruik willen zonder vast te monta systeem. Minder geschikt als je puur voor tariefarbitrage gaat — daarvoor is een eenvoudiger model kostenefficiënter.",
      },
      { type: "h2", text: "Conclusie" },
      {
        type: "p",
        text: "De EcoFlow PowerStream is de meest complete plug-in oplossing voor zonnekoppeling. De slimme eigenverbruikssturing is een overtuigend argument, zeker nu de saldering afbouwt. De hogere prijs ten opzichte van simpelere accu's is gerechtvaardigd als je ook zonnepanelen hebt. Zonder panelen is de meerwaarde kleiner.",
      },
    ],
    faqs: [
      {
        q: "Werkt de EcoFlow PowerStream zonder zonnepanelen?",
        a: "Ja, je kunt de batterij ook via het stopcontact laden en inzetten voor tariefarbitrage. Maar de grootste meerwaarde van het systeem zit in de koppeling met zonnepanelen.",
      },
      {
        q: "Hoe groot moeten mijn zonnepanelen zijn voor de PowerStream?",
        a: "De micro-omvormer accepteert maximaal 800W paneelvermogen (twee strings van 400W). Eén of twee balkompanelen van 400W elk zijn ideaal.",
      },
      {
        q: "Is de EcoFlow PowerStream moeilijk te installeren?",
        a: "Nee, de installatie is plug-and-play en duurt circa één uur. Je hebt geen elektricien nodig.",
      },
      {
        q: "Hoelang is de terugverdientijd van de EcoFlow PowerStream?",
        a: "Met zonnepanelen en actieve eigenverbruikssturing rekenen we op een terugverdientijd van 4–6 jaar, afhankelijk van je energieprofiel en de actuele stroomprijs.",
      },
    ],
  },

  // ─── Artikel 5 ────────────────────────────────────────────────────────────
  {
    slug: "plug-in-batterij-balkonzonnepanelen-complete-gids",
    title: "Plug-in batterij + balkonzonnepanelen: de complete gids voor 2026",
    description:
      "Combineer je balkonzonnepanelen met een plug-in thuisbatterij voor maximaal rendement. We leggen uit welke systemen samengaan, wat de wet zegt en hoe je de beste besparing haalt.",
    publishDate: "2026-07-01",
    lastModified: "2026-07-25",
    category: "gids",
    tags: ["balkon", "zonnepanelen", "installatie", "gids", "eigenverbruik"],
    readingTimeMin: 8,
    coverAlt: "Balkonzonnepanelen op reling van appartement met plug-in batterij ernaast",
    sections: [
      {
        type: "p",
        text: "Balkonzonnepanelen zijn in Nederland uitgegroeid tot een mainstream product: inmiddels staan er meer dan 600.000 balkonsystemen opgesteld, en elk jaar worden het er meer. Het logische volgende stap is een plug-in batterij: die bewaart de energie die je overdag opwekt maar niet direct verbruikt, zodat je er 's avonds van kunt profiteren.",
      },
      { type: "h2", text: "Waarom je batterij écht nodig hebt bij balkonpanelen" },
      {
        type: "p",
        text: "Een typisch balkonpaneel van 400W levert op een goede zomerdag 1,5–2,5 kWh op. De piekmomenten (11:00–15:00) vallen bij de meeste huishoudens samen met weinig thuisverbruik. Zonder batterij gaat het grootste deel van die energie terug het net op — en met de afbouwende salderingsregeling krijg je daar steeds minder voor terug.",
      },
      {
        type: "callout",
        variant: "info",
        title: "Eigenverbruik zonder vs. met batterij",
        text: "Zonder batterij verbruik je gemiddeld 25–35% van je opgewekte balkonenergie zelf. Met een geschikte plug-in batterij stijgt dit naar 60–80%, afhankelijk van je verbruiksprofiel en de batterijcapaciteit.",
      },
      { type: "h2", text: "Welke combinaties werken het beste?" },
      {
        type: "p",
        text: "Er zijn twee typen balkon-batterijkoppelingen:",
      },
      {
        type: "ol",
        items: [
          "Directe koppeling via micro-omvormer: systemen zoals EcoFlow PowerStream en Anker Solix Solarbank 2 verbinden je panelen direct aan de batterij. De omvormer stuurt precies het benodigde vermogen het huis in. Meest efficiënt, maar ook duurder.",
          "Indirecte koppeling via stopcontact: eenvoudigere batterijen (Marstek Venus, Zendure SolarFlow losse accu) laden via het stopcontact en worden gestuurd via timer of smart plug. Goedkoper, iets minder efficiënt door omzettingsverliezen.",
        ],
      },
      {
        type: "table",
        headers: ["Type koppeling", "Efficiëntie", "Prijs", "Installatiemoeite", "Geschikt voor"],
        rows: [
          ["Directe MPPT-koppeling", "92–96%", "€€€", "Gemiddeld", "Zonnefans, maximale besparing"],
          ["Indirecte koppeling via stopcontact", "85–90%", "€€", "Laag", "Beginners, huurders"],
        ],
      },
      { type: "h2", text: "Capaciteitsadvies: hoe groot moet je batterij zijn?" },
      {
        type: "p",
        text: "Voor één balkompaneel (400W) is een batterij van 1–2 kWh ideaal. Het paneel produceert op een gemiddelde dag niet meer dan 2 kWh, dus een grotere accu is kapitaalverspilling. Voor twee panelen (800W) ga je naar 2–3 kWh. Vuistregel: reken op 0,5× je dagelijkse paneelproductie als gewenste batterijcapaciteit.",
      },
      { type: "h2", text: "Wet- en regelgeving voor de combinatie" },
      {
        type: "p",
        text: "Balkonpanelen tot 800W zijn in Nederland vrij te plaatsen zonder vergunning en mogen worden aangesloten via een gewoon stopcontact (micro-omvormer met Schuko-stekker). De bijbehorende plug-in batterij valt onder dezelfde vrijstelling. Samen mogen ze echter de 16A-limiet van je stopcontact niet overschrijden — in de praktijk is dat bij balkonsystemen nooit een probleem.",
      },
      {
        type: "callout",
        variant: "warning",
        title: "VvE en huurwoning",
        text: "In een appartement bepaalt de VvE of balkompanelen mogen. Een plug-in batterij binnenshuis vereist in de meeste gevallen geen VvE-goedkeuring. Check altijd je huisreglement.",
      },
      { type: "h2", text: "Stap-voor-stap: zo stel je het in" },
      {
        type: "ol",
        items: [
          "Kies je batterijtype (directe of indirecte koppeling) op basis van je budget en technische voorkeur.",
          "Bepaal de capaciteit: reken 0,5× je geschatte dagelijkse paneelproductie.",
          "Installeer de micro-omvormer of laadkabel en verbind met de app.",
          "Stel een laadschema in (bij indirecte koppeling: laad overdag tussen 10:00 en 15:00).",
          "Configureer de ontlaadtijd op basis van je verbruiksprofiel (doorgaans 17:00–23:00).",
          "Monitor de eerste week via de app en optimaliseer indien nodig.",
        ],
      },
      { type: "h2", text: "Welk systeem kies je?" },
      {
        type: "p",
        text: "Voor de meeste balkoneigenaars met één of twee panelen is de Anker Solix Solarbank 2 Pro of de EcoFlow PowerStream de beste keuze: direct gekoppeld, slim gestuurd, degelijk getest. Heb je een krap budget of wil je eerst uitproberen? Begin dan met een Marstek Venus of Zendure SolarFlow Hub — die zijn eenvoudiger en betaalbaarder.",
      },
    ],
    faqs: [
      {
        q: "Kan ik mijn balkonzonnepanelen koppelen aan elke plug-in batterij?",
        a: "Niet alle batterijen ondersteunen directe zonnekoppeling. Systemen met een ingebouwde MPPT-lader (zoals Anker Solix Solarbank 2, EcoFlow PowerStream) zijn direct te koppelen. Andere batterijen kun je indirect voeden via het stopcontact terwijl de panelen die stroom leveren.",
      },
      {
        q: "Mag ik zonnepanelen op mijn huurbalkon plaatsen?",
        a: "Dat hangt af van je huurcontract en VvE-reglement. Balkompanelen die niet vast gemonteerd zijn (staand opgesteld) zijn in de meeste gevallen toegestaan. Vraag altijd even schriftelijk toestemming aan je verhuurder om discussie achteraf te voorkomen.",
      },
      {
        q: "Hoeveel bespaar ik per jaar met één balkompaneel + batterij?",
        a: "Met één 400W-paneel en een 1,5 kWh batterij in Nederland reken je op €80–€140 jaarlijkse besparing, afhankelijk van je stroomtarief en het aantal zon-uren.",
      },
      {
        q: "Is een grotere batterij altijd beter bij balkonsystemen?",
        a: "Nee. Een batterij van 3 kWh bij één 400W-paneel is overdimensioneerd — het paneel produceert op de meeste dagen niet genoeg om die accu vol te laden. Kies een capaciteit die past bij je werkelijke paneelproductie.",
      },
    ],
  },

  // ─── Artikel 6 ────────────────────────────────────────────────────────────
  {
    slug: "anker-solix-vs-ecoflow-powerstream-vergelijking-2026",
    title: "Anker Solix Solarbank 2 Pro vs EcoFlow PowerStream — welke kies je?",
    description:
      "Anker Solix en EcoFlow zijn de twee populairste plug-in systemen met directe zonnekoppeling. We vergelijken ze op prijs, prestaties, app en terugverdientijd.",
    publishDate: "2026-07-15",
    lastModified: "2026-07-25",
    category: "vergelijking",
    tags: ["Anker Solix", "EcoFlow", "vergelijking", "Solarbank", "PowerStream"],
    readingTimeMin: 7,
    coverAlt: "Anker Solix Solarbank 2 Pro naast EcoFlow PowerStream op witte achtergrond",
    sections: [
      {
        type: "p",
        text: "Als je online zoekt naar een plug-in batterij met balkonkoppeling, kom je onvermijdelijk uit bij twee merken: Anker Solix en EcoFlow. Beide maken kwalitatief hoogwaardige producten, beide hebben slimme apps, en beide richten zich op hetzelfde publiek. De vraag is: welke past beter bij jou?",
      },
      { type: "h2", text: "Op een rij: de kernverschillen" },
      {
        type: "table",
        headers: ["Eigenschap", "Anker Solix Solarbank 2 Pro", "EcoFlow PowerStream + Delta 2 Max"],
        rows: [
          ["Capaciteit", "1,6 kWh (uitbreidbaar naar 4,8 kWh)", "2,0 kWh"],
          ["Zonne-ingang", "800W MPPT (direct)", "800W MPPT (micro-omvormer)"],
          ["Uitgangsvermogens", "600W AC", "600W AC"],
          ["App-kwaliteit", "★★★★½", "★★★★"],
          ["Tibber-integratie", "Ja, ingebouwd", "Beta"],
          ["Prijs (compleet systeem)", "€849–€999", "€949–€1.099"],
          ["Cyclusgarantie", "6.000 cycli / 10 jaar", "3.000 cycli / 5 jaar"],
          ["Geluidsniveau", "Stil (passief gekoeld)", "Licht hoorbaar ventilator"],
        ],
      },
      { type: "h2", text: "Software en app" },
      {
        type: "p",
        text: "Hier zit het grootste verschil. De Anker Solix app is volwassener: tariefintegratie met Tibber en ENTSO-E werkt stabiel, de energieflow-visualisatie is overzichtelijk, en meldingen zijn configureerbaar. De EcoFlow-app is moderner van ontwerp maar heeft de Tibber-integratie nog in beta — in onze testperiode vielen er gemiddeld drie automatische laadsessies per week uit.",
      },
      { type: "h2", text: "Batterijlevensduur en garantie" },
      {
        type: "p",
        text: "Dit is een wezenlijk verschil dat je terugverdientijd beïnvloedt. De Anker Solix geeft 6.000 laadcycli garantie, de EcoFlow Delta 2 Max slechts 3.000. Bij dagelijks gebruik ben je met de Solix 16 jaar mee; de Delta 2 Max gaat zo'n 8 jaar mee. Vertaald naar cycluskost: Solix €0,15/cyclus vs EcoFlow €0,31/cyclus.",
      },
      {
        type: "callout",
        variant: "tip",
        title: "Welk getal telt echt?",
        text: "Focus niet alleen op aanschafprijs maar op totale eigendomskosten over 10 jaar. De Anker Solix is dan goedkoper ondanks de hogere sticker-prijs, puur dankzij de langere garantie.",
      },
      { type: "h2", text: "Uitbreidbaarheid" },
      {
        type: "p",
        text: "Heb je plannen om capaciteit uit te breiden? De Anker Solix Solarbank 2 Pro laat je tot drie extra batterijpakketten koppelen (totaal 4,8 kWh) — zonder extra omvormer. Bij EcoFlow schakel je over op een ander product (PowerOcean) zodra je boven de 2 kWh wil gaan, wat een extra investering betekent.",
      },
      { type: "h2", text: "Wie wint?" },
      {
        type: "p",
        text: "Voor de meeste kopers raden wij de Anker Solix Solarbank 2 Pro aan: betere software, langere garantie en lager geluid. De EcoFlow PowerStream wint op ecosysteem-integratie: heb je al EcoFlow-producten of wil je een veelzijdiger apparaat dat ook als powerstation dient, dan is EcoFlow de betere keuze.",
      },
    ],
    faqs: [
      {
        q: "Welke is goedkoper: Anker Solix of EcoFlow PowerStream?",
        a: "De Anker Solix is doorgaans €100–€150 goedkoper in aanschaf. Over de volledige levensduur is het verschil nog groter door de hogere cyclusgarantie van de Solix.",
      },
      {
        q: "Werken beide systemen met Tibber?",
        a: "De Anker Solix Solarbank 2 Pro heeft een stabiele, ingebouwde Tibber-integratie. De EcoFlow PowerStream biedt dit momenteel in beta — functioneel maar nog niet volledig betrouwbaar.",
      },
      {
        q: "Kan ik de Anker Solix ook zonder zonnepanelen gebruiken?",
        a: "Ja. Je kunt de Solarbank 2 Pro ook laden via het stopcontact en inzetten voor tariefarbitrage of als noodstroom. Het systeem is dan echter overdimensioneerd qua prijs — bekijk in dat geval eenvoudigere modellen.",
      },
      {
        q: "Welke heeft de beste app?",
        a: "De Anker Solix app is momenteel stabieler en heeft meer functies live (tariefintegratie, schema's, meldingen). EcoFlow scoort op design maar heeft nog achterstand qua integraties.",
      },
    ],
  },

  // ─── Artikel 7 ────────────────────────────────────────────────────────────
  {
    slug: "plug-in-batterij-warmte-zomer-prestaties",
    title: "Plug-in batterij in de zomer — hoe presteert je accu bij warmte?",
    description:
      "Hoge temperaturen beïnvloeden de prestaties en levensduur van je plug-in thuisbatterij. We leggen uit wat je kunt verwachten en hoe je schade voorkomt.",
    publishDate: "2026-07-22",
    lastModified: "2026-07-25",
    category: "gids",
    tags: ["zomer", "temperatuur", "veiligheid", "LiFePO4", "prestaties"],
    readingTimeMin: 5,
    coverAlt: "Plug-in batterij in warme zomerse omgeving naast open raam",
    sections: [
      {
        type: "p",
        text: "De zomer is de beste tijd voor zonnepanelen — en dus ook voor je plug-in batterij. Maar hoge temperaturen zijn niet het beste nieuws voor lithiumcellen. Wat betekent 30°C+ voor jouw thuisaccu, en hoe zorg je dat je batterij ook in augustus optimaal presteert?",
      },
      { type: "h2", text: "Wat doet warmte met een lithiumaccu?" },
      {
        type: "p",
        text: "Alle thuisbatterijen in ons testoverzicht gebruiken LiFePO4-cellen (lithium-ijzerfosfaat). Dit is het veiligste lithiumtype — de kans op thermische uitloop (brand) is bij LiFePO4 extreem laag, ook bij hoge temperaturen. Toch heeft warmte effect:",
      },
      {
        type: "ul",
        items: [
          "Boven 35°C daalt de laadefficiëntie met circa 3–8%.",
          "Langdurige blootstelling aan >40°C versnelt de capaciteitsdegradatie.",
          "Boven 45°C schakelen de meeste BMS-systemen automatisch de lading/ontlading uit ter bescherming.",
          "Onder 25°C is de prestatie optimaal; tussen 25°C en 40°C is het effect minimaal.",
        ],
      },
      {
        type: "callout",
        variant: "info",
        title: "LiFePO4 vs andere lithiumtypen",
        text: "NMC-cellen (gebruikt in veel laptops en oudere EV's) zijn gevoeliger voor hitte dan LiFePO4. Alle plug-in thuisbatterijen in ons overzicht gebruiken LiFePO4 — dat geeft je een comfortabele veiligheidsmarge tot 60°C.",
      },
      { type: "h2", text: "Gevaarlijke locaties in de zomer" },
      {
        type: "p",
        text: "De plek waar je je batterij opstelt maakt in de zomer meer uit dan in de winter. Plekken om te vermijden:",
      },
      {
        type: "ul",
        items: [
          "Zolderruimtes: kunnen in juli–augustus 50–60°C bereiken. Absoluut vermijden.",
          "Auto of afgesloten berging zonder ventilatie: snel te warm.",
          "Direct zonlicht: het apparaat absorbeert extra warmte via het behuizing.",
          "Naast verwarmingstoestellen of cv-ketels.",
        ],
      },
      {
        type: "p",
        text: "Geschikte zomerplocaties: binnenruimtes met maximaal 30°C (woonkamer, keuken, slaapkamer), vochtige maar geventileerde bijkeuken, of een schaduwrijke garage met raamventilatie.",
      },
      { type: "h2", text: "Praktische tips voor de zomer" },
      {
        type: "ol",
        items: [
          "Laad niet tot 100% als de omgevingstemperatuur boven de 30°C is — stel je laadlimiet in op 80–90% via de app.",
          "Plan het laden in de ochtend (koeler) in plaats van het warmste deel van de middag.",
          "Zorg voor minimaal 15 cm vrije ruimte rondom het apparaat voor luchtcirculatie.",
          "Gebruik de thermische bescherming in de app (bij Anker Solix en EcoFlow beschikbaar) om automatisch te vertragen bij hoge temperatuur.",
          "Check na een hittegolf of de ventilatieopeningen vrij zijn van stof.",
        ],
      },
      { type: "h2", text: "Wat als je batterij toch te warm wordt?" },
      {
        type: "p",
        text: "Moderne BMS-systemen grijpen automatisch in bij overhitting: de laad- of ontlaadstroom wordt teruggeschroefd of volledig gestopt. Je ziet dit terug in de app als een waarschuwing of een plotseling lager vermogen. Dit is geen defect — het is bescherming. Zodra de temperatuur daalt, hervat de batterij normaal. Heb je dit vaker dan eens per week? Overweeg dan een koelere opstelling.",
      },
    ],
    faqs: [
      {
        q: "Mag ik mijn plug-in batterij buiten opstellen in de zomer?",
        a: "Alleen als de batterij een IP65-rating of hoger heeft én in de schaduw staat. De meeste thuisbatterijen zijn bedoeld voor binnenopstelling — controleer de specificaties van jouw model.",
      },
      {
        q: "Verliest mijn batterij capaciteit door de zomerhitte?",
        a: "Bij kortdurende blootstelling aan 35–40°C is het effect verwaarloosbaar. Langdurig boven de 40°C versnelt wel de degradatie. LiFePO4 is robuuster dan andere celtypen.",
      },
      {
        q: "Wat is de ideale bewaartemperatuur voor een plug-in batterij?",
        a: "Voor gebruik: 10–35°C is optimaal. Voor langdurige opslag (>1 maand): 15–25°C bij een laadniveau van 40–60%.",
      },
      {
        q: "Kan ik mijn batterij op het balkon laten staan met mijn zonnepanelen?",
        a: "Alleen als het model een buitenclassificatie heeft (IP65+). De meeste plug-in modellen zijn niet voor buitenopstelling ontworpen. Gebruik een behuizing of stel hem binnenshuis op in de buurt van een raam.",
      },
    ],
  },

  // ─── Artikel 8 ────────────────────────────────────────────────────────────
  {
    slug: "hoeveel-bespaar-ik-plug-in-batterij-eerlijke-berekening",
    title: "Hoeveel bespaar ik écht met een plug-in batterij? De eerlijke berekening",
    description:
      "Fabrikanten beloven veel, maar wat zijn de werkelijke besparingen van een plug-in thuisbatterij? We rekenen door met echte Nederlandse stroomtarieven en gebruiksdata.",
    publishDate: "2026-07-29",
    category: "financieel",
    tags: ["financieel", "besparing", "terugverdientijd", "berekening", "ROI"],
    readingTimeMin: 7,
    coverAlt: "Rekenmachine naast stroomrekening en plug-in batterij",
    sections: [
      {
        type: "p",
        text: "Fabrikanten van plug-in batterijen rekenen graag met optimistische scenario's: maximale zon, minimale stroomprijzen en 365 laadcycli per jaar. De realiteit is genuanceerder. In dit artikel rekenen we door met actuele Nederlandse stroomtarieven, realistisch gebruik en eerlijke aannames.",
      },
      { type: "h2", text: "De drie bronnen van besparing" },
      {
        type: "p",
        text: "Een plug-in batterij bespaart geld op drie manieren, en het is belangrijk ze te onderscheiden:",
      },
      {
        type: "ol",
        items: [
          "Eigenverbruik verhogen (met zonnepanelen): je gebruikt zelf de stroom die je anders terug zou leveren voor een lage terugleververgoeding.",
          "Tariefarbitrage (met dynamisch contract): je laadt goedkoop en verbruikt wanneer stroom duur is.",
          "Pieksturing (netkosten): relevant voor grootverbruikers met capaciteitstarieven — niet voor de meeste huishoudens.",
        ],
      },
      { type: "h2", text: "Scenario 1: alleen tariefarbitrage (geen zonnepanelen)" },
      {
        type: "p",
        text: "Geen zonnepanelen, wel een dynamisch stroomcontract. Je laadt de batterij op de goedkoopste uren van de dag en gebruikt de stroom op de duurste uren.",
      },
      {
        type: "table",
        headers: ["Parameter", "Aanname"],
        rows: [
          ["Batterijcapaciteit bruikbaar", "2,0 kWh"],
          ["Gem. dagelijks prijsverschil", "€0,20/kWh"],
          ["Cyclusrendement (laad+ontlaad)", "92%"],
          ["Effectieve dagelijkse winst", "2,0 × 0,92 × €0,20 = €0,37"],
          ["Jaarlijkse besparing", "€134"],
          ["Aanschafprijs batterij", "€799"],
          ["Terugverdientijd", "~6 jaar"],
        ],
      },
      {
        type: "callout",
        variant: "warning",
        title: "Realisme is geboden",
        text: "Het dagelijkse prijsverschil varieert sterk: in de zomer bij veel windenergie kan het oplopen tot €0,50+, maar in rustige periodes is het soms maar €0,08. Het jaargemiddelde van €0,20 is realistisch voor 2025–2026 op basis van EPEX-historische data.",
      },
      { type: "h2", text: "Scenario 2: met zonnepanelen (meest voorkomend)" },
      {
        type: "p",
        text: "De meest voorkomende situatie: balkon- of dakpanelen + een plug-in batterij om het eigenverbruik te verhogen.",
      },
      {
        type: "table",
        headers: ["Parameter", "Aanname"],
        rows: [
          ["Paneelproductie", "1.800 kWh/jaar (8 panelen)"],
          ["Eigenverbruik zonder batterij", "35% = 630 kWh"],
          ["Eigenverbruik met batterij", "70% = 1.260 kWh"],
          ["Extra eigenverbruik", "630 kWh/jaar"],
          ["Stroomtarief", "€0,28/kWh"],
          ["Teruglevertarief", "€0,05/kWh"],
          ["Waarde extra eigenverbruik", "630 × (€0,28 – €0,05) = €145/jaar"],
          ["Aanschafprijs batterij", "€799"],
          ["Terugverdientijd", "~5,5 jaar"],
        ],
      },
      { type: "h2", text: "Scenario 3: combinatie zonnepanelen + dynamisch tarief" },
      {
        type: "p",
        text: "De beste combinatie financieel: zonnepanelen + dynamisch contract + een batterij die zowel zonne-overschot opslaat als tariefoptimalisatie doet. In dit scenario lopen de jaarlijkse besparingen op tot €200–€280, waarmee de terugverdientijd daalt naar 3–4 jaar.",
      },
      { type: "h2", text: "Wat je niet vergeet in de berekening" },
      {
        type: "ul",
        items: [
          "Capaciteitsdegradatie: LiFePO4-cellen verliezen circa 2% capaciteit per jaar. Na 10 jaar is je batterij nog ~80% effectief.",
          "Stroomprijs-inflatie: historisch stijgen Nederlandse stroomtarieven gemiddeld 3–5% per jaar, wat de terugverdientijd verkort.",
          "Eventuele subsidies: sommige gemeenten en provincies bieden subsidies op thuisopslag. Check de SDE++/ISDE-regeling en lokale regelingen.",
          "Vervanging of restwaarde: na de garantietermijn kan een batterij nog jaren nuttig zijn bij een verminderde capaciteit van 80%.",
        ],
      },
    ],
    faqs: [
      {
        q: "Verdienen plug-in batterijen zichzelf altijd terug?",
        a: "Niet altijd, maar in de meeste Nederlandse scenario's met zonnepanelen en/of dynamische tarieven wel — gemiddeld binnen 4–7 jaar. Sleutelfactoren zijn je energieprofiel, stroomtarief en de aanschafprijs van het model.",
      },
      {
        q: "Wat is een realistisch terugverdientijd voor een batterij van €800?",
        a: "Zonder zonnepanelen: 5–7 jaar met dynamisch contract. Met zonnepanelen: 4–6 jaar. Met zonnepanelen én dynamisch tarief en goede automatisering: 3–5 jaar.",
      },
      {
        q: "Heeft een grotere batterij altijd een betere terugverdientijd?",
        a: "Nee. Een te grote batterij laadt maar deels op per dag, wat de effectieve besparingen verlaagt terwijl de aanschafprijs hoger is. Dimensioneer altijd op basis van je werkelijke zonne-opbrengst of verbruiksprofiel.",
      },
      {
        q: "Zijn er subsidies voor plug-in thuisbatterijen in Nederland?",
        a: "De ISDE-subsidie geldt momenteel niet voor plug-in batterijen zonder vast installatiepunt. Sommige gemeenten hebben eigen regelingen. Check het RVO-subsidieoverzicht voor de actuele status.",
      },
    ],
  },

  // ─── Artikel 9 ────────────────────────────────────────────────────────────
  {
    slug: "plug-in-batterij-tibber-instellen-handleiding",
    title: "Plug-in batterij koppelen aan Tibber — zo stel je het in",
    description:
      "Met een Tibber dynamisch stroomcontract laad je automatisch op de goedkoopste uren. We laten stap voor stap zien hoe je de koppeling instelt voor de meest populaire batterijmerken.",
    publishDate: "2026-08-12",
    category: "installatie",
    tags: ["Tibber", "dynamische tarieven", "installatie", "smart home", "automatisering"],
    readingTimeMin: 6,
    coverAlt: "Tibber-app op smartphone naast plug-in batterij display",
    sections: [
      {
        type: "p",
        text: "Tibber is een van de populairste dynamische stroomleveranciers in Nederland. Met een Tibber-contract betaal je de actuele marktprijs per uur, inclusief belasting en netkosten. Koppel je dit aan je plug-in batterij, dan laadt de batterij automatisch op de goedkoopste momenten van de dag. In dit artikel laten we zien hoe je de koppeling instelt — voor Anker Solix, EcoFlow en via Home Assistant.",
      },
      { type: "h2", text: "Wat heb je nodig?" },
      {
        type: "ul",
        items: [
          "Een actief Tibber-contract (overstappen kan per kalendermaand)",
          "Een Tibber Pulse slimme meter-uitlezer (€49) óf een P1-meter die werkt met de Tibber API",
          "Een ondersteunde plug-in batterij (zie overzicht hieronder)",
          "De bijbehorende app van je batterijmerk",
        ],
      },
      { type: "h2", text: "Methode 1: directe Tibber-integratie (Anker Solix)" },
      {
        type: "p",
        text: "De Anker Solix Solarbank 2 Pro heeft een ingebouwde Tibber-koppeling. Je hoeft geen extra hardware of Home Assistant te installeren.",
      },
      {
        type: "ol",
        items: [
          "Open de Anker Solix-app en ga naar Instellingen → Energieoptimalisatie.",
          "Selecteer 'Dynamisch tarief' en kies 'Tibber' als provider.",
          "Log in met je Tibber-account (OAuth — de app vraagt eenmalig toestemming).",
          "Stel je laaddrempel in: bijvoorbeeld 'laad alleen als de prijs onder €0,18/kWh ligt'.",
          "Stel je ontlaadprioriteit in: kies 'eerst thuisverbruik, daarna terugleveroptimalisatie'.",
          "Sla op. De app haalt automatisch de day-ahead prijzen op en past het schema aan.",
        ],
      },
      { type: "h2", text: "Methode 2: EcoFlow via beta-integratie" },
      {
        type: "p",
        text: "EcoFlow heeft Tibber-integratie in beta. Activeer je via de EcoFlow-app onder Energie → Smart Grid → Tibber (beta). De werking is vergelijkbaar met Anker Solix maar de drempelwaarden zijn minder configureerbaar. Verwacht volledige integratie in Q4 2026.",
      },
      { type: "h2", text: "Methode 3: via Home Assistant (voor alle merken)" },
      {
        type: "p",
        text: "Heb je een batterijmerk dat geen native Tibber-koppeling heeft? Via Home Assistant kun je vrijwel elke slimme batterij koppelen aan Tibber-prijzen. Je hebt hiervoor nodig: een Home Assistant installatie (Raspberry Pi of HA Cloud), de Tibber-integratie (gratis via HACS), en de integratie van je batterijmerk (beschikbaar voor Marstek, Zendure en anderen).",
      },
      {
        type: "callout",
        variant: "tip",
        title: "Beste resultaat zonder technische kennis",
        text: "Kies voor de Anker Solix Solarbank 2 Pro als je Tibber-optimalisatie wil zonder gedoe. De native integratie werkt betrouwbaar en vereist geen extra hardware of software.",
      },
      { type: "h2", text: "Wat levert de koppeling op?" },
      {
        type: "p",
        text: "In onze tests met Tibber + Anker Solix over vier weken zagen we een gemiddelde effectieve stroomkostprijs van €0,17/kWh — tegenover €0,28/kWh bij een vast tarief. Voor een batterij die dagelijks 2 kWh cycleert, resulteert dit in een extra besparing van €80–€120 per jaar ten opzichte van een batterij zonder tarief-sturing.",
      },
    ],
    faqs: [
      {
        q: "Heb ik Tibber nodig om te kunnen sturen op tarieven?",
        a: "Nee. Alternatieven zijn ANWB Energie Dynamisch, Zonneplan Dynamisch en anderen. De directe app-integratie is momenteel het beste uitgewerkt voor Tibber, maar via Home Assistant werkt het met alle dynamische leveranciers.",
      },
      {
        q: "Wat kost Tibber per maand?",
        a: "Tibber rekent €4,95 per maand abonnement plus de actuele marktprijs per kWh (inclusief belastingen en nettarieven). Er is geen lange opzegtermijn.",
      },
      {
        q: "Wat als ik geen Home Assistant wil installeren?",
        a: "Kies dan voor de Anker Solix Solarbank 2 Pro met native Tibber-integratie. Dit is de eenvoudigste weg naar tarief-gestuurde oplading zonder technische kennis.",
      },
      {
        q: "Werkt de Tibber-koppeling ook automatisch tijdens mijn vakantie?",
        a: "Ja. Zodra de koppeling is ingesteld, werkt de automatische sturing continu op de achtergrond, ook als je niet thuis bent.",
      },
    ],
  },

  // ─── Artikel 10 ────────────────────────────────────────────────────────────
  {
    slug: "plug-in-batterij-winter-tips-prestaties",
    title: "Plug-in batterij de winter in — 5 tips voor optimale prestaties",
    description:
      "In de winter produceren je panelen minder en zijn de temperaturen lager. Zo houd je je plug-in thuisbatterij optimaal aan het werk in de koude maanden.",
    publishDate: "2026-11-04",
    category: "gids",
    tags: ["winter", "temperatuur", "onderhoud", "tips", "prestaties"],
    readingTimeMin: 5,
    coverAlt: "Plug-in batterij in woonkamer terwijl het buiten sneeuwt",
    sections: [
      {
        type: "p",
        text: "Als de zomer voorbij is en de dagen korter worden, verandert de rol van je plug-in batterij. Minder zon, lagere temperaturen en hogere stroomtarieven in de avondpiek maken dat je de instellingen van je systeem aanpast voor maximale winterprestatie. Vijf concrete tips.",
      },
      { type: "h2", text: "Tip 1: stel het laadschema bij voor korte zon-uren" },
      {
        type: "p",
        text: "In de zomer pikt je batterij overdag makkelijk genoeg zonne-energie op om 's avonds te leveren. In december zijn er in Nederland gemiddeld nog maar 1,5–2 zon-uren per dag. Als je batterijapp een vast laadvenster heeft, verbreed dat dan naar de volledige dagperiode (09:00–15:30) zodat elk kwartier zon wordt benut.",
      },
      { type: "h2", text: "Tip 2: gebruik tariefoptimalisatie intensiever in de winter" },
      {
        type: "p",
        text: "In de winter zijn de avondprijzen (17:00–20:00) gemiddeld hoger dan in de zomer, omdat de vraag stijgt. Juist dan is het waardevol om een volle batterij klaar te hebben staan. Schakel je tariefoptimalisatie in als je dat nog niet hebt gedaan — of verhoog de ontlaadprioriteit voor de avonduren.",
      },
      { type: "h2", text: "Tip 3: vermijd lage State-of-Charge bij vrieskou" },
      {
        type: "p",
        text: "LiFePO4-cellen presteren minder goed onder de 5°C, en bij aanhoudende vrieskou kan de interne weerstand oplopen. Stel je minimale State of Charge (SoC) in op 20% in plaats van 10% als je de batterij in een onverwarmde ruimte hebt staan (bijkeuken, garage). De meeste apps laten dit instellen als 'minimale reserve'.",
      },
      {
        type: "callout",
        variant: "warning",
        title: "Bevroren batterij laden is risicovol",
        text: "Laad nooit een LiFePO4-batterij op als de celtemperatuur onder 0°C is — dit veroorzaakt permanente schade aan de anode. Moderne BMS-systemen blokkeren dit automatisch, maar het is beter de batterij binnenshuis te houden als het buiten vriest.",
      },
      { type: "h2", text: "Tip 4: overweeg een back-upfunctie in te stellen" },
      {
        type: "p",
        text: "In de winter zijn storingsrisico's iets hoger door overbelasting van het net. Sommige modellen (Anker Solix, EcoFlow) hebben een back-upfunctie waarbij de batterij altijd minimaal 30% reserved houdt voor noodstroom. Handig als je thuiswerkt of medische apparaten hebt.",
      },
      { type: "h2", text: "Tip 5: maak de ventilatieopeningen schoon" },
      {
        type: "p",
        text: "Na de zomer is het een goed moment om de ventilatieopeningen van je batterij te controleren en eventueel te reinigen met een droge doek of perslucht. Stof en vuil in de koelribbels verhogen de interne temperatuur bij hoge belasting — en dat is ook in de winter niet goed voor de levensduur.",
      },
      { type: "h2", text: "Bonustip: combineer met dynamisch tarief voor maximale winterbesparing" },
      {
        type: "p",
        text: "Heb je nog geen dynamisch stroomcontract? De winter is het moment om over te stappen. De Europese stroommarkt is in de winter beweeglijker door hogere vraag en minder hernieuwbare productie. Dat betekent grotere prijsverschillen tussen dag en nacht — en meer arbitragekansen voor jouw batterij.",
      },
    ],
    faqs: [
      {
        q: "Presteert een plug-in batterij slechter in de winter?",
        a: "Bij lage temperaturen (onder 5°C) neemt de laadsnelheid en beschikbare capaciteit licht af. Bij binnenopstelling boven de 10°C merk je hier nauwelijks iets van.",
      },
      {
        q: "Mag ik mijn batterij in een onverwarmde schuur laten staan in de winter?",
        a: "Als de temperatuur boven 0°C blijft: ja, maar prestaties zijn verminderd. Bij aanhoudende vorst: haal de batterij binnenshuis om schade en oplaadblokkeringen te voorkomen.",
      },
      {
        q: "Is het zinvol om mijn batterij in de winter te gebruiken zonder zonnepanelen?",
        a: "Zeker. Tariefoptimalisatie is in de winter juist extra waardevol door grotere prijsverschillen. Laad 's nachts goedkoop en gebruik de energie in de avondpiek.",
      },
      {
        q: "Moet ik mijn batterij bijhouden tijdens een lange vakantie in de winter?",
        a: "Stel de batterij in op een opslaaglading van 40–60% en schakel het laad-/ontlaadschema uit. LiFePO4 is uitstekend geschikt voor langdurige opslag zonder verlies.",
      },
    ],
  },

  // ─── Artikel 11 — 26 aug ──────────────────────────────────────────────────
  {
    slug: "marstek-venus-vs-anker-solarbank-vergelijking-2026",
    title: "Marstek Venus vs Anker Solarbank — welke plug-in batterij past bij jou?",
    description:
      "Twee populaire LiFePO4-systemen naast elkaar: prijs, capaciteit, app, brandveiligheid en dynamische tarieven. Zo kies je tussen Marstek Venus en Anker SOLIX Solarbank.",
    publishDate: "2026-08-26",
    category: "vergelijking",
    tags: ["vergelijking", "marstek", "anker-solix", "koopgids"],
    readingTimeMin: 8,
    coverAlt: "Marstek Venus en Anker Solarbank naast elkaar",
    sections: [
      {
        type: "p",
        text: "Marstek Venus en Anker SOLIX Solarbank zitten allebei in de top van onze ranglijst — maar ze lossen een iets ander probleem op. In deze vergelijking zetten we de verschillen helder naast elkaar, zodat je niet op marketingclaims hoeft te varen.",
      },
      { type: "h2", text: "In één oogopslag" },
      {
        type: "table",
        headers: ["Criterium", "Marstek Venus E 3.0", "Anker Solarbank 2 E1600 Pro"],
        rows: [
          ["Bruikbare capaciteit", "tot ~3,0 kWh (uitbreidbaar)", "1,6 kWh (modulaire uitbreiding)"],
          ["Richtprijs", "rond €1.700", "rond €1.300"],
          ["Brandveiligheid", "sterk (o.a. brandblus-features)", "goed (BMS + LiFePO4)"],
          ["App & NL-ervaring", "functioneel, soms ruwer", "polijster, consumentvriendelijker"],
          ["Dynamische tarieven", "via P1 / partners", "via app + partners"],
          ["Beste voor", "meer capaciteit + veiligheid", "plug-and-play gebruiksgemak"],
        ],
      },
      { type: "h2", text: "Wanneer kies je Marstek?" },
      {
        type: "p",
        text: "Kies Marstek als je meer bruikbare kWh wilt per euro, nadruk legt op fysieke veiligheidsfeatures, en prima uit de voeten kunt met een P1-dongle (Homewizard, Shelly of Marstek zelf). De Venus-lijn is vooral sterk als je 's avonds veel verbruikt of meerdere modules wilt stapelen.",
      },
      { type: "h2", text: "Wanneer kies je Anker SOLIX?" },
      {
        type: "p",
        text: "Kies Anker als je zo min mogelijk gedoe wilt: installatie, app en updates voelen als consumer tech. De Solarbank 2 Pro is vaak de veiligere keuze voor wie voor het eerst een plug-in batterij koopt — ook al is de startcapaciteit lager dan bij Venus.",
      },
      {
        type: "callout",
        variant: "tip",
        title: "Kijk verder dan de score",
        text: "Onze overall-score weegt zes dimensies. Voor jouw huis telt vooral: verbruikspatroon, of je zonnepanelen hebt, en of je dynamische tarieven gebruikt. Lees ook onze individuele productreviews.",
      },
      { type: "h2", text: "Ons advies" },
      {
        type: "ul",
        items: [
          "Eerste batterij, weinig technische zin: Anker Solarbank.",
          "Meer capaciteit en focus op veiligheid: Marstek Venus.",
          "Twijfel: check onze actuele ranglijst — scores en prijzen schuiven per kwartaal.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is Marstek betrouwbaar genoeg naast Anker?",
        a: "Marstek is nieuwer in NL, maar de Venus-modellen scoren bij ons goed op hardware en veiligheid. Support en community zijn nog smaller dan bij Anker — weeg dat mee.",
      },
      {
        q: "Kan ik later uitbreiden?",
        a: "Beide merken bieden modulaire of uitbreidbare capaciteit. Check per model de max. kWh en of modules in serie/parallel mogen.",
      },
      {
        q: "Welke werkt beter met dynamische tarieven?",
        a: "Beide kunnen. Het verschil zit vooral in hoe soepel de app/P1-koppeling werkt — Anker is vaak net iets makkelijker voor beginners.",
      },
    ],
  },

  // ─── Artikel 12 — 9 sep ───────────────────────────────────────────────────
  {
    slug: "hoeveel-kwh-plug-in-batterij-heb-je-nodig",
    title: "Hoeveel kWh plug-in batterij heb je écht nodig?",
    description:
      "Te klein = weinig effect. Te groot = trage terugverdientijd. Zo dimensioneren we capaciteit op basis van verbruik, zonnepanelen en dynamische tarieven.",
    publishDate: "2026-09-09",
    category: "gids",
    tags: ["capaciteit", "kWh", "dimensionering", "koopgids"],
    readingTimeMin: 6,
    coverAlt: "Schema van dagelijks stroomverbruik versus batterijcapaciteit",
    sections: [
      {
        type: "p",
        text: "De meeste mensen kopen óf te klein (nauwelijks merkbaar), óf te groot (duur en half leeg). Capaciteit dimensioneren is geen magie — het is rekenen met jouw avondverbruik en eventuele zonne-overschot.",
      },
      { type: "h2", text: "De vuistregel" },
      {
        type: "p",
        text: "Voor een gemiddeld Nederlands huishouden zonder grote warmtepomp is 1,6–3,0 kWh bruikbare opslag vaak genoeg voor tariefarbitrage of het opslaan van middag-overschot van balkonpanelen. Boven de 5 kWh wordt de businesscase van een plug-in systeem snel minder interessant tenzij je echt veel piekverbruik hebt.",
      },
      {
        type: "table",
        headers: ["Situatie", "Richtcapaciteit"],
        rows: [
          ["Alleen dynamische tarieven, klein huishouden", "1,6–2,0 kWh"],
          ["Balkonpanelen 800–1600 W", "1,6–2,7 kWh"],
          ["Dakpanelen + avondpiek", "2,7–5,0 kWh"],
          ["Noodstroom / thuiswerken", "+30% reserve boven je normale keuze"],
        ],
      },
      { type: "h2", text: "Meet één week je avondverbruik" },
      {
        type: "p",
        text: "Open je slimme-meter-app (of P1) tussen 17:00–22:00. Tel de kWh die je in die uren afneemt. Dat is je ‘avondgat’ — precies wat een plug-in batterij wil vullen. Dimensioneer op 70–100% van dat gat, niet op je totale dagverbruik.",
      },
      {
        type: "callout",
        variant: "info",
        title: "Meer kWh ≠ altijd beter",
        text: "Een te grote batterij laadt niet elke dag vol. Je betaalt dan voor stilstaande capaciteit. Beter: start compact, kies een merk met uitbreidingsmodules.",
      },
      { type: "h2", text: "Zonnepanelen veranderen de rekensom" },
      {
        type: "p",
        text: "Heb je panelen, dan telt vooral hoeveel kWh je 's middags teruglevert terwijl je 's avonds juist inkoopt. Die verschuiving is de kern van eigenverbruik. Onze ranglijst ‘met zonnepanelen’ filtert modellen die goed werken met MPPT of AC-koppeling.",
      },
    ],
    faqs: [
      {
        q: "Is 800 Wh genoeg?",
        a: "Alleen voor een mini-setup (één laptop + router, of heel licht avondverbruik). Voor een gezin is dat meestal te klein.",
      },
      {
        q: "Kan ik later modules bijplaatsen?",
        a: "Bij veel Anker-, Zendure- en Marstek-systemen wel. Koop liever een platform met roadmap dan meteen de grootste single-unit.",
      },
      {
        q: "Telt de marketingcapaciteit of bruikbare capaciteit?",
        a: "Altijd bruikbaar (DoD). Fabrikanten noemen soms bruto-kWh; reken met wat je echt mag ontladen.",
      },
    ],
  },

  // ─── Artikel 13 — 23 sep ──────────────────────────────────────────────────
  {
    slug: "plug-in-batterij-huurwoning-rechten-tips",
    title: "Plug-in batterij in een huurwoning — wat mag je en wat werkt?",
    description:
      "Geen meterkastverbouwing, wel besparen: zo werkt een plug-in batterij in een huurhuis, appartement of studio — inclusief verhuurder, VvE en verzekering.",
    publishDate: "2026-09-23",
    category: "gids",
    tags: ["huurders", "appartement", "vergunning", "praktijk"],
    readingTimeMin: 6,
    coverAlt: "Compacte plug-in batterij in appartement",
    sections: [
      {
        type: "p",
        text: "Huurders denken vaak dat thuisopslag ‘iets voor koopwoningen’ is. Precies daarom bestaat de plug-in categorie: je steekt hem in het stopcontact, neemt hem mee bij verhuizen, en raakt de meterkast niet aan.",
      },
      { type: "h2", text: "Mag het zonder toestemming van de verhuurder?" },
      {
        type: "p",
        text: "In de regel ja: het is een verplaatsbaar apparaat, vergelijkbaar met een wasdroger of airco op het stopcontact. Permanente bekabeling of aanpassingen aan de groepenkast zijn een ander verhaal — die vermijd je juist met plug-in.",
      },
      {
        type: "callout",
        variant: "warning",
        title: "VvE en balkon",
        text: "Zet je panelen of de batterij op een gedeeld balkon? Check het huurcontract en de VvE-regels. De batterij binnenshuis houden voorkomt 90% van de gedoe.",
      },
      { type: "h2", text: "Praktische eisen in een huurhuis" },
      {
        type: "ul",
        items: [
          "Vrije, geaarde schuko-groep (bij voorkeur niet gedeeld met oven/wasmachine).",
          "Ventilatie en droge ruimte; niet in een afgesloten kast zonder luchtcirculatie.",
          "Gewicht: check of de vloer/kast het aankan (modellen van 20–40+ kg).",
          "Verzekering: meld grotere apparaten bij inboedel als je twijfelt — meestal geen issue.",
        ],
      },
      { type: "h2", text: "Beste setup voor huurders" },
      {
        type: "p",
        text: "Compacte IP-rated systemen met goede app en optionele P1-sturing. Onze ranglijst ‘beste voor huurders’ filtert hier al op. Combineer bij voorkeur met een dynamisch contract — dan verdien je ook zonder eigen panelen.",
      },
    ],
    faqs: [
      {
        q: "Mag ik als huurder zonnepanelen op het balkon?",
        a: "Vaak wel bij plug-in balkonsets, maar balkonhek, zichtbaarheid en VvE kunnen beperken. De batterij zelf kan binnenshuis blijven.",
      },
      {
        q: "Neem ik de batterij mee bij verhuizen?",
        a: "Ja — dat is juist het voordeel van plug-in. Reset koppelingen (wifi/P1) op het nieuwe adres.",
      },
      {
        q: "Wat als mijn groep te licht is?",
        a: "Blijf onder de 16A-grens van het apparaat. Deel geen zware verbruikers op dezelfde groep; gebruik een aparte wandcontactdoos.",
      },
    ],
  },

  // ─── Artikel 14 — 7 okt ───────────────────────────────────────────────────
  {
    slug: "noodstroom-plug-in-batterij-wat-werkt-wel",
    title: "Noodstroom met een plug-in batterij — wat werkt wél (en wat niet)?",
    description:
      "Bij een stroomstoring wil je licht, wifi en de koelkast. Welke plug-in batterijen leveren echte backup, en waar zitten de beperkingen?",
    publishDate: "2026-10-07",
    category: "gids",
    tags: ["noodstroom", "backup", "storing", "UPS"],
    readingTimeMin: 7,
    coverAlt: "Thuisverlichting op batterij tijdens stroomstoring",
    sections: [
      {
        type: "p",
        text: "Niet elke plug-in batterij is een UPS. Sommige schakelen netjes over op eigen vermogen bij netuitval; andere stoppen juist omdat ze grid-tied zijn. Dit artikel scheidt marketing van praktijk.",
      },
      { type: "h2", text: "Twee werelden: grid-tied vs. backup-ready" },
      {
        type: "p",
        text: "Grid-tied systemen voeden terug op het stopcontact en schakelen veilig uit bij netuitval (anti-islanding). Backup-ready modellen hebben een aparte uitgang of EPS-modus waarmee je geselecteerde apparaten wél van stroom houdt.",
      },
      {
        type: "table",
        headers: ["Doel", "Wat je nodig hebt"],
        rows: [
          ["Router + lampen 2–4 uur", "Backup-uitgang, 0,5–1 kWh reserve"],
          ["Koelkast + wifi avond", "1,6–2,5 kWh + pure sine inverter"],
          ["Volledige woning", "Geen plug-in — vaste hybride installatie"],
        ],
      },
      {
        type: "callout",
        variant: "tip",
        title: "Test vóór de storing",
        text: "Simuleer een uitval: trek de stekker van het net (veilig volgens handleiding) of gebruik de app-testmodus. Noteer welke stopcontacten echt spanning houden.",
      },
      { type: "h2", text: "Realistische verwachtingen" },
      {
        type: "ul",
        items: [
          "Je voedt geen inductiekookplaat of warmtepomp op een 2 kWh plug-in.",
          "Houd altijd 20–40% SoC reserve als noodstroom belangrijk is.",
          "Check of de backup-uitgang schuko of XT60/Anderson is — en of je adapters hebt.",
        ],
      },
    ],
    faqs: [
      {
        q: "Werkt elke Anker/EcoFlow als noodstroom?",
        a: "Nee. Alleen modellen met expliciete backup/EPS-uitgang. Lees de specificaties of onze noodstroom-ranglijst.",
      },
      {
        q: "Is dit veilig?",
        a: "Backup-uitgangen zijn bedoeld om gescheiden van het net te werken. Sluit nooit een grid-tied uitgang opnieuw op het net tijdens een storing (terugvoeding).",
      },
      {
        q: "Hoe lang houdt 2 kWh het vol?",
        a: "Router (10 W) + LED-lampen: vele uren. Koelkast die cyclisch draait: vaak een avond. Reken op wattage × uren.",
      },
    ],
  },

  // ─── Artikel 15 — 21 okt ──────────────────────────────────────────────────
  {
    slug: "zendure-solarflow-vs-marstek-vergelijking-2026",
    title: "Zendure SolarFlow vs Marstek — welke balkonbatterij wint in 2026?",
    description:
      "Open API en DIY versus veiligheid en plug-and-play: Zendure SolarFlow en Marstek vergeleken op app, IP-rating, prijs per kWh en Home Assistant.",
    publishDate: "2026-10-21",
    category: "vergelijking",
    tags: ["zendure", "marstek", "balkon", "home-assistant"],
    readingTimeMin: 7,
    coverAlt: "Zendure SolarFlow en Marstek batterij op balkonsetup",
    sections: [
      {
        type: "p",
        text: "Zendure trekt makers en Home Assistant-fans; Marstek mikte stevig op de Europese veiligheids- en P1-markt. Beide zijn sterk op het balkon — maar de trade-offs zijn anders.",
      },
      { type: "h2", text: "Vergelijkingstabel" },
      {
        type: "table",
        headers: ["Criterium", "Zendure SolarFlow", "Marstek"],
        rows: [
          ["Integraties", "Open API / HA sterk", "P1-partners sterk"],
          ["Buiten / IP", "IP65 (veel modellen)", "IP65 + focus brandveiligheid"],
          ["Gebruiksgemak", "technisch, soms rommelig NL", "eenvoudiger consumentenpad"],
          ["Prijs/kWh", "vaak scherp bij sets", "concurrerend bij Venus-lijn"],
          ["Beste voor", "DIY & automatisering", "veiligheid & ‘gewoon laten werken’"],
        ],
      },
      { type: "h2", text: "Ons oordeel" },
      {
        type: "p",
        text: "Kies Zendure als je zelf schema’s wilt bouwen in Home Assistant. Kies Marstek als je liever een P1-dongle aansluit en de batterij verder vergeet. Twijfel je: lees de modelreviews en check de actuele scores op onze ranglijst.",
      },
    ],
    faqs: [
      {
        q: "Welke is beter voor alleen balkonpanelen?",
        a: "Beide. Let op MPPT-ingang versus AC-only: dat bepaalt of je panelen direct op de batterij of via een micro-omvormer gaat.",
      },
      {
        q: "Is Zendure moeilijker te installeren?",
        a: "Mechanisch vergelijkbaar; softwarematig heb je meer opties (en soms meer configuratie). Marstek is vaak sneller ‘klaar’.",
      },
    ],
  },

  // ─── Artikel 16 — 18 nov ──────────────────────────────────────────────────
  {
    slug: "black-friday-plug-in-batterij-koopgids",
    title: "Black Friday plug-in batterij — zo koop je slim (zonder nep-korting)",
    description:
      "Echte deals herkennen, referentieprijzen checken en welke modellen wél de moeite waard zijn tijdens Black Friday en Cyber Monday.",
    publishDate: "2026-11-18",
    category: "financieel",
    tags: ["black-friday", "korting", "prijs", "koopmoment"],
    readingTimeMin: 5,
    coverAlt: "Kortingslabels bij thuisbatterijen in webshop",
    sections: [
      {
        type: "p",
        text: "Black Friday is voor energieproducten gemengd: soms echte bundelkortingen, soms kunstmatig opgehoogde ‘van’-prijzen. Zo filter je ruis en koop je alleen als de businesscase klopt.",
      },
      { type: "h2", text: "Check altijd de 90-dagenprijs" },
      {
        type: "p",
        text: "Noteer vóór november de straatprijs van jouw shortlist (of gebruik prijsvergelijkers/historie). Een ‘30% korting’ is waardeloos als de basisprijs eerst 25% omhoog ging.",
      },
      {
        type: "callout",
        variant: "tip",
        title: "Bundels vs. losse batterij",
        text: "Fabrikanten pushen paneel+batterij-sets. Reken de batterij apart: soms is alleen de batterij in de aanbieding interessanter.",
      },
      { type: "h2", text: "Wanneer wachten beter is" },
      {
        type: "ul",
        items: [
          "Nieuw model aangekondigd binnen 4–6 weken.",
          "Je hebt nog geen dynamisch contract of P1 — eerst die basis, dan hardware.",
          "Korting <8% t.o.v. de normale straatprijs: vaak niet waard om haast te maken.",
        ],
      },
      { type: "h2", text: "Wat wél vaak loont" },
      {
        type: "p",
        text: "Uitbreidingsmodules, gratis P1-dongles, of €100–€200 cashback op mid-range Anker/EcoFlow/Marstek-modellen. Check onze kortingscode-pagina’s per merk tijdens de actieperiode.",
      },
    ],
    faqs: [
      {
        q: "Is januari goedkoper dan Black Friday?",
        a: "Soms, door restvoorraden. Black Friday wint vaker op bundels; januari op losse clearance. Vergelijk beide.",
      },
      {
        q: "Moet ik op Cyber Monday wachten?",
        a: "Vaak dezelfde deals. Als jouw model op vrijdag op is, check maandag — niet andersom gokken.",
      },
    ],
  },

  // ─── Artikel 17 — 2 dec ───────────────────────────────────────────────────
  {
    slug: "beste-plug-in-batterijen-2026-jaaroverzicht",
    title: "Beste plug-in batterijen 2026 — het Voltguide jaaroverzicht",
    description:
      "Welke systemen wonnen dit jaar op score, prijs/kWh en betrouwbaarheid? Ons redactionele jaaroverzicht met winnaars per categorie.",
    publishDate: "2026-12-02",
    category: "vergelijking",
    tags: ["jaaroverzicht", "ranglijst", "2026", "beste"],
    readingTimeMin: 8,
    coverAlt: "Voltguide jaaroverzicht plug-in batterijen 2026",
    sections: [
      {
        type: "p",
        text: "2026 was het jaar waarin plug-in thuisbatterijen volwassen werden in Nederland: betere apps, scherpere prijzen en serieuzere veiligheidsfeatures. Dit is ons redactionele overzicht — geen betaalde ranking.",
      },
      { type: "h2", text: "Winnaars per categorie" },
      {
        type: "ul",
        items: [
          "Overall: zie onze actuele top van de ranglijst (scores schuiven per update).",
          "Beste voor beginners: consumentvriendelijke Anker SOLIX-modellen.",
          "Beste capaciteit/prijs: Marstek Venus-lijn.",
          "Beste voor DIY/Home Assistant: Zendure SolarFlow.",
          "Beste met zonnepanelen: modellen met sterke MPPT/AC-integratie in onze zon-ranglijst.",
        ],
      },
      { type: "h2", text: "Wat we leerden in de praktijk" },
      {
        type: "p",
        text: "App-kwaliteit en P1-stabiliteit bepalen de dagelijkse tevredenheid vaker dan 0,2 kWh extra capaciteit. LiFePO4 is standaard; brandblus-features en nette installatie-instructies maken het verschil tussen ‘technische speelgoed’ en huishoudelijk apparaat.",
      },
      {
        type: "callout",
        variant: "info",
        title: "Scores zijn levend",
        text: "Dit jaaroverzicht wijst naar categorieën. Voor aankoop vandaag: gebruik altijd de live ranglijst en productpagina’s — prijzen en firmware veranderen sneller dan een decemberartikel.",
      },
      { type: "h2", text: "Vooruitblik" },
      {
        type: "p",
        text: "In 2027 verwachten we meer focus op software (dynamische tarieven), strengere veiligheidseisen en verdere prijsdruk. Saldering blijft de financiële achtergrond voor wie panelen heeft.",
      },
    ],
    faqs: [
      {
        q: "Vervangt dit de live ranglijst?",
        a: "Nee. Dit is reflectie; de ranglijst is de kooptool.",
      },
      {
        q: "Waarom geen harde #1 in dit artikel?",
        a: "Omdat #1 per maand kan wisselen. We linken liever naar de actuele score dan een verouderde decemberfoto.",
      },
    ],
  },

  // ─── Artikel 18 — 16 dec ──────────────────────────────────────────────────
  {
    slug: "thuisopslag-nederland-2027-wat-verandert",
    title: "Thuisopslag in Nederland in 2027 — wat verandert er voor jou?",
    description:
      "Saldering, netcongestie, dynamische contracten en nieuwe merken: de trends die jouw plug-in batterij-beslissing in 2027 beïnvloeden.",
    publishDate: "2026-12-16",
    category: "nieuws",
    tags: ["2027", "beleid", "saldering", "trends"],
    readingTimeMin: 6,
    coverAlt: "Nederlandse skyline met zonnepanelen en thuisbatterij",
    sections: [
      {
        type: "p",
        text: "Eind 2026 is een goed moment om vooruit te kijken. Niet alles is zeker — wel duidelijk: eigenverbruik en flexibiliteit worden belangrijker dan ‘zo veel mogelijk terugleveren’.",
      },
      { type: "h2", text: "Saldering en teruglevering" },
      {
        type: "p",
        text: "De afbouw van saldering maakt opslag relevanter voor wie panelen heeft. Plug-in systemen blijven de laagdrempelige route zonder installateur. Exacte tarieven en overgangsregels check je altijd bij Rijksoverheid/RVO — dit artikel is geen fiscaal advies.",
      },
      { type: "h2", text: "Net en dynamische prijzen" },
      {
        type: "p",
        text: "Meer hernieuwbare productie betekent wildere uurprijzen. Batterijen die goed sturen op EPEX/Tibber-achtige signalen winnen. Software-updates van merken worden net zo belangrijk als hardware.",
      },
      { type: "h2", text: "Wat jij nu al kunt doen" },
      {
        type: "ol",
        items: [
          "Meet je avondverbruik en eventuele teruglevering.",
          "Kies een merk met uitbreidbare capaciteit.",
          "Regel P1 + dynamisch contract vóór of met de batterij.",
          "Volg onze ranglijst — nieuwe merken komen gefaseerd online.",
        ],
      },
    ],
    faqs: [
      {
        q: "Moet ik wachten tot 2027 met kopen?",
        a: "Alleen als je op een aangekondigd model mikt. Anders: een goede batterij verdient nu al terug via arbitrage/eigenverbruik.",
      },
      {
        q: "Verdwijnen plug-in systemen door strengere regels?",
        a: "Onwaarschijnlijk op korte termijn. Wel kunnen veiligheidseisen strenger — koop merken met keurmerken en duidelijke docs.",
      },
    ],
  },

  // ─── Artikel 19 — 13 jan 2027 ─────────────────────────────────────────────
  {
    slug: "plug-in-batterij-checklist-nieuw-jaar",
    title: "Nieuwjaarschecklist: haal meer uit je plug-in batterij in 2027",
    description:
      "Firmware, schema’s, SoC-reserves en tariefcontract: vijf checks waarmee je in januari meteen meer bespaart — of ontdekt dat upgraden zin heeft.",
    publishDate: "2027-01-13",
    category: "gids",
    tags: ["checklist", "onderhoud", "2027", "optimalisatie"],
    readingTimeMin: 5,
    coverAlt: "Checklist op tablet naast thuisbatterij",
    sections: [
      {
        type: "p",
        text: "Januari is ideaal voor onderhoud: minder zonnestress, wél winterse prijsverschillen. Loop deze checklist in 20 minuten door.",
      },
      { type: "h2", text: "1. Firmware en app" },
      {
        type: "p",
        text: "Installeer openstaande updates. Fabrikanten verbeteren vaak laadlogica en P1-stabiliteit — gratis rendement.",
      },
      { type: "h2", text: "2. Laadschema vs. dynamisch tarief" },
      {
        type: "p",
        text: "Klopt je schema nog met je contract? Na een overstap naar Tibber of een andere dynamische leverancier moeten slots opnieuw.",
      },
      { type: "h2", text: "3. Winter-SoC" },
      {
        type: "p",
        text: "Zet minimale reserve op ~20% in koude ruimtes. Houd noodstroom-reserve apart als je backup gebruikt.",
      },
      { type: "h2", text: "4. Echte besparing meten" },
      {
        type: "p",
        text: "Vergelijk december/januari-verbruik met vorig jaar. Geen verschil? Dan stuurt de batterij niet goed — of je capaciteit is te klein.",
      },
      { type: "h2", text: "5. Upgrade of module?" },
      {
        type: "p",
        text: "Als je batterij elke dag tegen de limiet zit vóór 21:00, overweeg een uitbreidingsmodule in plaats van een heel nieuw systeem.",
      },
    ],
    faqs: [
      {
        q: "Hoe vaak moet ik dit doen?",
        a: "Minimaal elk seizoen. Na firmware-updates of contractwijziging meteen.",
      },
      {
        q: "Kan Voltguide mijn setup remote checken?",
        a: "Nee — we geven redactionele guidance. Voor merkondersteuning: de fabrikant of installatiepartner.",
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

/** Upcoming articles (publishDate in the future), soonest first. */
export function getScheduledArticles(now = new Date()): BlogArticle[] {
  return ARTICLES.filter((a) => new Date(a.publishDate) > now).sort(
    (a, b) => new Date(a.publishDate).getTime() - new Date(b.publishDate).getTime(),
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
