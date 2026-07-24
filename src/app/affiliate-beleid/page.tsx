import type { Metadata } from "next";
import { StaticInfoPage } from "@/components/modules/StaticInfoPage";

export const metadata: Metadata = {
  title: "Affiliate-beleid | Voltguide",
  description:
    "Uitleg over hoe affiliate-links bij Voltguide werken en hoe we onafhankelijk blijven.",
};

export default function AffiliatePolicyPage() {
  return (
    <StaticInfoPage
      eyebrow="Affiliate-beleid"
      title="Hoe wij geld verdienen"
      intro="Sommige links op Voltguide zijn affiliate-links. Als jij koopt via zo'n link, ontvangen we soms een commissie."
    >
      <p>
        Die commissie verandert jouw prijs niet. Wij laten dit expliciet zien op
        pagina&apos;s waar affiliate-links staan.
      </p>
      <p>
        Onze reviews en ranglijsten worden niet verkocht. Een merk kan dus geen
        positie kopen in onze vergelijkingen.
      </p>
      <p>
        Koop je via een partnerlink, dan is de webshop of fabrikant jouw
        verkoper: verzending, garantie en herroepingsrecht (in de EU doorgaans
        14 dagen bij online aankoop) volgen hun voorwaarden — niet die van
        Voltguide.
      </p>
    </StaticInfoPage>
  );
}
