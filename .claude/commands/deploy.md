---
description: Pre-flight checks, commit, push, and verify the Cloudflare deploy
argument-hint: [optional commit message]
---

Ship the current changes. Work through each stage in order. If a stage BLOCKS, stop,
explain what's wrong, offer a fix, and don't push.

## 1. Pre-flight
- Run `git status` and `git branch --show-current`.
- If there's nothing to commit and nothing unpushed, say so and stop.
- Note the branch: `main` deploys to production (https://mohangowdat.com); any other
  branch gets a Cloudflare preview URL.

## 2. Safety (BLOCKS)
- Scan the staged and unstaged diff for secrets: `sk-`, `sk_live`, `ghp_`, `github_pat_`,
  `AKIA`, `service_role`, `-----BEGIN`, `xox`, and API keys or tokens assigned in code.
  The existing public `VITE_SUPABASE_*` values in .env are allowed; anything new is not.
- Block if any new `.env*` file appears, or if node_modules, dist or .wrangler would be
  committed.
- If package.json changed: confirm the lock file was regenerated with
  `npx -y npm@10.9.2 install` and that `npx -y npm@10.9.2 ci --dry-run` passes
  (Cloudflare uses npm 10.9.2).

## 3. Quality
- Lint only the files that changed: `npx eslint <changed files>`.
  BLOCK on errors in changed files. Report warnings, and ignore errors that were already
  in files I didn't touch.
- Typecheck if a tsconfig exists: `npx tsc --noEmit -p tsconfig.app.json`
  (or the project's equivalent). BLOCK only on errors in changed files.
- Run `npm test` if a test script exists. BLOCK on failures.

## 4. Build (BLOCKS)
- Run `npm run build`. It must exit 0 and produce dist/index.html.
- Report total size, plus any chunk over 500 kB. Warn, don't block.
- Note the main asset filename from dist/index.html (e.g. assets/index-XXXX.js).
  It's used in stage 6 to confirm the new deploy is live.

## 5. Commit and push
- Stage only the files relevant to this change.
- Commit with a Conventional Commit message (feat:, fix:, content:, style:, chore:).
  Use "$ARGUMENTS" if given; otherwise write a clear one-line summary.
- `git push` (set upstream for a new branch). Never force-push, never skip hooks.

## 6. Verify the deploy
- Production (main): every 20s for up to 3 minutes, fetch https://mohangowdat.com
  with `curl -s` and check that its HTML references the same main asset filename as
  stage 4. When it matches, report "Live". If it doesn't match after 3 minutes, tell me
  to check Workers & Pages → mohangowdat → Deployments for a failed build.
- Other branches: report the preview URL, usually
  https://<branch>-mohangowdat.mohangowda-mgt.workers.dev, and remind me that merging to
  main is what makes it live.

## 7. Summary
Output a short report: branch, commit message, a ✅/⚠️/❌ per stage, bundle size,
and the live or preview URL.
