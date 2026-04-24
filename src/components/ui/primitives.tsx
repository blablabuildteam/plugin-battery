import Link from "next/link";
import type { ReactNode, HTMLAttributes } from "react";
import { AffiliateLink } from "./AffiliateLink";

export function Eyebrow({ children }: { children: ReactNode }) {
  return <div className="eyebrow">{children}</div>;
}

export function SectionHeader({
  eyebrow,
  title,
  intro,
  align = "left",
  asH2 = true,
  number,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  asH2?: boolean;
  number?: string;
}) {
  const Heading = asH2 ? "h2" : "h3";
  return (
    <div
      className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}
    >
      {(eyebrow || number) && (
        <div className="flex items-center gap-3 mb-4">
          {number && (
            <span className="num text-sm text-ink-3">{number}</span>
          )}
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        </div>
      )}
      <Heading className="display text-[clamp(32px,4.6vw,56px)] leading-[0.98]">
        {title}
      </Heading>
      {intro && (
        <p className="mt-4 text-lg text-ink-2 max-w-2xl leading-relaxed">
          {intro}
        </p>
      )}
    </div>
  );
}

export function Pill({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: "neutral" | "accent" | "trust" | "warn";
}) {
  const tones: Record<string, string> = {
    neutral: "border border-[color:var(--line-strong)] text-ink-2 bg-paper",
    accent: "bg-accent text-accent-ink border border-accent",
    trust: "bg-trust text-trust-ink border border-trust",
    warn: "bg-[color:var(--spark)] text-paper border border-[color:var(--spark)]",
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] tracking-[0.14em] uppercase ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

export function Card({
  children,
  className = "",
  ...rest
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`rounded-[var(--radius-lg)] border border-[color:var(--line-strong)] bg-paper p-6 ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}

export function Stat({
  label,
  value,
  hint,
}: {
  label: string;
  value: ReactNode;
  hint?: ReactNode;
}) {
  return (
    <div>
      <div className="eyebrow mb-2">{label}</div>
      <div className="num text-3xl leading-none text-ink">{value}</div>
      {hint && <div className="text-xs text-ink-3 mt-2">{hint}</div>}
    </div>
  );
}

export function ScoreRing({ score }: { score: number }) {
  const pct = Math.max(0, Math.min(10, score)) / 10;
  const circumference = 2 * Math.PI * 34;
  const offset = circumference * (1 - pct);
  const color = score >= 8.5 ? "var(--accent)" : score >= 7 ? "#fac515" : "#e86b3c";
  return (
    <div className="relative w-24 h-24">
      <svg viewBox="0 0 80 80" className="w-full h-full -rotate-90">
        <circle
          cx="40"
          cy="40"
          r="34"
          stroke="var(--line-strong)"
          strokeWidth="4"
          fill="none"
        />
        <circle
          cx="40"
          cy="40"
          r="34"
          stroke={color}
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          fill="none"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="display-tight text-3xl leading-none">
          {score.toFixed(1)}
        </span>
      </div>
    </div>
  );
}

export function CTAButton({
  href,
  children,
  variant = "primary",
  rel,
  size = "md",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "accent";
  rel?: string;
  size?: "md" | "lg";
}) {
  const styles: Record<string, string> = {
    primary: "bg-ink text-paper hover:bg-ink-2",
    secondary:
      "bg-paper text-ink border border-[color:var(--line-strong)] hover:bg-paper-2",
    ghost: "bg-transparent text-ink hover:bg-paper-2",
    accent: "bg-accent text-accent-ink hover:brightness-95",
  };
  const sizes: Record<string, string> = {
    md: "h-11 px-5 text-sm",
    lg: "h-14 px-7 text-base",
  };
  const isExternal = href.startsWith("http");
  if (isExternal) {
    return <AffiliateLink href={href} rel={rel} className={`inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors ${styles[variant]} ${sizes[size]}`}>{children}</AffiliateLink>;
  }
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors ${styles[variant]} ${sizes[size]}`}
    >
      {children}
    </Link>
  );
}

export function Prose({ children }: { children: ReactNode }) {
  return (
    <div className="prose-like max-w-3xl text-ink-2 [&>h2]:display [&>h2]:text-4xl [&>h2]:text-ink [&>h2]:mt-12 [&>h2]:mb-4 [&>h3]:text-xl [&>h3]:font-medium [&>h3]:text-ink [&>h3]:mt-8 [&>h3]:mb-2 [&>p]:leading-relaxed [&>p]:mb-4 [&>ul]:list-disc [&>ul]:pl-5 [&>ul>li]:mb-2 [&>ol]:list-decimal [&>ol]:pl-5 [&>ol>li]:mb-2">
      {children}
    </div>
  );
}

export function KV({
  label,
  value,
  mono,
}: {
  label: string;
  value: ReactNode;
  mono?: boolean;
}) {
  return (
    <div className="py-3 flex items-baseline justify-between gap-4 border-b border-[color:var(--line)]">
      <span className="text-sm text-ink-3">{label}</span>
      <span className={`text-right ${mono ? "num" : ""} text-ink`}>
        {value}
      </span>
    </div>
  );
}
