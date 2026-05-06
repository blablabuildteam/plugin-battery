import type { MetadataRoute } from "next";
import { SITE, INDEXED_BRANDS } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  // Full crawl block until at least one brand is indexed
  if (INDEXED_BRANDS.length === 0) {
    return {
      rules: { userAgent: "*", disallow: "/" },
      sitemap: `${SITE.url}/sitemap.xml`,
      host: SITE.url,
    };
  }

  // Once indexing starts: open to all bots, sitemap controls discovery,
  // per-page <meta robots> tags control what gets indexed.
  return {
    rules: [
      // Explicitly welcome AI search engine crawlers
      {
        userAgent: [
          "Googlebot",
          "Bingbot",
          "Slurp",
          "GPTBot",
          "ChatGPT-User",
          "PerplexityBot",
          "ClaudeBot",
          "anthropic-ai",
          "Applebot",
          "DuckDuckBot",
        ],
        allow: "/",
      },
      { userAgent: "*", allow: "/" },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
