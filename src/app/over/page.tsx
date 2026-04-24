import type { Metadata } from "next";
import { StaticInfoPage } from "@/components/modules/StaticInfoPage";

export const metadata: Metadata = {
  title: "Over Voltwise",
  description:
    "Leer hoe Voltwise plug-in thuisbatterijen test, vergelijkt en beoordeelt.",
};

export default function AboutPage() {
  return (
    <StaticInfoPage
      eyebrow="Over ons"
      title="Onafhankelijke keuzes, zonder webshop-ruis"
      intro="Voltwise is een redactioneel platform dat plug-in thuisbatterijen test en vergelijkt, zodat jij sneller de juiste keuze maakt."
    >
      <p>
        Onze focus ligt op praktische beslissingen: welk model past bij jouw
        woningtype, energieverbruik en budget.
      </p>
      <p>
        We schrijven voor lezers, niet voor fabrikanten. Daarom zijn onze
        vergelijkingen duidelijk, kritisch en altijd gericht op jouw situatie.
      </p>
    </StaticInfoPage>
  );
}
