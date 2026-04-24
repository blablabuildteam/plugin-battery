"use client";

import { useState } from "react";
import type { BatteryModel, Brand } from "@/lib/types";

type Props = {
  model: Pick<BatteryModel, "name" | "fullName" | "images" | "specs">;
  brand?: Pick<Brand, "name" | "accentColor">;
  aspect?: "4/3" | "3/2" | "16/10" | "1/1";
  rounded?: boolean;
  priority?: boolean;
  className?: string;
};

export function ModelImage({
  model,
  brand,
  aspect = "4/3",
  rounded = true,
  priority,
  className = "",
}: Props) {
  const [failed, setFailed] = useState(false);
  const img = model.images?.[0];
  const accent = brand?.accentColor ?? "#111111";
  const shouldRenderImg = Boolean(img && !failed);

  const aspectClass =
    aspect === "4/3"
      ? "aspect-[4/3]"
      : aspect === "3/2"
        ? "aspect-[3/2]"
        : aspect === "16/10"
          ? "aspect-[16/10]"
          : "aspect-square";

  const base = `relative w-full ${aspectClass} overflow-hidden ${
    rounded ? "rounded-[var(--radius-lg)]" : ""
  } border border-[color:var(--line-strong)] bg-paper-2 ${className}`;

  if (shouldRenderImg) {
    return (
      <div className={base}>
        <img
          src={img!.src}
          alt={img!.alt}
          className="absolute inset-0 h-full w-full object-cover"
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          onError={() => setFailed(true)}
        />
      </div>
    );
  }

  return (
    <div
      className={base}
      aria-label={`${model.fullName} — afbeelding volgt`}
      role="img"
    >
      <Placeholder
        name={model.name}
        brandName={brand?.name}
        accent={accent}
        capacityKwh={model.specs?.capacityKwh}
      />
    </div>
  );
}

function Placeholder({
  name,
  brandName,
  accent,
  capacityKwh,
}: {
  name: string;
  brandName?: string;
  accent: string;
  capacityKwh?: number;
}) {
  const grad = `linear-gradient(135deg, ${hexWithAlpha(accent, 0.22)} 0%, var(--paper) 55%, ${hexWithAlpha(accent, 0.1)} 100%)`;

  return (
    <div className="absolute inset-0" style={{ background: grad }}>
      {/* fine grid */}
      <svg
        className="absolute inset-0 h-full w-full opacity-40"
        aria-hidden
        preserveAspectRatio="none"
      >
        <defs>
          <pattern
            id="ph-grid"
            width="28"
            height="28"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 28 0 L 0 0 0 28"
              fill="none"
              stroke={hexWithAlpha(accent, 0.22)}
              strokeWidth="0.5"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#ph-grid)" />
      </svg>

      {/* abstract battery mark */}
      <svg
        viewBox="0 0 200 160"
        className="absolute bottom-4 right-5 h-14 w-auto md:h-20 opacity-90"
        aria-hidden
      >
        <rect
          x="20"
          y="30"
          width="140"
          height="100"
          rx="10"
          fill="var(--paper)"
          stroke={accent}
          strokeWidth="3"
        />
        <rect x="160" y="60" width="10" height="40" rx="2" fill={accent} />
        <rect
          x="36"
          y="56"
          width="108"
          height="48"
          rx="4"
          fill={hexWithAlpha(accent, 0.9)}
        />
        <rect
          x="36"
          y="56"
          width="72"
          height="48"
          rx="4"
          fill={hexWithAlpha(accent, 0.55)}
        />
      </svg>

      <div className="absolute inset-0 p-5 md:p-6 flex flex-col">
        <div
          className="eyebrow"
          style={{ color: hexWithAlpha(accent, 0.9) }}
        >
          {brandName ?? "Model"}
        </div>
        <div className="mt-auto">
          <div
            className="display-tight text-[clamp(20px,3.2vw,34px)] leading-[1.02] text-ink text-balance"
          >
            {name}
          </div>
          {typeof capacityKwh === "number" && (
            <div className="num mt-2 text-xs tracking-widest uppercase text-ink-3">
              {capacityKwh} kWh · afbeelding volgt
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function hexWithAlpha(color: string, alpha: number) {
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
