# Weekly runbook — Voltguide link prospecting

## Trigger

Every Monday ~09:00 (configure cron in Cursor Automations).

## Agent instructions (paste into Automation)

```
You are running the Voltguide weekly link-prospecting job.

1. Follow the project skill: .cursor/skills/voltguide-link-prospecting/SKILL.md
2. Work only in this repo (blablabuildteam/plugin-battery), branch main.
3. Read ops/link-building/prospects.csv and competitor-targets.md.
4. Discover 8–15 NEW Dutch (or strongly NL-audience) prospects about plug-in thuisbatterijen, zonnepanelen/saldering, dynamische tarieven, of energie besparen — score ≥ 60.
5. Reject spam/PBN/paid-link farms.
6. Append new rows to prospects.csv; write ops/link-building/queues/YYYY-MM-DD-outreach.md with personalized Dutch email drafts.
7. Append a line to ops/link-building/RUN_LOG.md.
8. Commit changes with message: "chore(links): weekly prospecting queue YYYY-MM-DD"
9. Open a PR OR push to a branch `links/YYYY-MM-DD` — do NOT force-push main if policy forbids; prefer a PR.
10. NEVER send email. Summarize top prospects in the final message.

If www.voltguide.nl is down, still use https://www.voltguide.nl URLs as canonical assets in pitches.
```

## Tools needed in Automation

- Repo access (this GitHub repo, branch `main`)
- Web search / browse for prospecting
- Memory optional

## Human checklist after each run

- [ ] Review `queues/YYYY-MM-DD-outreach.md`
- [ ] Send approved emails
- [ ] Update CSV statuses
- [ ] Note wins (URL of live link) in `notes`
