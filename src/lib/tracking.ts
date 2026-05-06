/**
 * Tracking facade.
 *
 * Wrap real integrations (GA4, Plausible, Segment, Posthog) behind this
 * one surface so every component calls the same API.
 * Every affiliate click, lead submit, decision-block click funnels through here.
 */
declare global {
  interface Window {
    voltguide?: {
      track: (event: string, props?: Record<string, unknown>) => void;
    };
    dataLayer?: Array<Record<string, unknown>>;
    plausible?: (event: string, opts?: { props?: Record<string, unknown> }) => void;
  }
}

export type TrackableEvent =
  | "page_view"
  | "affiliate_click"
  | "compare_start"
  | "compare_winner_click"
  | "decision_block_click"
  | "lead_submit"
  | "lead_intent"
  | "discount_copy"
  | "review_scroll_50"
  | "review_scroll_90";

export function track(event: TrackableEvent, props: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  // Plausible (if loaded)
  try {
    window.plausible?.(event, { props });
  } catch {
    /* noop */
  }
  // GA4 via dataLayer (if gtag/gtm loaded)
  try {
    window.dataLayer = window.dataLayer ?? [];
    window.dataLayer.push({ event, ...props });
  } catch {
    /* noop */
  }
  // Project-native bus
  try {
    window.voltguide?.track(event, props);
  } catch {
    /* noop */
  }
  if (process.env.NODE_ENV !== "production") {
    // eslint-disable-next-line no-console
    console.debug("[track]", event, props);
  }
}
