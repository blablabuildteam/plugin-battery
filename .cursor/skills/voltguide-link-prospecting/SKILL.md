---
name: voltguide-link-prospecting
description: >-
  Weekly white-hat backlink prospecting for Voltguide.nl. Finds NL energy/solar
  media opportunities, scores relevance, drafts personalized outreach. Never
  auto-sends email or places links. Use for link building, outreach queue,
  backlink prospects, or competitor link gaps for Voltguide.
---

# Voltguide Link Prospecting

White-hat link **operations** agent for [Voltguide](https://www.voltguide.nl). Automate research and drafts; humans approve and send.

## Hard rules

1. **Never send email** or post links automatically.
2. **Never** recommend PBNs, link farms, paid PageRank schemes, mass directory spam, or fake guest-post networks.
3. Prefer topical NL relevance over vanity DA/DR.
4. Output is always a **review queue** (CSV + drafts), never an outbox.
5. Max suggested outreach volume: **20–40 emails/week** total across senders.
6. Mark `rel=sponsored` / paid placements if anything commercial is offered.

## Context

- **Brand:** Voltguide — onafhankelijke keuzegids plug-in thuisbatterijen (NL)
- **Site:** https://www.voltguide.nl
- **Assets to pitch:** `/beste-plug-in-batterij`, productreviews, blog (besparing, saldering, Tibber, ranglijsten), `/llms.txt`
- **Ops folder:** `ops/link-building/` (prospects CSV, templates, runbook)
- **Tone:** Dutch, factual, non-salesy; offer data/expertise, not “plaats onze link”

## Workflow (each run)

### 1. Load state

- Read `ops/link-building/prospects.csv`
- Skip rows with status `contacted`, `replied`, `won`, `lost`, `skip`
- Note last `run_date` in `ops/link-building/RUN_LOG.md`

### 2. Discover prospects (mix sources)

Find **8–15 new** candidates per weekly run from:

| Source type | Examples / queries |
|-------------|-------------------|
| Competitor link gaps | Who links to bright.nl / independer energie / eigenhuis saldering articles |
| Editorial media | bright.nl, welingelichtekringen, duurzaamheid/energie redactions |
| Niche blogs | zonnepanelen, thuisbatterij, dynamische tarieven, balkonpanelen |
| Consumer orgs | Vereniging Eigen Huis, Consumentenbond (resource/mention) |
| Comparison / tools | energievergelijkers, Tibber community, Home Assistant NL |
| Unlinked mentions | “Voltguide” or product reviews citing competitors without us |
| Broken links | Dead links on resource pages about thuisbatterijen |

Reject if: thin AI farm, “write for us $50”, casino/CBD neighbor links, no organic audience, pure affiliate doorway.

### 3. Score (0–100)

Weighted:

- Topical fit NL energy/home (0–35)
- Real editorial / organic presence (0–25)
- Outreachability (contact found) (0–15)
- Link type realism (editorial > listing > ugc) (0–15)
- Risk (spam footprints) (−20 to 0)

Only queue rows with score **≥ 60** unless user asked for broader list.

### 4. Draft outreach

For each queued prospect:

- Use templates in `ops/link-building/outreach-templates.md`
- Personalize first sentence with a **specific** article/page on their site
- Offer value: data cite, expert quote, correction, resource addition — not “link to us please”
- Language: Dutch unless the site is EN
- Include suggested Voltguide URL (one primary asset)

### 5. Write outputs

1. **Append/update** `ops/link-building/prospects.csv`
2. **Write** `ops/link-building/queues/YYYY-MM-DD-outreach.md` with drafts
3. **Append** one line to `ops/link-building/RUN_LOG.md`
4. Summarize for the user: N new prospects, top 5, actions for human

### 6. Human handoff (required)

End every run with:

> Review the queue in `ops/link-building/queues/…`. Approve/edit drafts, then send manually. Do not auto-send.

## CSV columns

`domain,url,contact_name,contact_email,contact_url,type,score,status,angle,asset_url,notes,added_date,last_touch`

Status values: `new` | `queued` | `contacted` | `replied` | `won` | `lost` | `skip`

## Competitor / gap seeds

See `ops/link-building/competitor-targets.md`.

## When invoked manually

If user says “run link prospecting” or “backlink queue”, execute this full workflow once and update files.
