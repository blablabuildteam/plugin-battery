export interface GlossaryTerm {
  slug: string; // anchor id
  term: string;
  short: string; // one-line summary
  definition: string;
  related?: { label: string; href: string }[];
}

export const GLOSSARY: GlossaryTerm[] = [
  {
    slug: "kwh",
    term: "kWh (kilowattuur)",
    short: "De eenheid voor opgeslagen of verbruikte energie.",
    definition:
      "Een kilowattuur is de hoeveelheid energie die een apparaat van 1.000 watt in één uur verbruikt. De capaciteit van een thuisbatterij wordt in kWh uitgedrukt: een batterij van 2 kWh levert bijvoorbeeld 2 uur lang 1.000 watt, of 4 uur lang 500 watt.",
  },
  {
    slug: "lifepo4",
    term: "LiFePO4 (lithium-ijzerfosfaat)",
    short: "Het veiligste lithiumtype, gebruikt in thuisbatterijen.",
    definition:
      "LiFePO4 is een lithiumtype met een zeer lage kans op thermische uitloop (brand), een lange levensduur (vaak 6.000+ cycli) en goede prestaties bij wisselende temperaturen. Vrijwel alle plug-in thuisbatterijen gebruiken deze chemie.",
  },
  {
    slug: "mppt",
    term: "MPPT",
    short: "Een laadregelaar die zonnepanelen direct koppelt.",
    definition:
      "Maximum Power Point Tracking is een techniek die het maximale vermogen uit je zonnepanelen haalt. Een batterij met MPPT-ingang koppel je rechtstreeks aan je panelen, zonder aparte omvormer.",
    related: [{ label: "Beste batterij met zonnepanelen", href: "/beste-plug-in-batterij-met-zonnepanelen" }],
  },
  {
    slug: "p1-meter",
    term: "P1-meter / P1-dongle",
    short: "Leest je slimme meter uit voor realtime sturing.",
    definition:
      "De P1-poort zit op je slimme meter. Een P1-dongle (of meter zoals Homewizard of Shelly) leest realtime je verbruik en teruglevering uit, zodat je batterij precies kan bijsturen — essentieel voor dynamische tarieven en eigenverbruik.",
    related: [{ label: "Beste batterij voor dynamische tarieven", href: "/beste-plug-in-batterij-dynamische-tarieven" }],
  },
  {
    slug: "saldering",
    term: "Saldering",
    short: "Het wegstrepen van teruggeleverde tegen afgenomen stroom.",
    definition:
      "Saldering laat je de teruggeleverde zonnestroom wegstrepen tegen de stroom die je afneemt. De regeling wordt afgebouwd tot 0% in 2031, waardoor eigenverbruik via een batterij steeds waardevoller wordt.",
    related: [{ label: "Saldering afgebouwd — wat betekent dat?", href: "/blog/saldering-afgebouwd-wat-betekent-dit-voor-jouw-batterij" }],
  },
  {
    slug: "dynamische-tarieven",
    term: "Dynamische stroomtarieven",
    short: "Stroomprijs die per uur meebeweegt met de markt.",
    definition:
      "Bij een dynamisch contract betaal je per uur de actuele marktprijs. 's Nachts is stroom vaak goedkoop, in de piekuren duur. Een batterij die laadt op de goedkoopste uren benut dit verschil — dit heet arbitrage.",
    related: [{ label: "Terugverdientijd met dynamische tarieven", href: "/blog/dynamische-stroomtarieven-plug-in-batterij-terugverdientijd" }],
  },
  {
    slug: "eigenverbruik",
    term: "Eigenverbruik",
    short: "Het deel van je zonnestroom dat je zelf gebruikt.",
    definition:
      "Eigenverbruik is het percentage opgewekte zonnestroom dat je direct of via een batterij zelf benut in plaats van terug te leveren. Zonder batterij is dit vaak 30–40%, met batterij stijgt het naar 60–80%.",
  },
  {
    slug: "off-grid",
    term: "Off-grid / noodstroom",
    short: "Stroomlevering die doorgaat bij netuitval.",
    definition:
      "Een off-grid uitgang levert stroom door als het net uitvalt. Een gewone plug-in batterij schakelt bij uitval uit om veiligheidsredenen; alleen modellen met een aparte off-grid poort voeden dan aangesloten apparaten verder.",
    related: [{ label: "Beste batterij met noodstroom", href: "/beste-plug-in-batterij-noodstroom" }],
  },
  {
    slug: "laadcyclus",
    term: "Laadcyclus",
    short: "Eén volledige laad- en ontlaadbeurt.",
    definition:
      "Een laadcyclus is het volledig opladen en weer ontladen van de batterij. De levensduur wordt in cycli uitgedrukt: een batterij met 6.000 cycli gaat bij dagelijks gebruik ruim 16 jaar mee.",
  },
  {
    slug: "wp",
    term: "Wp (wattpiek)",
    short: "Het piekvermogen van een zonnepaneel.",
    definition:
      "Wattpiek geeft het maximale vermogen van een zonnepaneel onder ideale omstandigheden aan. Een batterij met MPPT vermeldt hoeveel Wp aan panelen je maximaal kunt aansluiten, bijvoorbeeld 4.000 Wp.",
  },
  {
    slug: "ip65",
    term: "IP65 (beschermingsklasse)",
    short: "Geeft aan hoe stof- en waterbestendig een apparaat is.",
    definition:
      "De IP-classificatie geeft de bescherming tegen stof (eerste cijfer) en water (tweede cijfer) aan. IP65 betekent stofdicht en bestand tegen waterstralen — geschikt voor (half)buiten plaatsing zoals op een balkon of in een schuur.",
    related: [{ label: "Beste batterij voor balkon", href: "/beste-plug-in-batterij-balkon" }],
  },
  {
    slug: "terugleververgoeding",
    term: "Terugleververgoeding",
    short: "Wat je krijgt voor stroom die je teruglevert.",
    definition:
      "De terugleververgoeding is het bedrag dat je energieleverancier betaalt voor teruggeleverde stroom buiten de saldering om. Dit is doorgaans laag (3–8 cent/kWh), wat eigenverbruik via een batterij aantrekkelijker maakt.",
  },
];
