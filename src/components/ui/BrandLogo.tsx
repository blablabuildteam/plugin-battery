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
  const dims: Record<
    string,
    { imgBox: string; markBox: string; text: string; imgPad: string }
  > = {
    sm: {
      imgBox: "h-8 w-14",
      markBox: "h-8 w-8",
      text: "text-[11px]",
      imgPad: "px-2 py-1",
    },
    md: {
      imgBox: "h-10 w-16",
      markBox: "h-9 w-9",
      text: "text-sm",
      imgPad: "px-2.5 py-1.5",
    },
    lg: {
      imgBox: "h-14 w-24",
      markBox: "h-14 w-14",
      text: "text-xl",
      imgPad: "px-3.5 py-2.5",
    },
    xl: {
      imgBox: "h-20 w-32",
      markBox: "h-24 w-24",
      text: "text-3xl",
      imgPad: "px-4 py-3",
    },
  };
  const { imgBox, markBox, text, imgPad } = dims[size];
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
      <span
        className={`inline-flex ${imgBox} items-center justify-center rounded-[10px] border border-[color:var(--line-strong)] bg-white ${imgPad} shadow-[0_1px_0_rgba(0,0,0,0.04)] ${className}`}
      >
        <img
          src={brand.logo!}
          alt={`${brand.name} logo`}
          className="h-full w-full object-contain"
          onError={() => setFailed(true)}
          loading="lazy"
          decoding="async"
        />
      </span>
    );
  }

  return (
    <span
      role="img"
      aria-label={`${brand.name} logo`}
      className={`inline-flex ${markBox} items-center justify-center rounded-full border border-[color:var(--line-strong)] bg-paper font-medium tracking-tight text-ink ${text} ${className}`}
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
