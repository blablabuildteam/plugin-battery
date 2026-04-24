"use client";

import { useState } from "react";
import type { Brand } from "@/lib/types";

export function BrandLogo({
  brand,
  size = "md",
  variant = "auto",
  className = "",
}: {
  brand: Pick<Brand, "name" | "logo" | "accentColor">;
  size?: "sm" | "md" | "lg" | "xl";
  // "auto" tries the asset first, falls back to a branded monogram.
  // "mark" always shows the monogram (useful on dense grids).
  variant?: "auto" | "mark";
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  const dims: Record<string, { box: string; text: string }> = {
    sm: { box: "h-6 w-6", text: "text-[11px]" },
    md: { box: "h-9 w-9", text: "text-sm" },
    lg: { box: "h-14 w-14", text: "text-xl" },
    xl: { box: "h-24 w-24", text: "text-3xl" },
  };
  const { box, text } = dims[size];
  const showImg = variant === "auto" && brand.logo && !failed;
  const accent = brand.accentColor ?? "var(--accent)";

  const initials = brand.name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  if (showImg) {
    return (
      <img
        src={brand.logo!}
        alt={`${brand.name} logo`}
        className={`${box} object-contain ${className}`}
        onError={() => setFailed(true)}
        loading="lazy"
        decoding="async"
      />
    );
  }

  return (
    <span
      role="img"
      aria-label={`${brand.name} logo`}
      className={`inline-flex ${box} items-center justify-center rounded-full border border-[color:var(--line-strong)] bg-paper font-medium tracking-tight text-ink ${text} ${className}`}
      style={{
        background: `linear-gradient(135deg, ${hexWithAlpha(accent, 0.18)} 0%, var(--paper) 70%)`,
        boxShadow: `inset 0 0 0 1.5px ${hexWithAlpha(accent, 0.35)}`,
      }}
    >
      <span style={{ color: accent }}>{initials}</span>
    </span>
  );
}

function hexWithAlpha(color: string, alpha: number) {
  // Accepts #RRGGBB, #RGB, or any CSS color-ish string.
  if (!color.startsWith("#")) return color;
  const hex = color.replace("#", "");
  const full = hex.length === 3
    ? hex.split("").map((c) => c + c).join("")
    : hex.slice(0, 6);
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
