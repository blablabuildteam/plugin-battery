# Voltguide link building ops

White-hat backlink **operations** for Voltguide. Research + drafts are automated; sending is always human.

## Files

| File | Purpose |
|------|---------|
| `prospects.csv` | Master prospect CRM (append-only statuses) |
| `outreach-templates.md` | Email frameworks (NL) |
| `competitor-targets.md` | Sites/queries for gap analysis |
| `weekly-runbook.md` | What the weekly agent does |
| `RUN_LOG.md` | Run history |
| `queues/` | Dated outreach drafts for human review |

## Rules

- No auto-send, no PBNs, no link farms
- Target: 20–40 personalized emails/week max
- Prefer editorial NL energy coverage over vanity metrics

## Quick start (human)

1. Wait for weekly agent output in `queues/`
2. Edit drafts, send from `redactie@voltguide.nl` (or your outreach domain)
3. Update `prospects.csv` status → `contacted` / `won` / `lost`
4. Log replies in `notes`

## Cursor Automation

Schedule: **Mondays 09:00** (Europe/Amsterdam intent) — create in Cursor Automations (Agents Window) using the prompt in `weekly-runbook.md`.
