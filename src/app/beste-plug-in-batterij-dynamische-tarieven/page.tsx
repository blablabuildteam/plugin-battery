import type { Metadata } from "next";
import { USE_CASES } from "@/lib/data/usecases";
import { UseCaseTemplate } from "@/templates/UseCaseTemplate";

const UC = USE_CASES["dynamische-tarieven"];

export const metadata: Metadata = {
  title: UC.title,
  description: UC.description,
  alternates: { canonical: `/${UC.slug}` },
};

export default function Page() {
  return <UseCaseTemplate slugKey="dynamische-tarieven" />;
}
