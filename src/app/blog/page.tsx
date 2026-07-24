import Link from "next/link";
import type { Metadata } from "next";
import {
  getPublishedArticles,
  getScheduledArticles,
  CATEGORY_LABELS,
} from "@/lib/data/articles";
import { SITE } from "@/lib/site";
import { SectionHeader } from "@/components/ui/primitives";
import { urls } from "@/lib/links";

// Listing must refresh so newly published + upcoming calendar stay accurate.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Blog — Actueel over plug-in thuisbatterijen | Voltguide",
  description:
    "Nieuws, koopgidsen en financiële analyses over plug-in thuisbatterijen. Onafhankelijk samengesteld door de Voltguide-redactie.",
  alternates: { canonical: `${SITE.url}/blog` },
  robots: { index: true, follow: true },
};

const CATEGORY_COLORS: Record<string, string> = {
  gids: "bg-[color:var(--volt)]/15 text-[color:var(--volt)]",
  nieuws: "bg-sky-400/15 text-sky-600",
  vergelijking: "bg-purple-400/15 text-purple-600",
  installatie: "bg-emerald-400/15 text-emerald-600",
  financieel: "bg-amber-400/15 text-amber-700",
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("nl-NL", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function BlogPage() {
  const articles = getPublishedArticles();
  const upcoming = getScheduledArticles().slice(0, 6);

  return (
    <>
      <section className="py-14 md:py-20 border-b border-[color:var(--line-strong)]">
        <div className="shell">
          <SectionHeader
            eyebrow="Voltguide Blog"
            title={
              <>
                Alles over plug-in
                <br />
                <span className="display-italic">thuisbatterijen.</span>
              </>
            }
            intro="Koopgidsen, financiële analyses en installatie-uitleg — onafhankelijk geschreven door onze redactie. Nieuwe artikelen ongeveer elke twee weken."
          />
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="shell">
          {articles.length === 0 ? (
            <p className="text-ink-3">Binnenkort verschijnen hier de eerste artikelen.</p>
          ) : (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {articles.map((article) => (
                <Link
                  key={article.slug}
                  href={`/blog/${article.slug}`}
                  className="group flex flex-col rounded-2xl border border-[color:var(--line-subtle)] bg-[color:var(--surface-raised)] hover:border-[color:var(--volt)] hover:shadow-lg transition-all duration-200 overflow-hidden"
                >
                  <div className="px-6 pt-6 pb-4 flex items-center justify-between gap-3">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        CATEGORY_COLORS[article.category] ?? "bg-zinc-100 text-zinc-600"
                      }`}
                    >
                      {CATEGORY_LABELS[article.category]}
                    </span>
                    <span className="text-xs text-ink-3 whitespace-nowrap">
                      {formatDate(article.publishDate)}
                    </span>
                  </div>

                  <div className="px-6 pb-6 flex flex-col flex-1 gap-3">
                    <h2 className="text-[17px] font-semibold text-ink-1 leading-snug group-hover:text-[color:var(--volt)] transition-colors">
                      {article.title}
                    </h2>
                    <p className="text-sm text-ink-2 leading-relaxed line-clamp-3 flex-1">
                      {article.description}
                    </p>
                    <div className="flex items-center gap-3 pt-2">
                      <span className="text-xs text-ink-3">
                        {article.readingTimeMin} min leestijd
                      </span>
                      <span className="ml-auto text-xs font-medium text-[color:var(--volt)] group-hover:underline">
                        Lees artikel →
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {upcoming.length > 0 && (
            <div className="mt-16 pt-10 border-t border-[color:var(--line-subtle)]">
              <h2 className="display-tight text-2xl md:text-3xl text-ink-1 mb-2">
                Binnenkort op de planning
              </h2>
              <p className="text-sm text-ink-3 mb-8 max-w-2xl">
                Redactionele kalender — artikelen gaan automatisch live op hun
                publicatiedatum (geen handmatige deploy nodig).
              </p>
              <ol className="space-y-4 max-w-3xl">
                {upcoming.map((article) => (
                  <li
                    key={article.slug}
                    className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4 border-b border-[color:var(--line-subtle)] pb-4"
                  >
                    <time
                      dateTime={article.publishDate}
                      className="shrink-0 text-sm font-mono text-ink-3 w-36"
                    >
                      {formatDate(article.publishDate)}
                    </time>
                    <div>
                      <p className="font-medium text-ink-1">{article.title}</p>
                      <p className="text-sm text-ink-3 mt-0.5">
                        {CATEGORY_LABELS[article.category]}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          )}

          <div className="mt-16 pt-10 border-t border-[color:var(--line-subtle)]">
            <p className="text-ink-2 text-sm">
              Op zoek naar een compleet overzicht?{" "}
              <Link
                href={urls.guide()}
                className="text-[color:var(--volt)] hover:underline font-medium"
              >
                Lees de complete koopgids →
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
