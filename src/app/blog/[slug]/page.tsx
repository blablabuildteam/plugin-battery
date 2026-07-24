import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ARTICLES, getArticle, getPublishedArticles, CATEGORY_LABELS } from "@/lib/data/articles";
import { SITE, PUBLISHER_LD } from "@/lib/site";
import { FAQBlock } from "@/components/modules/FAQBlock";
import { ArticleBody } from "@/components/modules/ArticleBody";
import { Eyebrow } from "@/components/ui/primitives";
import { urls } from "@/lib/links";

// Re-check publish dates periodically so scheduled posts go live without redeploy.
export const revalidate = 3600;

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};

  const isScheduled = new Date(article.publishDate) > new Date();
  const canonicalUrl = `${SITE.url}/blog/${article.slug}`;
  return {
    title: `${article.title} | Voltguide`,
    description: article.description,
    alternates: { canonical: canonicalUrl },
    robots: isScheduled
      ? { index: false, follow: false, googleBot: { index: false, follow: false } }
      : { index: true, follow: true, googleBot: { index: true, follow: true } },
    openGraph: {
      title: article.title,
      description: article.description,
      url: canonicalUrl,
      type: "article",
      publishedTime: article.publishDate,
      modifiedTime: article.lastModified ?? article.publishDate,
      authors: [SITE.author],
      tags: article.tags,
    },
  };
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("nl-NL", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);

  // Hide articles that haven't been published yet
  if (!article || new Date(article.publishDate) > new Date()) notFound();

  const related = getPublishedArticles()
    .filter((a) => a.slug !== slug)
    .slice(0, 3);

  const canonicalUrl = `${SITE.url}/blog/${article.slug}`;

  // JSON-LD: Article
  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    datePublished: article.publishDate,
    dateModified: article.lastModified ?? article.publishDate,
    author: PUBLISHER_LD,
    publisher: PUBLISHER_LD,
    mainEntityOfPage: { "@type": "WebPage", "@id": canonicalUrl },
    keywords: article.tags.join(", "),
    inLanguage: "nl-NL",
  };

  // JSON-LD: BreadcrumbList
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE.url}/blog` },
      { "@type": "ListItem", position: 3, name: article.title, item: canonicalUrl },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      {article.faqs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: article.faqs.map((faq) => ({
                "@type": "Question",
                name: faq.q,
                acceptedAnswer: { "@type": "Answer", text: faq.a },
              })),
            }),
          }}
        />
      )}

      {/* Breadcrumb */}
      <nav className="py-4 border-b border-[color:var(--line-subtle)]">
        <div className="shell">
          <ol className="flex items-center gap-2 text-sm text-ink-3">
            <li><Link href="/" className="hover:text-ink-1 transition-colors">Home</Link></li>
            <li className="text-ink-4">/</li>
            <li><Link href="/blog" className="hover:text-ink-1 transition-colors">Blog</Link></li>
            <li className="text-ink-4">/</li>
            <li className="text-ink-2 truncate max-w-[240px]">{article.title}</li>
          </ol>
        </div>
      </nav>

      {/* Article header */}
      <header className="py-12 md:py-16 border-b border-[color:var(--line-strong)]">
        <div className="shell max-w-3xl">
          <div className="flex items-center gap-3 mb-6">
            <Eyebrow>{CATEGORY_LABELS[article.category]}</Eyebrow>
            <span className="text-ink-3 text-sm">·</span>
            <span className="text-ink-3 text-sm">{formatDate(article.publishDate)}</span>
            <span className="text-ink-3 text-sm">·</span>
            <span className="text-ink-3 text-sm">{article.readingTimeMin} min leestijd</span>
          </div>
          <h1 className="display text-[clamp(28px,4vw,48px)] leading-[1.05] mb-6">
            {article.title}
          </h1>
          <p className="text-lg text-ink-2 leading-relaxed">{article.description}</p>
          <p className="mt-4 text-sm text-ink-3">
            Door <span className="font-medium text-ink-2">{SITE.author}</span>
          </p>
        </div>
      </header>

      {/* Article body */}
      <article className="py-12 md:py-16">
        <div className="shell">
          <div className="max-w-3xl">
            <ArticleBody sections={article.sections} />
          </div>
        </div>
      </article>

      {/* FAQ */}
      {article.faqs.length > 0 && (
        <section className="py-12 border-t border-[color:var(--line-subtle)]">
          <div className="shell max-w-3xl">
            <FAQBlock
              faqs={article.faqs.map((f) => ({ q: f.q, a: f.a }))}
              title="Veelgestelde vragen"
            />
          </div>
        </section>
      )}

      {/* Related articles */}
      {related.length > 0 && (
        <section className="py-12 border-t border-[color:var(--line-subtle)] bg-[color:var(--surface-raised)]">
          <div className="shell">
            <h2 className="text-xl font-semibold text-ink-1 mb-8">Meer lezen</h2>
            <div className="grid gap-6 md:grid-cols-3">
              {related.map((a) => (
                <Link
                  key={a.slug}
                  href={`/blog/${a.slug}`}
                  className="group rounded-xl border border-[color:var(--line-subtle)] bg-white p-5 hover:border-[color:var(--volt)] hover:shadow-md transition-all"
                >
                  <p className="text-xs text-ink-3 mb-2">{CATEGORY_LABELS[a.category]} · {formatDate(a.publishDate)}</p>
                  <h3 className="text-[15px] font-semibold text-ink-1 leading-snug group-hover:text-[color:var(--volt)] transition-colors">
                    {a.title}
                  </h3>
                </Link>
              ))}
            </div>
            <div className="mt-8">
              <Link href="/blog" className="text-sm text-[color:var(--volt)] hover:underline font-medium">
                ← Alle artikelen
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* CTA strip */}
      <section className="py-12 border-t border-[color:var(--line-strong)]">
        <div className="shell max-w-3xl">
          <div className="rounded-2xl bg-[color:var(--volt)]/8 border border-[color:var(--volt)]/20 p-8 flex flex-col md:flex-row md:items-center gap-6">
            <div className="flex-1">
              <p className="font-semibold text-ink-1 mb-1">Klaar om te kiezen?</p>
              <p className="text-sm text-ink-2">Bekijk ons onafhankelijke overzicht van alle geteste plug-in batterijen.</p>
            </div>
            <Link
              href={urls.bestList()}
              className="btn-primary shrink-0"
            >
              Beste batterijen van 2026
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
