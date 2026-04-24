import type { ReactNode } from "react";
import Link from "next/link";
import { Eyebrow } from "@/components/ui/primitives";

export function StaticInfoPage({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <article className="section-tight">
      <div className="shell">
        <div className="max-w-3xl">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="hero-h2 mt-3">{title}</h1>
          <p className="mt-4 text-ink-2 leading-relaxed">{intro}</p>
        </div>
        <div className="mt-8 border-t border-[color:var(--line-strong)] pt-8 grid gap-6 max-w-3xl text-ink-2 leading-relaxed">
          {children}
          <p className="pt-2">
            <Link href="/" className="lnk text-ink">
              Terug naar homepage →
            </Link>
          </p>
        </div>
      </div>
    </article>
  );
}
