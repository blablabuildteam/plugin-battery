"use client";

import { track } from "@/lib/tracking";
import type { ReactNode } from "react";

/**
 * Every outbound affiliate click funnels through this wrapper —
 * fires tracking before navigating so revenue is always attributable.
 */
export function AffiliateLink({
  href,
  rel,
  className,
  children,
  source,
}: {
  href: string;
  rel?: string;
  className?: string;
  children: ReactNode;
  source?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel={rel ?? "sponsored nofollow noopener"}
      className={className}
      onClick={() =>
        track("affiliate_click", {
          url: href,
          source,
          path: typeof window !== "undefined" ? window.location.pathname : "",
        })
      }
    >
      {children}
    </a>
  );
}
