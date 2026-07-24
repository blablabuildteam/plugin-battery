# Weekly runbook — prospect + auto-send

## Exact prompt (plak in Cursor Automation Instructions)

```
You are running the Voltguide weekly link prospecting + SEND job.

Follow: .cursor/skills/voltguide-link-prospecting/SKILL.md
Repo: blablabuildteam/plugin-battery, branch main.
Ops: ops/link-building/

FILTERS: mid-tier NL only. NEVER cold-email mega platforms (bright, nu, nos, rtl, ad, volkskrant, nrc, telegraaf, independer, gaslicht, consumentenbond, eigenhuis). Reject PBNs/link farms.

TASKS:
1. Read prospects.csv, competitor-targets.md, metrics.csv, outbox/pending.json.
2. Find 8–12 NEW mid-tier prospects (score ≥ 65). Find public contact emails where possible.
3. Write personalized Dutch plain-text pitches.
4. Write ops/link-building/outbox/pending.json with messages (status ready if email found, else queued with empty to).
5. Also write a human-readable ops/link-building/queues/YYYY-MM-DD-outreach.md.
6. SEND: For messages with a valid "to" email, POST to https://www.voltguide.nl/api/outreach/send with header Authorization: Bearer ${OUTREACH_SECRET} and JSON body { "messages": [...those messages...], "onlyReady": true }. Cap at 5 sends. If www fails, retry https://plugin-battery.vercel.app/api/outreach/send.
7. Update prospects.csv (contacted for sent), metrics.csv, RUN_LOG.md.
8. Commit on branch links/YYYY-MM-DD and open PR to main. Message: "chore(links): weekly prospect+send YYYY-MM-DD"
9. Final summary: what was sent, what lacked email, current win_rate. NEVER invent email addresses.
```

## Vercel + Resend

Zie `SEND_SETUP.md` — zonder `RESEND_API_KEY` + verified domain + `OUTREACH_SECRET` faalt send.

## Jouw rol na setup

Bijna niets: check maandag de PR / `RUN_LOG`.  
Optioneel dashboard: `/redactie/outreach`.
