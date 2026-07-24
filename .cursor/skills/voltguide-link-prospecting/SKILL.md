---
name: voltguide-link-prospecting
description: >-
  Weekly white-hat backlink prospecting for Voltguide.nl. Finds mid-tier NL
  energy/solar sites (not mega-media), scores relevance, drafts outreach.
  Never auto-sends. Tracks success ratio via metrics. Use for link building,
  outreach queue, or backlink prospects for Voltguide.
---

# Voltguide Link Prospecting

White-hat link **operations** for Voltguide. Research + drafts automated; humans send. Prefer **reachable mid-tier** sites over prestige media that ignore cold outreach.

## Hard rules

1. **Never send email** or place links automatically.
2. **Never** PBNs, link farms, paid PageRank schemes, directory spam, fake guest-post networks.
3. **Reject mega-platforms** (see blocklist) — low reply odds for a new niche site.
4. Prefer topical NL fit + reachable editor over vanity DA/DR.
5. Output = **review queue** only. Max **15–25 emails/week**.
6. Update `ops/link-building/metrics.csv` formulas via counts in prospects.csv.

## Mega-platform blocklist (status → `skip`, reason in notes)

Do **not** queue cold outreach to:

- bright.nl, nu.nl, nos.nl, rtlnieuws.nl, ad.nl, volkskrant.nl, nrc.nl, telegraaf.nl
- independer.nl, gaslicht.com, consumentenbond.nl, eigenhuis.nl (corporate; long sales cycles / no cold link adds)
- tweakers.net frontpage / editorial (UGC-only later if user asks)
- Large comparison portals & national consumer orgs for cold “place our link” asks

**Allowed later (manual only):** quote responses to journalist requests, partner deals, or warm intros — never cold weekly queue.

## Sweet spot (target these)

| Tier | Examples | Why |
|------|----------|-----|
| A — niche blogs | Duurzame woning-blogs, zonnepaneel-hobbyblogs, HA/DIY NL | Editor often reachable |
| B — regional / trade | Lokale energieloketten, installateur-blogs (non-competitor), solar trade smaller titles | Realistic mentions |
| C — communities | Kleine fora, FB-groepen (zorgvuldig), Reddit **helpful** only | UGC, no spam |
| D — resource pages | “Handige links” op MKB/duurzaamheid MKB-sites | Classic link insert |

Reject: AI content farms, “buy guest post”, casino neighbors, zero organic audience.

## Workflow

### 1. Load state

- `ops/link-building/prospects.csv` — skip `contacted|replied|won|lost|skip`
- Recalc metrics (see Success tracking)

### 2. Discover 8–12 NEW mid-tier prospects

Queries focus on niche, not national news. Seeds: `competitor-targets.md`.

### 3. Score (0–100)

- Topical fit (0–35)
- Reachability / contact found (0–25) — **weight this higher**
- Real small/mid audience (0–20)
- Link realism (0–15)
- Risk (−20–0)
- **Automatic −40** if domain matches mega blocklist → force `skip`

Queue only score **≥ 65** and not mega.

### 4. Draft + write

- Templates: `outreach-templates.md`
- Queue file: `ops/link-building/queues/YYYY-MM-DD-outreach.md`
- Append CSV + `RUN_LOG.md`
- Refresh `metrics.csv` summary row for this week

### 5. Handoff

> Review queue → send manually → update status. Never auto-send.

## Success tracking

Statuses in `prospects.csv`:

| Status | Meaning |
|--------|---------|
| `new` / `queued` | Not sent yet |
| `contacted` | Mail sent |
| `replied` | Any human reply |
| `won` | Live link or agreed mention (put URL in `notes`) |
| `lost` | No / declined / dead |
| `skip` | Blocked / unsuitable |

**KPIs** (agent updates `ops/link-building/metrics.csv` each run):

- **Send rate** = contacted / queued (human)
- **Reply rate** = replied / contacted
- **Win rate** = won / contacted  ← primary success ratio
- **Wins this month** = count won with `last_touch` in month

Target (realistic cold niche): reply 5–15%, win 2–8% of contacted.

When human marks `won`, require live backlink URL in `notes`.
