import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { BRAND_LAUNCH_SCHEDULE, isBrandLaunched } from "@/lib/schedule";

const KNOWN_BRANDS = new Set(Object.keys(BRAND_LAUNCH_SCHEDULE));

/**
 * Returns true when the page at `pathname` should be blocked from indexing
 * because its brand has not yet reached its launch date.
 */
function shouldNoIndex(pathname: string): boolean {
  const parts = pathname.split("/").filter(Boolean);
  if (parts.length === 0) return false;

  const first = parts[0];

  // Brand-vs-Brand comparison page: /brand-a-vs-brand-b[/...]
  if (first.includes("-vs-")) {
    for (const slug of KNOWN_BRANDS) {
      if (first.startsWith(slug + "-vs-")) {
        const other = first.slice(slug.length + 4);
        if (KNOWN_BRANDS.has(other)) {
          return !isBrandLaunched(slug) || !isBrandLaunched(other);
        }
      }
    }
    return false;
  }

  // Regular brand page: /brand[/anything]
  if (KNOWN_BRANDS.has(first)) {
    return !isBrandLaunched(first);
  }

  return false;
}

export function middleware(request: NextRequest) {
  const host = request.headers.get("host")?.toLowerCase() ?? "";

  // Collapse apex → www so canonicals, sitemap and crawlers share one host.
  if (host === "voltguide.nl") {
    const url = request.nextUrl.clone();
    url.host = "www.voltguide.nl";
    url.protocol = "https:";
    return NextResponse.redirect(url, 308);
  }

  if (shouldNoIndex(request.nextUrl.pathname)) {
    const response = NextResponse.next();
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
    return response;
  }
  return NextResponse.next();
}

export const config = {
  // Run on all routes except Next.js internals and static assets
  matcher: ["/((?!_next/|_vercel/|img/|docs/|favicon|icon\\.svg|apple-icon|opengraph-image|twitter-image|robots\\.txt|sitemap\\.xml|llms\\.txt|llms-full\\.txt|catalogus\\.md|prijzen\\.md).*)"],
};
