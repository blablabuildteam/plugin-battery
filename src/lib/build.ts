/**
 * Build-time computed labels — auto-update on every deploy.
 *
 * Edition 1 = March 2025 (Voltguide launch).
 * Values are evaluated once when the module loads:
 *   - Server components / SSG: at build time → baked into static HTML
 *   - Client components: when the JS bundle is parsed in the browser
 */

const _now = new Date();

function _getSeason(d: Date): string {
  const m = d.getMonth() + 1;
  if (m >= 3 && m <= 5) return "Lente";
  if (m >= 6 && m <= 8) return "Zomer";
  if (m >= 9 && m <= 11) return "Herfst";
  return "Winter";
}

function _getEdition(d: Date): number {
  // Editie 1 was March 2025
  const base = new Date("2025-03-01");
  const months =
    (d.getFullYear() - base.getFullYear()) * 12 +
    (d.getMonth() - base.getMonth());
  return Math.max(1, months + 1);
}

/** e.g. 16 */
export const EDITION = _getEdition(_now);

/** e.g. "Zomer" */
export const SEASON = _getSeason(_now);

/** e.g. 2026 */
export const BUILD_YEAR = _now.getFullYear();

/** e.g. "juni 2026" */
export const MONTH_YEAR = _now.toLocaleDateString("nl-NL", {
  month: "long",
  year: "numeric",
});

/** e.g. "9 juni 2026" */
export const DATE_FORMATTED = _now.toLocaleDateString("nl-NL", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

/** e.g. "Editie 16 · Zomer 2026" */
export const EDITION_LABEL = `Editie ${EDITION} · ${SEASON} ${BUILD_YEAR}`;
