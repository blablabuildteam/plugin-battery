<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Protected Vercel previews
- Preview deployments (`*.vercel.app`) are behind Vercel Authentication. Production custom domains are out of scope.
- In cloud sessions the SessionStart hook (`scripts/cloud-session-env.sh`) pulls Vercel env into `.env.local`; it includes `CLAUDE_PREVIEW_BYPASS_SECRET` (Development target).
- To open a preview, send the header `x-vercel-protection-bypass: $CLAUDE_PREVIEW_BYPASS_SECRET` (optionally `x-vercel-set-bypass-cookie: true`). Playwright: set it in `extraHTTPHeaders` on the browser context. curl: `curl -H "x-vercel-protection-bypass: $CLAUDE_PREVIEW_BYPASS_SECRET" <url>`.
- Find the branch preview URL with the Vercel API: `GET https://api.vercel.com/v6/deployments?projectId=prj_r1EXYesb2GbqBeeAWQUE1TDUNQkM&teamId=team_3W05DEPqsu5hqUaQ1U8Etdmr&meta-githubCommitRef=<branch>` with `Authorization: Bearer $VERCEL_TOKEN`. The branch alias is usually `plugin-battery-git-<branch>-blablabuild.vercel.app` (slashes become hyphens; long hosts are shortened with a hash, so prefer the API).
- If the preview host is blocked by the network allowlist, ask the human; `*.vercel.app` must be allowed on the cloud environment.
- Never print, log, commit, or paste the secret value. Check it exists with `grep -q '^CLAUDE_PREVIEW_BYPASS_SECRET=' .env.local` and never echo it.
