import type { Brand } from "../types";

export const BRANDS: Brand[] = [
  {
    slug: "anker-solix",
    name: "Anker Solix",
    country: "China / DE HQ",
    foundedYear: 2011,
    tagline: "Consumer-tech vakmanschap, nu voor thuisenergie.",
    description:
      "Anker Solix is de energie-divisie van Anker Innovations. Bekend om degelijke afwerking, voorspelbare software-updates en sterke consumentenservice in de Benelux.",
    strengths: [
      "Uitstekende app (Solix)",
      "Nederlandstalige support",
      "Solide garantievoorwaarden",
    ],
    weaknesses: ["Premium prijspunt", "Beperkte installateursintegratie"],
    supportRating: 8.6,
    appRating: 9.1,
    warrantyYears: 10,
    affiliateUrl: "https://affiliate.example/anker-solix?ref=voltwise",
    discountCode: {
      code: "VOLTWISE50",
      value: "€50 korting bij Anker Solix",
      expires: "2026-12-31",
    },
    accentColor: "#00B7B7",
    homepageUrl: "https://www.anker.com/eu-en/solix",
    // Drop a file at /public/img/brands/anker-solix.svg to auto-activate
    logo: "/img/brands/anker-solix.svg",
  },
  {
    slug: "ecoflow",
    name: "EcoFlow",
    country: "China",
    foundedYear: 2017,
    tagline: "Modulair, snel en agressief vernieuwend.",
    description:
      "EcoFlow speelt in op elke nieuwe trend. Systemen als PowerStream en DELTA Pro zijn gewild bij vroege adopters die kiezen voor uitbreidbaarheid en slimme dynamische tarieven.",
    strengths: [
      "Sterke uitbreidbaarheid",
      "Snelle productinnovatie",
      "Dynamische energietarieven-integratie",
    ],
    weaknesses: [
      "Soms chaotische product-lineup",
      "Firmware-updates vragen geduld",
    ],
    supportRating: 7.8,
    appRating: 8.5,
    warrantyYears: 5,
    affiliateUrl: "https://affiliate.example/ecoflow?ref=voltwise",
    discountCode: {
      code: "VOLTWISE-ECO",
      value: "€75 korting op Delta-serie",
      expires: "2026-09-30",
    },
    accentColor: "#1E6FE5",
    homepageUrl: "https://eu.ecoflow.com",
    logo: "/img/brands/ecoflow.svg",
  },
  {
    slug: "zendure",
    name: "Zendure",
    country: "China / US",
    foundedYear: 2017,
    tagline: "De keuze van de technisch onderlegde doe-het-zelver.",
    description:
      "Zendure's SolarFlow-systeem blinkt uit in balkonscenario's: kleine voetafdruk, echte AC-koppeling en prima ondersteuning voor Home Assistant.",
    strengths: ["Open API", "Home Assistant-ready", "Uitstekend voor balkons"],
    weaknesses: ["App-vertalingen matig", "Klantenservice in piek langzaam"],
    supportRating: 7.2,
    appRating: 7.9,
    warrantyYears: 6,
    affiliateUrl: "https://affiliate.example/zendure?ref=voltwise",
    discountCode: {
      code: "VOLTWISE-ZEN",
      value: "6% korting op SolarFlow-sets",
    },
    accentColor: "#F66E1C",
    homepageUrl: "https://www.zendure.com",
    logo: "/img/brands/zendure.svg",
  },
  {
    slug: "jackery",
    name: "Jackery",
    country: "US / Japan",
    foundedYear: 2012,
    tagline: "Mobiele kracht, nu ook voor thuis.",
    description:
      "Jackery bouwde naam met portable power stations. De Home Plus-serie brengt die betrouwbaarheid naar semi-permanente plug-in installaties voor appartementen en tiny houses.",
    strengths: [
      "Zeer stille werking",
      "Premium industrieel design",
      "Sterke merkreputatie",
    ],
    weaknesses: [
      "Minder geschikt voor >5 kWh",
      "App nog in ontwikkeling voor EU",
    ],
    supportRating: 8.1,
    appRating: 7.5,
    warrantyYears: 5,
    affiliateUrl: "https://affiliate.example/jackery?ref=voltwise",
    accentColor: "#111827",
    homepageUrl: "https://www.jackery.com",
    logo: "/img/brands/jackery.svg",
  },
  {
    slug: "bluetti",
    name: "Bluetti",
    country: "China",
    foundedYear: 2019,
    tagline: "Prijs-kwaliteit koploper voor plug-in thuisbatterijen.",
    description:
      "Bluetti's AC-serie en EP500-reeks domineren het middensegment. Je krijgt veel kWh voor je euro, met degelijke LiFePO4-cellen.",
    strengths: [
      "Beste prijs per kWh",
      "Grote capaciteitsopties",
      "Brede compatibiliteit",
    ],
    weaknesses: ["Gewicht hoog", "Ventilator hoorbaar onder last"],
    supportRating: 7.6,
    appRating: 7.8,
    warrantyYears: 5,
    affiliateUrl: "https://affiliate.example/bluetti?ref=voltwise",
    discountCode: {
      code: "VOLTWISE-BLU",
      value: "€120 korting bij aankoop >€1500",
    },
    accentColor: "#2D6A4F",
    homepageUrl: "https://www.bluettipower.eu",
    logo: "/img/brands/bluetti.svg",
  },
];

export function getBrand(slug: string) {
  return BRANDS.find((b) => b.slug === slug);
}
