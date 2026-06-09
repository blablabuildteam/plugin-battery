import type { SectionNode } from "@/lib/data/articles";

const CALLOUT_STYLES = {
  tip: {
    border: "border-[color:var(--volt)]",
    bg: "bg-[color:var(--volt)]/8",
    icon: "💡",
  },
  warning: {
    border: "border-amber-400",
    bg: "bg-amber-400/10",
    icon: "⚠️",
  },
  info: {
    border: "border-sky-400",
    bg: "bg-sky-400/10",
    icon: "ℹ️",
  },
};

export function ArticleBody({ sections }: { sections: SectionNode[] }) {
  return (
    <div className="prose-article">
      {sections.map((node, i) => {
        switch (node.type) {
          case "h2":
            return (
              <h2 key={i} className="mt-10 mb-4 text-2xl font-semibold text-ink-1 leading-snug">
                {node.text}
              </h2>
            );

          case "h3":
            return (
              <h3 key={i} className="mt-7 mb-3 text-lg font-semibold text-ink-1">
                {node.text}
              </h3>
            );

          case "p":
            return (
              <p key={i} className="mb-5 text-base text-ink-2 leading-relaxed">
                {node.text}
              </p>
            );

          case "ul":
            return (
              <ul key={i} className="mb-5 space-y-2 pl-5 list-none">
                {node.items.map((item, j) => (
                  <li key={j} className="relative text-ink-2 leading-relaxed pl-4 before:content-['–'] before:absolute before:left-0 before:text-ink-3">
                    {item}
                  </li>
                ))}
              </ul>
            );

          case "ol":
            return (
              <ol key={i} className="mb-5 space-y-2 pl-5 list-none counter-reset-[item]">
                {node.items.map((item, j) => (
                  <li key={j} className="relative text-ink-2 leading-relaxed pl-7">
                    <span className="absolute left-0 w-5 h-5 rounded-full bg-[color:var(--volt)]/20 text-[color:var(--volt)] text-xs font-bold flex items-center justify-center">
                      {j + 1}
                    </span>
                    {item}
                  </li>
                ))}
              </ol>
            );

          case "callout": {
            const s = CALLOUT_STYLES[node.variant];
            return (
              <div
                key={i}
                className={`my-7 rounded-xl border-l-4 p-5 ${s.border} ${s.bg}`}
              >
                <div className="flex items-start gap-3">
                  <span className="text-xl leading-none mt-0.5">{s.icon}</span>
                  <div>
                    <p className="font-semibold text-ink-1 mb-1">{node.title}</p>
                    <p className="text-sm text-ink-2 leading-relaxed">{node.text}</p>
                  </div>
                </div>
              </div>
            );
          }

          case "table":
            return (
              <div key={i} className="my-7 overflow-x-auto rounded-xl border border-[color:var(--line-subtle)]">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[color:var(--line-strong)] bg-[color:var(--surface-raised)]">
                      {node.headers.map((h, j) => (
                        <th
                          key={j}
                          className="px-4 py-3 text-left font-semibold text-ink-1 whitespace-nowrap"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {node.rows.map((row, j) => (
                      <tr
                        key={j}
                        className="border-b border-[color:var(--line-subtle)] last:border-0 hover:bg-[color:var(--surface-raised)] transition-colors"
                      >
                        {row.map((cell, k) => (
                          <td key={k} className="px-4 py-3 text-ink-2 align-top">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );

          default:
            return null;
        }
      })}
    </div>
  );
}
