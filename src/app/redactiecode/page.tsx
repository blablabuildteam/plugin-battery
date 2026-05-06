import type { Metadata } from "next";
import { StaticInfoPage } from "@/components/modules/StaticInfoPage";

export const metadata: Metadata = {
  title: "Redactiecode | Voltguide",
  description:
    "Onze redactionele principes: onafhankelijkheid, transparantie en reproduceerbare testmethodiek.",
};

export default function EditorialCodePage() {
  return (
    <StaticInfoPage
      eyebrow="Redactiecode"
      title="Onze redactionele spelregels"
      intro="Voltguide volgt vaste richtlijnen om vergelijkingen eerlijk, controleerbaar en nuttig te houden."
    >
      <p>
        We testen modellen volgens dezelfde methodiek en publiceren onze
        bevindingen zonder voorafgaande goedkeuring van merken.
      </p>
      <p>
        Redactionele keuzes zijn altijd gescheiden van commerciële belangen. Een
        commissie bepaalt nooit de inhoud van een verdict.
      </p>
    </StaticInfoPage>
  );
}
