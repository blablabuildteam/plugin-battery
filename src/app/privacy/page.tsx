import type { Metadata } from "next";
import { StaticInfoPage } from "@/components/modules/StaticInfoPage";

export const metadata: Metadata = {
  title: "Privacyverklaring | Voltwise",
  description:
    "Lees hoe Voltwise omgaat met persoonsgegevens, analytics en nieuwsbriefgegevens.",
};

export default function PrivacyPage() {
  return (
    <StaticInfoPage
      eyebrow="Privacy"
      title="Privacyverklaring"
      intro="We verwerken zo min mogelijk persoonsgegevens en gebruiken data alleen voor het verbeteren van inhoud en gebruikerservaring."
    >
      <p>
        Als je je inschrijft voor de nieuwsbrief, gebruiken we je e-mailadres
        uitsluitend voor communicatie van Voltwise en kun je je altijd
        uitschrijven.
      </p>
      <p>
        Voor vragen over privacy kun je contact opnemen via{" "}
        <a href="mailto:redactie@voltwise.nl" className="lnk text-ink">
          redactie@voltwise.nl
        </a>
        .
      </p>
    </StaticInfoPage>
  );
}
