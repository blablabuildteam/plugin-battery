import type { BatteryModel } from "../types";

export const MODELS: BatteryModel[] = [
  {
    slug: "anker-solix-solarbank-2-e1600",
    brandSlug: "anker-solix",
    name: "Solarbank 2 E1600",
    fullName: "Anker Solix Solarbank 2 E1600 Pro",
    tagline:
      "De meest uitgebalanceerde plug-in batterij van 2026: stil, slim en plug-and-play.",
    introYear: 2025,
    priceEur: 1299,
    msrpEur: 1499,
    affiliateUrl: "https://affiliate.example/anker-solarbank-2?ref=voltwise",
    hero: {
      eyebrow: "Redactiefavoriet",
      heading: "Anker Solix Solarbank 2 E1600",
      blurb:
        "1,6 kWh per module, uitbreidbaar tot 9,6 kWh, volledig plug-and-play. Getest over 90 dagen in een tussenwoning in Utrecht.",
    },
    specs: {
      capacityKwh: 1.6,
      usableKwh: 1.52,
      maxOutputW: 1200,
      inverterIntegrated: true,
      expandable: true,
      maxExpansionKwh: 9.6,
      cycleLife: 6000,
      efficiencyPct: 93,
      chemistry: "LiFePO4",
      weightKg: 21.9,
      dimensionsCm: "42 × 23 × 23",
      ipRating: "IP65",
      noiseDb: 25,
      indoorOutdoor: "beide",
      connections: ["AC-stekker (Schuko)", "MC4 PV-in (2×)", "WiFi", "BLE"],
      warrantyYears: 10,
    },
    verdict: {
      score: 9.1,
      oneLiner: "Beste keuze voor huishoudens met <5 kW zonnepanelen.",
      bestFor: [
        "Huurders en kopers van tussenwoningen",
        "Dynamische tarieven (Tibber / ANWB / Frank)",
        "Beginners zonder installateur",
      ],
      notFor: [
        "Huishoudens >12 kWh dagverbruik",
        "Hobbyisten die volledige lokale API willen",
      ],
    },
    pros: [
      "Echt plug-and-play binnen 15 minuten",
      "Zeer stil (25 dB)",
      "10 jaar garantie",
      "Ondersteunt dynamische tarieven",
    ],
    cons: [
      "Uitbreidmodules prijzig",
      "Geen volledig open API",
      "Display informatie beperkt",
    ],
    idealFor: [
      {
        label: "Beste voor dynamische tarieven",
        description:
          "Laadt automatisch tijdens goedkope uren en ontlaadt tijdens piekuren.",
      },
      {
        label: "Beste voor huurders",
        description:
          "Geen vaste installatie nodig. Verhuisbaar binnen 20 minuten.",
      },
    ],
    ratings: {
      performance: 9.0,
      installation: 9.6,
      app: 9.2,
      value: 8.4,
      support: 8.8,
      durability: 9.4,
    },
    images: [
      {
        src: "/img/models/anker-solix-solarbank-2-e1600.jpg",
        alt: "Anker Solix Solarbank 2 E1600 vooraanzicht",
      },
    ],
    datasheetUrl: "/docs/anker-solix-solarbank-2-e1600-datasheet.pdf",
    productPageUrl: "https://www.anker.com/eu-en/products/a17c1",
  },
  {
    slug: "ecoflow-delta-pro-3",
    brandSlug: "ecoflow",
    name: "DELTA Pro 3",
    fullName: "EcoFlow DELTA Pro 3",
    tagline: "Modulair monster: van plug-in tot noodstroom in één apparaat.",
    introYear: 2024,
    priceEur: 2999,
    msrpEur: 3499,
    affiliateUrl: "https://affiliate.example/delta-pro-3?ref=voltwise",
    hero: {
      eyebrow: "Uitbreidbaar tot 48 kWh",
      heading: "EcoFlow DELTA Pro 3",
      blurb:
        "De enige plug-in batterij met echte noodstroom-UPS en uitbreiding tot 48 kWh. Voor wie wil schalen.",
    },
    specs: {
      capacityKwh: 4.0,
      usableKwh: 3.7,
      maxOutputW: 4000,
      inverterIntegrated: true,
      expandable: true,
      maxExpansionKwh: 48,
      cycleLife: 4000,
      efficiencyPct: 91,
      chemistry: "LiFePO4",
      weightKg: 51.5,
      dimensionsCm: "69 × 34 × 41",
      ipRating: "IP54",
      noiseDb: 30,
      indoorOutdoor: "binnen",
      connections: [
        "AC-stekker (Schuko)",
        "XT60i PV-in",
        "WiFi",
        "BLE",
        "RJ45",
      ],
      warrantyYears: 5,
    },
    verdict: {
      score: 8.6,
      oneLiner: "De keuze voor wie ooit wil uitbreiden naar 20+ kWh.",
      bestFor: [
        "Techniek-enthousiastelingen",
        "Off-grid dromers",
        "Hoog-verbruikers met warmtepomp",
      ],
      notFor: [
        "Appartement-bewoners",
        "Budget onder €2000",
        "Wie iets stils wil",
      ],
    },
    pros: [
      "Schaalbaar tot 48 kWh",
      "Noodstroom-functie",
      "X-Boost tot 7200 W",
      "Home Assistant integratie",
    ],
    cons: [
      "Ventilator hoorbaar",
      "Groot en zwaar",
      "Firmware soms onvoorspelbaar",
    ],
    idealFor: [
      {
        label: "Beste voor noodstroom",
        description:
          "Switcht binnen 20 ms naar batterij bij stroomuitval. Draait koelkast + werkplek moeiteloos.",
      },
      {
        label: "Beste voor uitbreiders",
        description: "Voeg modules toe naar gelang je verbruik groeit.",
      },
    ],
    ratings: {
      performance: 9.3,
      installation: 8.0,
      app: 8.6,
      value: 7.9,
      support: 7.8,
      durability: 8.9,
    },
    images: [
      {
        src: "/img/models/ecoflow-delta-pro-3.jpg",
        alt: "EcoFlow DELTA Pro 3",
      },
    ],
    datasheetUrl: "/docs/ecoflow-delta-pro-3-datasheet.pdf",
    productPageUrl: "https://eu.ecoflow.com/products/delta-pro-3",
  },
  {
    slug: "zendure-solarflow-hyper-2000",
    brandSlug: "zendure",
    name: "SolarFlow Hyper 2000",
    fullName: "Zendure SolarFlow Hyper 2000 + AB2000S",
    tagline: "De slimste balkonbatterij voor doe-het-zelvers.",
    introYear: 2025,
    priceEur: 1149,
    affiliateUrl: "https://affiliate.example/zendure-hyper?ref=voltwise",
    hero: {
      eyebrow: "Beste voor balkon",
      heading: "Zendure SolarFlow Hyper 2000",
      blurb:
        "Volledig lokale API, direct werkend met Home Assistant en met 1,92 kWh uitbreidbare batterijen per stuk.",
    },
    specs: {
      capacityKwh: 1.92,
      usableKwh: 1.8,
      maxOutputW: 1200,
      inverterIntegrated: true,
      expandable: true,
      maxExpansionKwh: 7.68,
      cycleLife: 6000,
      efficiencyPct: 92,
      chemistry: "LiFePO4",
      weightKg: 19.2,
      dimensionsCm: "35 × 20 × 28",
      ipRating: "IP65",
      noiseDb: 22,
      indoorOutdoor: "beide",
      connections: [
        "AC-stekker (Schuko)",
        "MC4 PV-in (2×)",
        "WiFi",
        "BLE",
        "Zigbee",
      ],
      warrantyYears: 6,
    },
    verdict: {
      score: 8.8,
      oneLiner:
        "Beste keuze voor wie integratie met Home Assistant belangrijk vindt.",
      bestFor: [
        "Balkon-zonnepanelen (tot 4 panelen)",
        "Home Assistant-gebruikers",
        "DIY-installaties",
      ],
      notFor: [
        "Mensen zonder technische interesse",
        "Huishoudens >8 kWh dagverbruik",
      ],
    },
    pros: [
      "Volledig lokale API",
      "Home Assistant plug-in",
      "Compact voor balkon",
      "Prima prijs per kWh",
    ],
    cons: [
      "App-vertaling matig",
      "Fysieke afwerking minder premium",
      "Support in NL beperkt",
    ],
    idealFor: [
      {
        label: "Beste voor Home Assistant",
        description: "Directe integratie, alle sensoren via Zigbee/WiFi.",
      },
      {
        label: "Beste voor balkons",
        description: "Compact genoeg voor Amsterdamse 3e etage-balkons.",
      },
    ],
    ratings: {
      performance: 8.6,
      installation: 8.9,
      app: 8.2,
      value: 9.1,
      support: 7.2,
      durability: 8.7,
    },
    images: [
      {
        src: "/img/models/zendure-solarflow-hyper-2000.jpg",
        alt: "Zendure SolarFlow Hyper 2000",
      },
    ],
    datasheetUrl: "/docs/zendure-solarflow-hyper-2000-datasheet.pdf",
    productPageUrl: "https://www.zendure.com/products/solarflow-hyper-2000",
  },
  {
    slug: "bluetti-ac500-b300s",
    brandSlug: "bluetti",
    name: "AC500 + B300S",
    fullName: "Bluetti AC500 met B300S uitbreiding",
    tagline: "Brute capaciteit voor wie wil voorraad bouwen.",
    introYear: 2024,
    priceEur: 2399,
    affiliateUrl: "https://affiliate.example/bluetti-ac500?ref=voltwise",
    hero: {
      eyebrow: "Grootste capaciteit per euro",
      heading: "Bluetti AC500 + B300S",
      blurb:
        "Start met 3,07 kWh, groei naar 18,43 kWh. Ideaal voor grotere huizen met warmtepomp of laadpaal.",
    },
    specs: {
      capacityKwh: 3.07,
      usableKwh: 2.9,
      maxOutputW: 5000,
      inverterIntegrated: true,
      expandable: true,
      maxExpansionKwh: 18.43,
      cycleLife: 3500,
      efficiencyPct: 90,
      chemistry: "LiFePO4",
      weightKg: 36.7,
      dimensionsCm: "52 × 33 × 32",
      ipRating: "IP40",
      noiseDb: 45,
      indoorOutdoor: "binnen",
      connections: [
        "AC-stekker (Schuko)",
        "MC4 PV-in",
        "WiFi",
        "BLE",
        "RS485",
      ],
      warrantyYears: 5,
    },
    verdict: {
      score: 8.2,
      oneLiner: "Voor wie rekent in kWh per euro.",
      bestFor: [
        "Grote vrijstaande woningen",
        "Huizen met warmtepomp",
        "Langdurige noodstroom",
      ],
      notFor: [
        "Stille slaapkamers",
        "Appartementen",
        "Wie iets discreets wil",
      ],
    },
    pros: [
      "Meeste kWh per euro",
      "5000 W continu",
      "Lange back-up bij uitval",
      "Uitbreidbaar tot 18 kWh",
    ],
    cons: ["Luid onder vol vermogen", "Zwaar en groot", "Wat gedateerde app"],
    idealFor: [
      {
        label: "Beste voor grote huizen",
        description: "5 kW continu — draait een warmtepomp op piek moeiteloos.",
      },
      {
        label: "Beste voor noodstroom-voorraad",
        description: "Tot 18 kWh betekent 1,5 dag normaal verbruik.",
      },
    ],
    ratings: {
      performance: 9.0,
      installation: 7.5,
      app: 7.6,
      value: 9.2,
      support: 7.6,
      durability: 8.7,
    },
    images: [
      {
        src: "/img/models/bluetti-ac500-b300s.jpg",
        alt: "Bluetti AC500 met B300S",
      },
    ],
    datasheetUrl: "/docs/bluetti-ac500-b300s-datasheet.pdf",
    productPageUrl: "https://www.bluettipower.eu/products/bluetti-ac500-b300s",
  },
  {
    slug: "jackery-home-plus-2000",
    brandSlug: "jackery",
    name: "Home Plus 2000",
    fullName: "Jackery Home Plus 2000 v2",
    tagline: "Stil, strak, stilletjes slim.",
    introYear: 2025,
    priceEur: 1799,
    affiliateUrl: "https://affiliate.example/jackery-home-plus?ref=voltwise",
    hero: {
      eyebrow: "Beste design",
      heading: "Jackery Home Plus 2000",
      blurb:
        "De meest discrete plug-in batterij die we testten: 18 dB onder belasting, aluminium unibody, 2 kWh uitbreidbaar.",
    },
    specs: {
      capacityKwh: 2.0,
      usableKwh: 1.9,
      maxOutputW: 2200,
      inverterIntegrated: true,
      expandable: true,
      maxExpansionKwh: 8.0,
      cycleLife: 4500,
      efficiencyPct: 92,
      chemistry: "LiFePO4",
      weightKg: 26.0,
      dimensionsCm: "48 × 27 × 30",
      ipRating: "IP54",
      noiseDb: 18,
      indoorOutdoor: "binnen",
      connections: ["AC-stekker (Schuko)", "MC4 PV-in", "WiFi", "BLE"],
      warrantyYears: 5,
    },
    verdict: {
      score: 8.4,
      oneLiner: "De mooiste plug-in thuisbatterij die je kunt kopen.",
      bestFor: [
        "Woonkamers waar de batterij zichtbaar staat",
        "Appartementen",
        "Premium-zoekers",
      ],
      notFor: [
        "Prijsjagers",
        "Huishoudens >10 kWh verbruik",
        "Home Assistant-gebruikers",
      ],
    },
    pros: [
      "Extreem stil (18 dB)",
      "Unibody aluminium behuizing",
      "Uitstekende EU-support",
      "Betrouwbare LiFePO4-cellen",
    ],
    cons: [
      "Geen lokale API",
      "Premium-prijs",
      "Uitbreiding nog beperkt beschikbaar",
    ],
    idealFor: [
      {
        label: "Beste voor zichtbare plaatsing",
        description: "Mag gewoon in de woonkamer. Ziet eruit als een HiFi-set.",
      },
      {
        label: "Beste voor appartementen",
        description: "Onhoorbaar, onzichtbaar stil — ook 's nachts.",
      },
    ],
    ratings: {
      performance: 8.4,
      installation: 9.1,
      app: 8.0,
      value: 7.9,
      support: 8.6,
      durability: 8.5,
    },
    images: [
      {
        src: "/img/models/jackery-home-plus-2000.jpg",
        alt: "Jackery Home Plus 2000",
      },
    ],
    datasheetUrl: "/docs/jackery-home-plus-2000-datasheet.pdf",
    productPageUrl: "https://www.jackery.com/products/home-plus-2000",
  },
];

export function getModel(slug: string) {
  return MODELS.find((m) => m.slug === slug);
}

export function getModelsByBrand(brandSlug: string) {
  return MODELS.filter((m) => m.brandSlug === brandSlug);
}
