"use client";

import { useState } from "react";
import { Pill } from "@/components/ui/primitives";
import { track } from "@/lib/tracking";

/**
 * Leadgen: "Wekelijkse gids" — captures email + optional profile data
 * for segmented nurture. Tracking hooks wired to window.voltguide.track.
 */
export function LeadForm({
  variant = "inline",
  heading = "Krijg de wekelijkse keuzegids",
  sub = "Elke vrijdag: prijsbewegingen, nieuwe tests en één eerlijk advies. Geen spam, wel lezenswaardig.",
  source,
}: {
  variant?: "inline" | "card";
  heading?: string;
  sub?: string;
  source: string;
}) {
  const [email, setEmail] = useState("");
  const [profile, setProfile] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    if (!email.includes("@")) {
      setErr("Vul een geldig e-mailadres in.");
      return;
    }
    try {
      // Stub: replace with real API / ESP integration (Mailchimp, Klaviyo, Loops, ConvertKit).
      track("lead_submit", { email, profile, source });
      await new Promise((r) => setTimeout(r, 350));
      setSubmitted(true);
    } catch {
      setErr("Er ging iets mis. Probeer opnieuw.");
    }
  }

  const profiles = [
    "Huurder",
    "Koophuis",
    "Appartement",
    "Balkon",
    "Warmtepomp",
    "Dyn. tarief",
  ];

  if (submitted) {
    return (
      <div
        className={
          variant === "card"
            ? "rounded-[var(--radius-lg)] border border-[color:var(--line-strong)] bg-trust text-trust-ink p-8"
            : "border border-[color:var(--line-strong)] bg-trust text-trust-ink p-6 rounded-[var(--radius)]"
        }
      >
        <Pill tone="accent">Bevestigd</Pill>
        <h3 className="display-tight text-2xl mt-3">Check je inbox.</h3>
        <p className="mt-2 text-trust-ink/80 text-sm max-w-md">
          We sturen je de eerstvolgende vrijdag de Voltguide gids. Wil je eerder
          advies? Stuur een e-mail naar{" "}
          <a href="mailto:redactie@voltguide.nl" className="lnk">
            redactie@voltguide.nl
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      className={
        variant === "card"
          ? "rounded-[var(--radius-lg)] border border-[color:var(--line-strong)] bg-paper p-8"
          : ""
      }
    >
      <div className="flex items-center gap-3 mb-2">
        <Pill tone="trust">Nieuwsbrief</Pill>
        <span className="text-[11px] text-ink-3">Gratis · Uitschrijven in 1 klik</span>
      </div>
      <h3 className="display-tight text-2xl md:text-3xl">{heading}</h3>
      <p className="text-ink-2 mt-2 max-w-md">{sub}</p>

      <div className="mt-5 flex flex-wrap gap-2">
        {profiles.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setProfile(profile === p ? null : p)}
            className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${
              profile === p
                ? "bg-ink text-paper border-ink"
                : "border-[color:var(--line-strong)] text-ink-2 hover:bg-paper-2"
            }`}
          >
            {p}
          </button>
        ))}
      </div>

      <div className="mt-5 flex flex-col sm:flex-row gap-3">
        <input
          type="email"
          required
          placeholder="jouw@email.nl"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="flex-1 h-12 rounded-full border border-[color:var(--line-strong)] bg-paper px-5 outline-none focus:border-ink"
          aria-label="E-mailadres"
        />
        <button
          type="submit"
          className="h-12 rounded-full bg-ink text-paper px-6 text-sm font-medium hover:bg-ink-2"
        >
          Stuur mij de gids →
        </button>
      </div>
      {err && <div className="mt-3 text-sm text-[color:var(--spark)]">{err}</div>}
      <input type="hidden" name="source" value={source} />
    </form>
  );
}
