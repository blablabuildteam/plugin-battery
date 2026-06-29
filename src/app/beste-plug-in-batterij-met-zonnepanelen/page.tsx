import type { Metadata } from "next";
import { USE_CASES } from "@/lib/data/usecases";
import { UseCaseTemplate } from "@/templates/UseCaseTemplate";

const UC = USE_CASES["met-zonnepanelen"];

export const metadata: Metadata = {
  title: UC.title,
  description: UC.description,
  alternates: { canonical: `/${UC.slug}` },
};

export default function Page() {
  return <UseCaseTemplate slugKey="met-zonnepanelen" />;
}
