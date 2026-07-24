# Weekly runbook — Voltguide link prospecting

## Trigger

Mondays ~09:00 Europe/Amsterdam (set cron in Automations).

## Exact prompt to paste into Cursor Automation

Copy everything inside the fence below into the Automation **Instructions** field:

```
You are running the Voltguide weekly link-prospecting job (white-hat only).

Follow: .cursor/skills/voltguide-link-prospecting/SKILL.md
Repo: blablabuildteam/plugin-battery, branch main.
Ops: ops/link-building/

STRICT FILTERS:
- Do NOT prospect or queue mega-platforms: bright.nl, nu.nl, nos.nl, rtlnieuws.nl, ad.nl, volkskrant.nl, nrc.nl, telegraaf.nl, independer.nl, gaslicht.com, consumentenbond.nl, eigenhuis.nl, national news, huge comparison portals.
- Target mid-tier NL niche blogs, small trade sites, resource pages, DIY/HA community sites, local energy/sustainability blogs where an editor might actually reply.
- Reject PBNs, paid guest-post farms, thin AI sites.

TASKS:
1. Read prospects.csv, competitor-targets.md, metrics.csv.
2. Mark any existing mega-platform rows as status=skip if still queued.
3. Find 8–12 NEW mid-tier prospects (score ≥ 65). Append to prospects.csv.
4. Write ops/link-building/queues/YYYY-MM-DD-outreach.md with personalized Dutch drafts (max 10 drafts).
5. Recalculate and update metrics.csv (contacted, replied, won, reply_rate, win_rate).
6. Append RUN_LOG.md.
7. Commit on branch links/YYYY-MM-DD and open a PR to main (preferred). Message: "chore(links): weekly prospecting queue YYYY-MM-DD"
8. NEVER send email. End with: top 5 prospects + current win_rate + what the human should send this week.
```

## Tools in Automation UI

- GitHub repo: `blablabuildteam/plugin-battery` · branch `main`
- Web / search enabled
- Memory: on (optional)

## After each run (you)

1. Review `queues/…-outreach.md`
2. Send approved mails
3. In `prospects.csv`: `contacted` → later `replied` / `won` / `lost`
4. Bij `won`: plak de live URL in `notes`
