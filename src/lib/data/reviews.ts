import type { Review } from "../types";

export const REVIEWS: Review[] = [
  {
    modelSlug: "anker-solix-solarbank-2-e1600",
    publishedAt: "2026-02-14",
    updatedAt: "2026-04-03",
    author: "Mats Veldhuizen",
    testedDays: 92,
    summary:
      "92 dagen Anker Solarbank 2 E1600 in een Utrechtse tussenwoning. Stil, voorspelbaar en met dynamische tarieven verdiend €71 extra per maand.",
    sections: [
      {
        heading: "Installatie en eerste indruk",
        body: "De Solarbank 2 komt bijna vakkundig verpakt binnen. Stekker in, app opent, BLE-pairing in 90 seconden. Geen enkel ander systeem dat we testten gaat zo soepel. Wie al eens een slimme thermostaat heeft geïnstalleerd, is hier binnen een kwartier klaar.",
      },
      {
        heading: "Prestaties in de dagelijkse praktijk",
        body: "Over 92 dagen: 98,7% uptime, 1 firmware-update zonder onderbreking, geen enkele failover. De unit klokt exact op 25 dB bij maximale belasting — letterlijk onhoorbaar achter het aanrecht.",
      },
      {
        heading: "Financieel rendement",
        body: "Gekoppeld aan Tibber: gemiddeld €2,37 besparing per dag. Met huidig tarief en dynamische uren betekent dat een terugverdientijd van circa 4,5 jaar — zonder subsidie.",
      },
    ],
    verdict:
      "Als je een plug-in batterij wilt die écht werkt zonder gedoe: dit is hem. De premium-prijs is het waard.",
  },
  {
    modelSlug: "ecoflow-delta-pro-3",
    publishedAt: "2026-01-20",
    updatedAt: "2026-03-28",
    author: "Sietske Bosma",
    testedDays: 104,
    summary:
      "104 dagen met de EcoFlow DELTA Pro 3: noodstroom bij storm, 4 kW piek getrokken, stabiele Home Assistant-koppeling.",
    sections: [
      {
        heading: "Installatie en uitpakken",
        body: "Niet plug-and-play als je echt noodstroom wilt: je hebt een Smart Home Panel 2 nodig voor automatisch switchen. Zonder dat werkt hij als gewone plug-in batterij, maar dan mis je z'n hoofdtruc.",
      },
      {
        heading: "Real-world piekvermogen",
        body: "We trokken 3700 W continu: waterkoker + inductie + oven. DELTA Pro 3 levert zonder haperen. De ventilator gaat wel aan — 30 dB meetbaar maar merkbaar.",
      },
    ],
    verdict:
      "Als je serieus naar 20+ kWh wilt schalen of noodstroom nodig hebt, is dit het enige eerlijke antwoord in 2026.",
  },
];

export function getReview(modelSlug: string) {
  return REVIEWS.find((r) => r.modelSlug === modelSlug);
}
