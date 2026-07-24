import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { getLaunchedBrands } from "@/lib/schedule";

// Force dynamic so robots.txt recalculates on every request —
// no redeploy needed as phases go live.
export const dynamic = "force-dynamic";

export default function robots(): MetadataRoute.Robots {
  const launched = getLaunchedBrands();

  if (launched.length === 0) {
    return {
      rules: { userAgent: "*", disallow: "/" },
      sitemap: `${SITE.url}/sitemap.xml`,
      host: SITE.url,
    };
  }

  return {
    rules: [
      {
        userAgent: [
          "Googlebot",
          "Google-Extended",
          "Bingbot",
          "Slurp",
          "GPTBot",
          "ChatGPT-User",
          "OAI-SearchBot",
          "PerplexityBot",
          "ClaudeBot",
          "anthropic-ai",
          "Applebot",
          "DuckDuckBot",
          "meta-externalagent",
        ],
        allow: "/",
        disallow: ["/redactie/", "/api/outreach/"],
      },
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/redactie/", "/api/outreach/"],
      },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
