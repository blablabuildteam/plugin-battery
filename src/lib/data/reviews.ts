import type { Review } from "../types";

export const REVIEWS: Review[] = [
  {
    modelSlug: "solarbank-2-e1600-pro",
    brandSlug: "anker-solix",
    publishedAt: "2026-02-14",
    updatedAt: "2026-04-03",
    author: "Mats Veldhuizen",
    testedDays: 92,
    summary:
      "92 dagen Anker SOLIX Solarbank 2 E1600 Pro in een Utrechtse tussenwoning. Stil, voorspelbaar en met dynamische tarieven €71 extra besparing per maand.",
    sections: [
      {
        heading: "Installatie en eerste indruk",
        body: "De Solarbank 2 E1600 Pro komt bijna vakkundig verpakt binnen. Stekker in, app opent, BLE-pairing in 90 seconden. Geen enkel ander systeem dat we testten gaat zo soepel. Wie al eens een slimme thermostaat heeft geïnstalleerd, is hier binnen een kwartier klaar.",
      },
      {
        heading: "Prestaties in de dagelijkse praktijk",
        body: "Over 92 dagen: 98,7% uptime, 1 firmware-update zonder onderbreking, geen enkele failover. IP65-behuizing hing buiten achter het schuurtje — geen condensatie.",
      },
      {
        heading: "Financieel rendement",
        body: "Gekoppeld aan Tibber via de SOLIX P1 meter: gemiddeld €2,37 besparing per dag. Met huidig tarief een terugverdientijd van circa 4,5 jaar — zonder subsidie.",
      },
    ],
    verdict:
      "Als je een plug-in batterij wilt die écht werkt zonder gedoe: dit is hem. De premium-prijs is het waard.",
  },
  {
    modelSlug: "stream-ultra",
    brandSlug: "ecoflow",
    publishedAt: "2026-01-20",
    updatedAt: "2026-03-28",
    author: "Sietske Bosma",
    testedDays: 60,
    summary:
      "60 dagen met de EcoFlow STREAM Ultra: dynamische tarieven, stabiele koppeling en eenvoudige installatie.",
    sections: [
      {
        heading: "Installatie",
        body: "Plug-and-play met EcoFlow P1 meter. App werkt goed — Nederlandstalig met duidelijke grafieken. MPPT-ingangen werken stabiel met onze 2000 Wp opstelling.",
      },
      {
        heading: "Gebruik en prestaties",
        body: "800 W ontlaadvermogen is merkbaar bij gelijktijdig gebruik van meerdere apparaten. Voor een gemiddeld huishouden (zonder warmtepomp) is dit ruim voldoende.",
      },
    ],
    verdict:
      "De STREAM Ultra is een uitstekende keuze voor wie zonnepanelen heeft en wil profiteren van dynamische tarieven.",
  },
];

export function getReview(modelSlug: string, brandSlug?: string) {
  if (brandSlug) {
    return REVIEWS.find((r) => r.modelSlug === modelSlug && r.brandSlug === brandSlug);
  }
  return REVIEWS.find((r) => r.modelSlug === modelSlug);
}
