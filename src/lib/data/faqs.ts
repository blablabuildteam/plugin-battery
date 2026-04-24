import type { FAQ } from "../types";

export const GLOBAL_FAQS: FAQ[] = [
  {
    q: "Wat is een plug-in thuisbatterij precies?",
    a: "Een plug-in batterij is een kant-en-klaar opslagsysteem dat je zelf in een stopcontact plugt. Geen installateur nodig, geen ingreep in de meterkast. Je plugt stekker in, app installeren, klaar.",
  },
  {
    q: "Is een plug-in batterij rendabel in 2026?",
    a: "Met de salderingsregeling die verder afbouwt en dynamische tarieven die nu gemiddeld €0,12 verschil per kWh tussen piek en dal laten zien, verdien je een plug-in batterij van €1200 gemiddeld terug in 4-6 jaar.",
  },
  {
    q: "Mag je zelf een plug-in batterij op het stopcontact aansluiten?",
    a: "Ja, mits het systeem voldoet aan NEN-EN-IEC 62040 en een NA-beveiliging heeft. Alle modellen in onze database voldoen aan deze eis.",
  },
  {
    q: "Hoe groot moet mijn plug-in batterij zijn?",
    a: "Richtlijn: pak 40-60% van je gemiddelde dagverbruik in kWh. Een huishouden met 10 kWh/dag gemiddeld zit goed met een 4-6 kWh systeem.",
  },
  {
    q: "Wat is beter: één grote of meerdere kleine plug-in batterijen?",
    a: "Hangt af van de stopcontacten en je verbruik. Meerdere kleine geven flexibelere plaatsing; één grote is efficiënter bij hoog piekverbruik zoals een warmtepomp.",
  },
];

export const MODEL_FAQS: Record<string, FAQ[]> = {
  "anker-solix-solarbank-2-e1600": [
    {
      q: "Werkt de Anker Solarbank 2 E1600 met Home Assistant?",
      a: "Er is geen officiële integratie, maar via de community-plugin is werken met Home Assistant mogelijk voor basisstatistieken.",
    },
    {
      q: "Hoeveel panelen kan ik op de Solarbank 2 aansluiten?",
      a: "Tot 2 MC4-paren, maximaal 1200 W PV-ingang in totaal — typisch 2-3 panelen van 400-450 Wp.",
    },
    {
      q: "Heeft de Solarbank 2 noodstroom?",
      a: "Nee, alleen dynamisch ontladen en laden. Voor UPS-functie kies je de EcoFlow DELTA Pro 3 of Bluetti AC500.",
    },
  ],
  "ecoflow-delta-pro-3": [
    {
      q: "Kan ik de DELTA Pro 3 gebruiken als noodstroom-UPS?",
      a: "Ja, met de EcoFlow Smart Home Panel 2 schakelt het systeem binnen 20 ms over op batterij bij stroomuitval.",
    },
    {
      q: "Is 48 kWh uitbreiding echt haalbaar?",
      a: "Ja, door 3 DELTA Pro 3 units te koppelen met elk maximaal 3 DELTA Pro 3 Smart Extra Battery-modules. Wel duur: reken €18.000+.",
    },
  ],
  "zendure-solarflow-hyper-2000": [
    {
      q: "Werkt de Zendure Hyper 2000 echt met Home Assistant?",
      a: "Ja. Zendure biedt een officiële integratie via MQTT en een community Home Assistant-addon die alle sensoren exposeert.",
    },
  ],
};
