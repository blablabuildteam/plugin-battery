---
name: voltguide-link-prospecting
description: >-
  Weekly white-hat backlink prospecting + optional auto-send for Voltguide.nl.
  Mid-tier NL niches only. Writes outbox and can POST /api/outreach/send.
  Never targets mega-platforms. Tracks win rate in metrics.csv.
---

# Voltguide Link Prospecting + Send

## Hard rules

1. Mid-tier only — mega blocklist (bright, nu, independer, eigenhuis, etc.) → `skip`.
2. Never PBN / paid link farms.
3. **May send email** only via `POST /api/outreach/send` with `OUTREACH_SECRET`, and only when `OUTREACH_AUTO_SEND` policy is on (assume on unless user said otherwise).
4. Daily cap: max **5** messages per run (respect API `dailyLimit`).
5. Do not send without a real `to` email containing `@`.
6. Do not send `blocked` messages.

## Send pipeline

1. Build `ops/link-building/outbox/pending.json`:

```json
{
  "updatedAt": "ISO",
  "messages": [
    {
      "id": "YYYY-MM-DD-domain",
      "domain": "example.nl",
      "to": "redactie@example.nl",
      "subject": "...",
      "bodyText": "plain text mail...",
      "assetUrl": "https://www.voltguide.nl/...",
      "score": 72,
      "status": "ready",
      "createdAt": "ISO"
    }
  ]
}
```

2. Prefer finding emails from contact pages / imprint / clearly public mailto.
3. If no email found → leave `to: ""`, status `queued`, do **not** call send for that row.
4. Call production API:

```
POST https://www.voltguide.nl/api/outreach/send
Authorization: Bearer $OUTREACH_SECRET
Content-Type: application/json

{ "messages": [ ...only rows with to + status ready|queued... ], "onlyReady": true }
```

5. Update `prospects.csv` (`contacted` for sent), `metrics.csv`, `RUN_LOG.md`, commit `pending.json` + sent results notes.
6. If `www` is down, try `https://plugin-battery.vercel.app/api/outreach/send` as fallback.

## Prospecting (unchanged)

See previous mid-tier rules, score ≥ 65, 8–12 new prospects, Dutch drafts.

## Success tracking

`won / contacted` in `metrics.csv`. When a reply reports a live link, set `won` + URL in notes (human or later run).
