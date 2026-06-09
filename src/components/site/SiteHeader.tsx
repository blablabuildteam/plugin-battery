"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { NAV_PRIMARY, SITE } from "@/lib/site";
import { MODEL_COUNT } from "@/lib/data/models";
import { EDITION_LABEL } from "@/lib/build";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* Editorial trust strip */}
      <div className="border-b border-[color:var(--line)] bg-paper-2/60">
        <div className="shell py-2 flex items-center justify-between gap-4 text-[10px] md:text-[11px] tracking-[0.14em] uppercase text-ink-3">
          <span className="truncate" suppressHydrationWarning>{EDITION_LABEL}</span>
          <span className="hidden lg:inline">
            Onafhankelijk · Niet-gesponsord · {MODEL_COUNT} modellen getest
          </span>
          <Link href="/nieuwsbrief" className="lnk whitespace-nowrap">
            Wekelijkse gids →
          </Link>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-[color:var(--line)] bg-paper/85 backdrop-blur">
        <div className="shell h-14 md:h-16 flex items-center gap-4 md:gap-8">
          <Link href="/" className="flex items-center gap-2.5 shrink-0" onClick={() => setOpen(false)}>
            <LogoMark />
            <span className="display-tight text-[20px] md:text-[22px] leading-none">
              {SITE.name}
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1 text-sm">
            {NAV_PRIMARY.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-3 py-2 rounded-md hover:bg-paper-2 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <Link
              href="/plug-in-batterij-vergelijken"
              className="hidden sm:inline-flex items-center gap-2 rounded-full border border-[color:var(--line-strong)] px-4 py-2 text-sm hover:bg-paper-2"
            >
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent" />
              Start vergelijking
            </Link>
            <Link
              href="/beste-plug-in-batterij"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-ink text-paper px-4 py-2 text-sm hover:bg-ink-2"
            >
              Top 10 van 2026
              <span aria-hidden>→</span>
            </Link>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-[color:var(--line-strong)] bg-paper hover:bg-paper-2"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Sluit menu" : "Open menu"}
            >
              <span className="relative block w-5 h-3.5" aria-hidden>
                <span
                  className={`absolute inset-x-0 top-0 h-[2px] bg-ink transition-transform ${open ? "translate-y-[7px] rotate-45" : ""}`}
                />
                <span
                  className={`absolute inset-x-0 top-1/2 -translate-y-1/2 h-[2px] bg-ink transition-opacity ${open ? "opacity-0" : ""}`}
                />
                <span
                  className={`absolute inset-x-0 bottom-0 h-[2px] bg-ink transition-transform ${open ? "-translate-y-[7px] -rotate-45" : ""}`}
                />
              </span>
            </button>
          </div>
        </div>

        {/* Mobile menu panel */}
        <div
          id="mobile-menu"
          className={`md:hidden border-t border-[color:var(--line)] bg-paper overflow-hidden transition-[max-height,opacity] duration-300 ${open ? "max-h-[80vh] opacity-100" : "max-h-0 opacity-0"}`}
        >
          <nav className="shell py-4 flex flex-col">
            {NAV_PRIMARY.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-3 border-b border-[color:var(--line)] flex items-center justify-between display-tight text-xl"
              >
                <span>{item.label}</span>
                <span aria-hidden className="text-ink-3 text-base">→</span>
              </Link>
            ))}
            <div className="mt-5 flex flex-col gap-3">
              <Link
                href="/plug-in-batterij-vergelijken"
                onClick={() => setOpen(false)}
                className="h-12 inline-flex items-center justify-center gap-2 rounded-full border border-[color:var(--line-strong)] px-5 text-sm hover:bg-paper-2"
              >
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent" />
                Start vergelijking
              </Link>
              <Link
                href="/beste-plug-in-batterij"
                onClick={() => setOpen(false)}
                className="h-12 inline-flex items-center justify-center gap-2 rounded-full bg-ink text-paper px-5 text-sm"
              >
                Top 10 van 2026 →
              </Link>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}

function LogoMark() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="1"
        y="1"
        width="26"
        height="26"
        rx="8"
        fill="var(--ink)"
        stroke="var(--ink)"
      />
      <path
        d="M16 6l-8 10h5l-1 6 8-10h-5l1-6z"
        fill="var(--accent)"
      />
    </svg>
  );
}
