"use client";

import { useEffect, useState } from "react";
import { CTAButton } from "@/components/ui/primitives";
import { formatEur } from "@/lib/slug";

/**
 * Conversion anchor: drops in from the top after the hero leaves the viewport.
 * Shown on Product, Review, and Model-Discount pages.
 */
export function StickyCTA({
  name,
  priceEur,
  msrpEur,
  affiliateUrl,
  note,
}: {
  name: string;
  priceEur: number;
  msrpEur?: number;
  affiliateUrl: string;
  note?: string;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > 720);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const discount =
    msrpEur && msrpEur > priceEur
      ? Math.round(((msrpEur - priceEur) / msrpEur) * 100)
      : 0;

  return (
    <div
      aria-hidden={!visible}
      className={`fixed top-0 inset-x-0 z-50 transition-transform duration-300 ${
        visible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="bg-ink text-paper">
        <div className="shell py-3 flex items-center gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-2 h-2 rounded-full bg-accent shrink-0" />
            <div className="truncate">
              <span className="text-paper/70 text-xs tracking-wider uppercase mr-2">
                Actuele prijs
              </span>
              <span className="font-medium">{name}</span>
            </div>
          </div>
          <div className="ml-auto flex items-center gap-4">
            <div className="hidden sm:flex items-baseline gap-2">
              <span className="num text-lg">{formatEur(priceEur)}</span>
              {msrpEur && msrpEur > priceEur && (
                <>
                  <span className="num text-sm text-paper/50 line-through">
                    {formatEur(msrpEur)}
                  </span>
                  <span className="text-[11px] tracking-[0.15em] uppercase bg-accent text-accent-ink px-1.5 py-0.5 rounded">
                    -{discount}%
                  </span>
                </>
              )}
            </div>
            <CTAButton href={affiliateUrl} variant="accent">
              Bekijk prijs →
            </CTAButton>
          </div>
        </div>
        {note && (
          <div className="shell pb-2 text-[11px] text-paper/60">
            {note}
          </div>
        )}
      </div>
    </div>
  );
}
