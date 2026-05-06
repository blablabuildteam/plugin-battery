import type { Metadata } from "next";
import { StaticInfoPage } from "@/components/modules/StaticInfoPage";

export const metadata: Metadata = {
  title: "Nieuwsbrief van Voltguide",
  description:
    "Schrijf je in voor de wekelijkse Voltguide gids met prijsupdates, nieuwe tests en praktische kooptips.",
};

export default function NewsletterPage() {
  return (
    <StaticInfoPage
      eyebrow="Nieuwsbrief"
      title="De wekelijkse Voltguide gids"
      intro="Elke vrijdag sturen we de belangrijkste prijsbewegingen, nieuwe testresultaten en duidelijke koopadviezen voor plug-in thuisbatterijen."
    >
      <p>
        We delen alleen inhoud die helpt bij een betere keuze: welke modellen
        stijgen of dalen in prijs, welke firmware-update echt impact heeft, en
        welke deals je beter kunt overslaan.
      </p>
      <p>
        Inschrijven kan op de homepage via het formulier in de sectie
        &quot;Wekelijkse gids&quot;.
      </p>
    </StaticInfoPage>
  );
}
