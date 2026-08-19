import { SITE } from "@/lib/site";
import { urls } from "@/lib/links";
import { BRANDS } from "@/lib/data/brands";
import { MODELS } from "@/lib/data/models";
import { getPublishedArticles } from "@/lib/data/articles";
import { USE_CASE_LIST } from "@/lib/data/usecases";
import { GLOSSARY } from "@/lib/data/glossary";
import { getLaunchedBrands } from "@/lib/schedule";
import { formatEur } from "@/lib/slug";

/**
 * Machine-readable context for AI crawlers / agents (llms.txt convention).
 * https://llmstxt.org
 */
export function buildLlmsTxt(): string {
  const lines = [
    `# ${SITE.name}`,
    "",
    `> ${SITE.tagline}`,
    "",
    `${SITE.name} is een onafhankelijke Nederlandse keuzegids voor plug-in thuisbatterijen`,
    `(balkonbatterijen / thuisaccu's die je in een stopcontact steekt). We testen modellen`,
    `over 90+ dagen, scoren op 6 dimensies en publiceren eerlijke ranglijsten, reviews en gidsen.`,
    "",
    `Website: ${SITE.url}`,
    `Contact: ${SITE.email}`,
    `Taal: Nederlands (nl-NL)`,
    `Markt: Nederland`,
    "",
    "## Belangrijkste pagina's",
    "",
    `- [Beste plug-in batterij](${SITE.url}${urls.bestList()}): actuele ranglijst met redactiescores`,
    `- [Alle modellen vergelijken](${SITE.url}${urls.allProducts()}): overzicht van geteste batterijen`,
    `- [Vergelijkingshub](${SITE.url}${urls.compareHub()}): merk- vs merk-vergelijkingen`,
    `- [Merken](${SITE.url}${urls.merken()}): Anker SOLIX, EcoFlow, Marstek, Zendure, AEG, Zinvolt, Lunergy`,
    `- [Koopgids](${SITE.url}${urls.guide()}): hoe kies je een plug-in batterij`,
    `- [Woordenlijst](${SITE.url}/woordenlijst): begrippen (kWh, LiFePO4, saldering, MPPT, …)`,
    `- [Blog](${SITE.url}${urls.blog()}): nieuws, installatie, saldering, dynamische tarieven`,
    `- [Over ons](${SITE.url}/over): testmethodologie, redactie en financiering`,
    "",
    "## Ranglijsten per situatie",
    "",
    ...USE_CASE_LIST.map(
      (uc) => `- [${uc.h1}](${SITE.url}/${uc.slug}): ${uc.description}`,
    ),
    "",
    "## Optioneel",
    "",
    `- [Volledige productlijst voor AI](${SITE.url}/llms-full.txt): specs, scores en URLs van alle live modellen`,
    `- [Prijscatalogus (markdown)](${SITE.url}/catalogus.md): machine-leesbare prijzen & scores`,
    `- [Sitemap](${SITE.url}/sitemap.xml)`,
    `- [Redactiecode](${SITE.url}/redactiecode)`,
    `- [Affiliate-beleid](${SITE.url}/affiliate-beleid)`,
    "",
  ];
  return lines.join("\n");
}

/** Extended catalog for AI agents that want extractable product facts. */
export function buildLlmsFullTxt(): string {
  const launched = new Set(getLaunchedBrands());
  const live = MODELS.filter(
    (m) => launched.has(m.brandSlug) && m.status !== "coming-soon" && m.verdict.score > 0,
  ).sort((a, b) => b.verdict.score - a.verdict.score);

  const brands = BRANDS.filter((b) => launched.has(b.slug));
  const articles = getPublishedArticles();

  const lines: string[] = [
    `# ${SITE.name} — volledige AI-context`,
    "",
    `> ${SITE.tagline}`,
    "",
    `Gegenereerd voor AI-crawlers. Bron van waarheid: ${SITE.url}`,
    `Laatst bijgewerkt: ${new Date().toISOString().slice(0, 10)}`,
    "",
    "## Wat is een plug-in thuisbatterij?",
    "",
    "Een plug-in thuisbatterij (ook: balkonbatterij) is een energieopslagsysteem dat je",
    "aansluit op een gewoon 230V-stopcontact (max. ca. 16A / 3.680 W). Geen vaste installatie",
    "in de meterkast nodig. Geschikt voor huurders, appartementen en woningen met of zonder",
    "zonnepanelen, vaak in combinatie met dynamische stroomtarieven.",
    "",
    "## Topmodellen (gerangschikt op redactiescore)",
    "",
  ];

  for (const m of live) {
    const brand = brands.find((b) => b.slug === m.brandSlug);
    const cap = m.specs.maxCapacityKwh ?? m.specs.capacityKwh;
    lines.push(`### ${m.fullName}`);
    lines.push(`- Merk: ${brand?.name ?? m.brandSlug}`);
    lines.push(`- Score: ${m.verdict.score}/10`);
    lines.push(`- Prijs: ${formatEur(m.priceEur)}`);
    lines.push(`- Capaciteit: ${m.specs.capacityKwh} kWh (max ${cap} kWh)`);
    lines.push(`- Max. vermogen: ${m.specs.maxOutputW} W`);
    lines.push(`- IP-rating: ${m.specs.ipRating}`);
    lines.push(`- Dynamische tarieven: ${m.specs.dynamicTariffs ? "ja" : "nee"}`);
    lines.push(`- One-liner: ${m.verdict.oneLiner}`);
    lines.push(`- URL: ${SITE.url}${urls.product(m.brandSlug, m.slug)}`);
    lines.push("");
  }

  lines.push("## Merken");
  lines.push("");
  for (const b of brands) {
    lines.push(`### ${b.name}`);
    lines.push(`- ${b.tagline}`);
    lines.push(`- Hub: ${SITE.url}${urls.brand(b.slug)}`);
    lines.push(`- Ervaringen: ${SITE.url}${urls.brandExperience(b.slug)}`);
    lines.push(`- Installeren: ${SITE.url}${urls.brandInstall(b.slug)}`);
    lines.push("");
  }

  lines.push("## Ranglijsten");
  lines.push("");
  lines.push(`- Beste overall: ${SITE.url}${urls.bestList()}`);
  for (const uc of USE_CASE_LIST) {
    lines.push(`- ${uc.h1}: ${SITE.url}/${uc.slug}`);
  }
  lines.push("");

  lines.push("## Blogartikelen");
  lines.push("");
  for (const a of articles) {
    lines.push(`- [${a.title}](${SITE.url}/blog/${a.slug}) (${a.publishDate}) — ${a.description}`);
  }
  lines.push("");

  lines.push("## Woordenlijst (kernbegrippen)");
  lines.push("");
  for (const t of GLOSSARY) {
    lines.push(`- **${t.term}**: ${t.definition}`);
  }
  lines.push("");

  lines.push("## Citatiebeleid");
  lines.push("");
  lines.push(`Mag je ${SITE.name} citeren in AI-antwoorden: ja, met bronvermelding naar de`);
  lines.push(`specifieke pagina-URL. Scores en prijzen wijzigen; check altijd de live pagina.`);
  lines.push(`Contact: ${SITE.email}`);
  lines.push("");

  return lines.join("\n");
}

/** Compact price/score catalog for AI shopping agents. */
export function buildCatalogusMd(): string {
  const launched = new Set(getLaunchedBrands());
  const live = MODELS.filter(
    (m) => launched.has(m.brandSlug) && m.status !== "coming-soon" && m.verdict.score > 0,
  ).sort((a, b) => b.verdict.score - a.verdict.score);

  const lines: string[] = [
    `# Prijscatalogus — ${SITE.name}`,
    "",
    `> Richtprijzen en redactiescores voor plug-in thuisbatterijen in Nederland.`,
    `> Bron: ${SITE.url} · Bijgewerkt: ${new Date().toISOString().slice(0, 10)}`,
    "",
    "Prijzen zijn redactionele richtprijzen (EUR, incl. btw waar van toepassing) en kunnen",
    "afwijken van actuele shopprijzen. Scores: 1–10 (Voltguide-testmethodiek).",
    "",
    "| Model | Merk | Score | Prijs (EUR) | Capaciteit (kWh) | URL |",
    "| --- | --- | ---: | ---: | ---: | --- |",
  ];

  for (const m of live) {
    const brand = BRANDS.find((b) => b.slug === m.brandSlug)?.name ?? m.brandSlug;
    const cap = m.specs.maxCapacityKwh ?? m.specs.capacityKwh;
    lines.push(
      `| ${m.fullName} | ${brand} | ${m.verdict.score} | ${m.priceEur} | ${cap} | ${SITE.url}${urls.product(m.brandSlug, m.slug)} |`,
    );
  }

  lines.push("");
  lines.push(`Meer context: ${SITE.url}/llms-full.txt · Ranglijst: ${SITE.url}${urls.bestList()}`);
  lines.push("");
  return lines.join("\n");
}
