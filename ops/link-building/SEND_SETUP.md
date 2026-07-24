# Outreach send-systeem

De agent kan mails **zelf versturen** via Resend + API. Jij hoeft niet handmatig te kopiëren.

## Flow

```
Maandag agent
  → mid-tier prospects
  → zoekt contact-e-mail
  → schrijft outbox/pending.json
  → POST /api/outreach/send (max 5/dag)
  → updates prospects.csv (contacted) + metrics
```

Fallback UI: https://www.voltguide.nl/redactie/outreach (noindex)

## Vercel env vars (verplicht)

In **blablabuild / plugin-battery → Settings → Environment Variables**:

| Key | Voorbeeld | Uitleg |
|-----|-----------|--------|
| `RESEND_API_KEY` | `re_…` | Van [resend.com](https://resend.com) |
| `OUTREACH_SECRET` | lange random string | Bearer token voor API + dashboard |
| `OUTREACH_FROM` | `Voltguide Redactie <redactie@voltguide.nl>` | Moet verified domain in Resend zijn |
| `OUTREACH_REPLY_TO` | `redactie@voltguide.nl` | |
| `OUTREACH_AUTO_SEND` | `true` | Agent mag versturen |
| `OUTREACH_DAILY_LIMIT` | `5` | Hard cap per API-call |

### Resend domain

1. Account op resend.com  
2. Domain `voltguide.nl` verifiëren (DNS TXT/DKIM)  
3. `OUTREACH_FROM` moet dat domain gebruiken  

Zonder verified domain komen mails niet aan of in spam.

## Cursor Automation — secrets

Zet dezelfde `OUTREACH_SECRET` in de Cloud Agent / Automation secrets zodat de agent mag POSTen naar productie.

## Limits (ingebouwd)

- Max 5–10 mails per run (`OUTREACH_DAILY_LIMIT`)
- Geen mega-platforms
- Geen send zonder `@` in `to`
- Geen send naar `blocked`

## Accorderen?

Met `OUTREACH_AUTO_SEND=true` accordeert het systeem automatisch binnen de filters.  
Wil je toch remmen: zet auto op `false` en gebruik `/redactie/outreach` → Laad → Block/Ready → Verstuur.
