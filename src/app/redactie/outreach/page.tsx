import type { Metadata } from "next";
import { OutreachClient } from "./OutreachClient";

export const metadata: Metadata = {
  title: "Outreach | Redactie",
  robots: { index: false, follow: false },
};

export default function OutreachPage() {
  return <OutreachClient />;
}
