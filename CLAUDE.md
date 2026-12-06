# CLAUDE.md

Personal site for Mohan Gowda T (Senior Data Engineer). Live domain: https://mohangowdat.com

## Phase and branches

- **Phase 1 (done):** hosting moved from Lovable to Cloudflare Workers static assets.
- **Phase 1.5 (done on `main`):** Supabase replaced by a Cloudflare Worker + D1.
- **Phase 3 (current, on `redesign`):** a full rebuild in Astro. `main` still serves the old React SPA in production. Don't merge `redesign` into `main` or push it until the user asks. The user wants a preview URL to share with friends first; pushing the branch gives a Cloudflare preview URL and leaves production alone.

## The position (read before writing any copy)

There is one stance across every page: **"I build the data and context layer enterprise AI runs on."** Six signals describe that layer: Quality, Lineage, Definitions, Access, Cost, Evidence. The five practice areas are ways into it, not separate businesses. Don't add copy that positions him as an agent builder on one page and a dashboard or report builder on another.

Copy rules:
- Every figure is cited. External figures go through `src/data/sources.ts` (publisher, title, date, URL). Never put a number on the page without a source id or a status label.
- Status labels: Live / In progress / Planned (work), Published / In draft / Planned (theses). Don't present planned work as done.
- The employer client is always "a FTSE-listed group". No client names, testimonials or invented results.
- Advisory is "opening 2028". Offers are fixed-fee, never hourly.
- British English, sentence case, no em dashes in UI copy.
- `mohangowdat-website-context.md` (untracked) holds the strategy brief. Some of its sections are private and must never appear in public copy.

## Stack

- **Astro 7**, static output (`output: 'static'`, `build.format: 'file'`, `trailingSlash: 'never'`). Every page is fully server-rendered HTML; JavaScript only enhances (the `js` class on `<html>` gates animations). There is no client framework.
- Self-hosted fonts via `@fontsource` (Schibsted Grotesk, Newsreader italic, Geist Mono).
- Content collection `notes` (Markdown in `src/content/notes/`, schema in `src/content.config.ts`).
- OG images rendered at build time with Satori + resvg (`src/pages/og/[...slug].png.ts`).
- `@astrojs/sitemap`, `@astrojs/rss`. JSON-LD graph in `src/layouts/Base.astro` + `src/lib/schema.ts`.
- **Cloudflare Worker + D1** for one endpoint: `POST /api/subscribe`.
- Tests: Node's built-in runner (`node --test`) on pure TS modules.
- **npm only**, **Node 24**. Change dependencies with `npx -y npm@10.9.2 install` (Cloudflare builds with npm 10.9.2; npm 11 writes a lockfile its `npm ci` rejects).

## Folder structure

```
astro.config.mjs           site URL, static build, sitemap priorities, prefetch
src/
  data/                    ALL site content as typed data. Edit copy here, not in components
    site.ts                name, position, email, nav, dates (SITE.reviewed: last source review)
    sources.ts             registry of every cited external source (id -> publisher/title/date/url)
    layer.ts               the six signals, hero layers, platforms
    practice.ts            five practice areas, method, offers, audience
    theses.ts              eight theses with falsifiers
    evidence.ts            cited evidence reel and chart data
    work.ts                flagship case and reference builds (with status)
    resume.ts              experience, skills by layer, certifications, education (EMPLOYER is configurable)
    glossary.ts            defined terms
    schedule.ts            essay schedule, home FAQ
  content/notes/*.md       essays (frontmatter: summary, decision, keyTakeaways, sources)
  lib/                     readiness.ts (scoring, tested), schema.ts (JSON-LD), llms.ts, portrait.ts, text.ts
  layouts/                 Base.astro (head, SEO, JSON-LD, nav, footer, ⌘K), Doc.astro (TOC + progress)
  components/              shared pieces; components/home/ holds the home-page sections
  scripts/                 site.ts (reveals, easter eggs, copy/print), toast.ts
  styles/global.css        tokens, base, utilities, print styles
  pages/                   routes (below), plus rss.xml, robots.txt, llms.txt, llms-full.txt, og/*.png
  assets/portrait.jpg      optional photo; when absent a drawn placeholder is shown
public/                    favicons, manifest, humans.txt, _redirects (old URLs -> new), _headers
worker/index.ts            /api/subscribe; worker/migrations/ holds D1 migrations (never edit applied ones)
tests/                     node --test suites
```

Routes: `/`, `/practice`, `/practice/<slug>` (5), `/thesis`, `/work`, `/notes`, `/notes/<slug>`, `/readiness`, `/glossary`, `/resume`, `/about`, `/contact`, `404`. Old SPA paths (`/expertise`, `/works`, `/systems`, `/how-i-think`, `/leadership`, `/exploring`, `/blog/*`) 301 via `public/_redirects`.

New page: add it under `src/pages/`, give it `<Base title description path trail>`, add an OG card in `og/[...slug].png.ts`, and add it to `src/lib/llms.ts` and the ⌘K list in `CommandPalette.astro` if it matters. The sitemap is automatic.

### Gotchas

- Scoped `<style>` in `.astro` files adds a scope attribute to every compound selector. Selectors that depend on `<html>` classes (`.js`, `html:not(.js)`, `html.blueprint`) must wrap that part in `:global(...)`, and so must styles for markup created with `innerHTML`.
- Satori (OG images) uses content-box sizing: keep `boxSizing: 'border-box'` on the root.
- `public/_headers` sets `X-Frame-Options: SAMEORIGIN`, so the built site can't be iframed from another origin.

## Backend (Cloudflare Worker + D1)

`assets.run_worker_first: ["/api/*"]`: only `/api/*` runs `worker/index.ts`; everything else is a static file from `./dist`. `not_found_handling: "404-page"` serves `dist/404.html` with a 404 status.

| Route | What it does |
|---|---|
| `POST /api/subscribe` | JSON `{email, source?, company_url?}` or a form post. Validates, ignores honeypot (`company_url`), upserts into D1 `subscribers`. JSON replies `{ok, already}`; form posts 303 back to the referring page with `?subscribed=1`. |

D1 database `mohangowdat-db` (binding `DB`). Tables: `subscribers` (0003) and the legacy `page_views` (0001/0002, no longer read).

```bash
npx wrangler d1 migrations apply mohangowdat-db --local    # local dev database
npx wrangler d1 migrations apply mohangowdat-db --remote   # production/preview D1. Only when the user asks
```

Preview deployments share the production D1 database, so `/api/subscribe` on a preview needs migration 0003 applied remotely (ask first). No secrets are needed any more; `GITHUB_PAT` is unused.

## Commands

```bash
npm run dev            # Astro dev server, http://localhost:4321 (no /api)
npm run build          # static build -> dist/
npm run preview        # build + wrangler dev: real site + API + local D1 on http://127.0.0.1:8787
npm run check          # astro check + Worker typecheck
npm test               # node --test (readiness scoring)
npx wrangler types --env-file /dev/null   # regenerate worker-configuration.d.ts without reading .dev.vars
```

## Deploying

- Cloudflare Workers Builds is connected to the GitHub repo: pushing to `main` deploys production; other branches get preview URLs (`https://<branch>-mohangowdat.<account>.workers.dev`).
- The build command is `npm run build`, output `dist`. Same Worker name and config as before.
- Commit and push only when the user asks. The `/deploy` project command runs the checks.
- Don't change DNS or Cloudflare dashboard settings unless the user explicitly asks.

## Git / GitHub push setup

- Remote: `https://github.com/mohangowdatdev/mohangowdat.git`. Pushes must go out as the **`mohangowdatdev`** GitHub account.
- The machine's globally active `gh` account is a different one (`mohangowdat-sail`), and it should stay that way.
- This clone has a **repo-local** credential helper, so pushes from here use the `mohangowdatdev` token without switching accounts:

  ```bash
  git config --local credential.https://github.com.helper ''   # clear inherited helpers
  git config --local --add credential.https://github.com.helper \
    '!f() { test "$1" = get && echo username=mohangowdatdev && echo "password=$(gh auth token --user mohangowdatdev)"; }; f'
  ```

  The token is read from `gh`'s keyring on each request, so nothing secret is stored in `.git/config`. In a fresh clone, run the two commands above. `gh` commands such as `gh pr create` still use the active account. Prefix them with `GH_TOKEN=$(gh auth token --user mohangowdatdev)`.
