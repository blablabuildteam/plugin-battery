import Link from "next/link";
import type { LinkItem } from "@/lib/links";
import { SectionHeader } from "@/components/ui/primitives";

/**
 * The internal-linking engine renders this on every template.
 * Each group gets a small editorial intro + 1-N links.
 * Accepts groups to let each page tailor its neighbours.
 */
export type RelatedGroup = {
  title: string;
  eyebrow?: string;
  intro?: string;
  items: LinkItem[];
};

export function RelatedLinks({
  heading = "Ga dieper",
  eyebrow = "Interne routes",
  intro = "We linken niet lukraak. Elke link hieronder brengt je één beslissing verder.",
  groups,
}: {
  heading?: string;
  eyebrow?: string;
  intro?: string;
  groups: RelatedGroup[];
}) {
  const visible = groups.filter((g) => g.items.length > 0);
  if (!visible.length) return null;
  return (
    <section className="section-tight bg-paper-2/60 border-y border-[color:var(--line)]">
      <div className="shell">
        <SectionHeader eyebrow={eyebrow} title={heading} intro={intro} />
        <div className="mt-10 md:mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {visible.map((g) => (
            <div
              key={g.title}
              className="rounded-[var(--radius-lg)] border border-[color:var(--line-strong)] bg-paper p-6 flex flex-col"
            >
              {g.eyebrow && (
                <div className="eyebrow mb-3">{g.eyebrow}</div>
              )}
              <h3 className="display-tight text-xl mb-3">{g.title}</h3>
              {g.intro && (
                <p className="text-sm text-ink-3 mb-4">{g.intro}</p>
              )}
              <ul className="mt-auto flex flex-col gap-3 pt-4 border-t border-[color:var(--line)]">
                {g.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="group flex flex-col gap-1"
                    >
                      <span className="flex items-baseline justify-between gap-3">
                        <span className="text-ink font-medium group-hover:underline underline-offset-4 decoration-2 decoration-accent">
                          {item.label}
                        </span>
                        <span
                          className="num text-xs text-ink-4 group-hover:text-ink"
                          aria-hidden
                        >
                          →
                        </span>
                      </span>
                      {item.intent && (
                        <span className="text-xs text-ink-3">
                          {item.intent}
                        </span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
