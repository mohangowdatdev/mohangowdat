# CLAUDE.md

Personal portfolio for Mohan Gowda T. (Senior Data Engineer). Live domain: https://mohangowdat.com

## The one rule: no redesign until Phase 3

The project runs in phases:

- **Phase 1 (current):** move hosting from Lovable to Cloudflare Workers (static assets). The site must look and behave **exactly** as it did before.
- **Phase 3:** a full rebuild in Astro. That is when visual or structural redesign happens.

Until Phase 3, don't change layout, styling, copy tone, animations or component structure unless the user asks for it. Infra, metadata, performance and bug fixes are fine.

## Stack

- **Vite 5 + React 18 + TypeScript**: a client-side SPA, with no SSR.
- **React Router 6** (`BrowserRouter`). The home page (`Index`) is imported eagerly because it is the main landing page and first paint matters; every other route is lazy-loaded.
- **Tailwind CSS 3 + shadcn/ui** (Radix primitives). Theme tokens are in `src/index.css` and `tailwind.config.ts`. The site is dark-only (`<html class="dark">`).
- **framer-motion** for animation, **recharts** (Thesis page only), **lucide-react** icons.
- **react-helmet-async** for per-page `<title>`/meta/JSON-LD through `SEOHead`.
- **@tanstack/react-query** is wired up in `App.tsx`. The data hooks don't use it yet.
- **Supabase**: see below.
- **Vitest + Testing Library** (jsdom). Only a placeholder test exists so far.
- **npm only.** `package-lock.json` is the single lockfile. Don't add bun/yarn/pnpm lockfiles.
- **Node 24** (`.nvmrc`, `engines`), matching Cloudflare's build (Node 24, npm 10.9.2). Change dependencies or regenerate the lockfile with `npx -y npm@10.9.2 install`, not a newer npm: npm 11 omits optional peer entries (e.g. wrangler's nested vitest/vite) that npm 10's `npm ci` requires, and the Cloudflare build fails.

## Folder structure

```
index.html                 Static <head>: title, description, OG/Twitter, JSON-LD Person
public/                    Copied as-is to dist/ (robots.txt, sitemap.xml, favicon, images)
src/
  main.tsx                 Entry point; mounts <App/>, reloads once on vite:preloadError (stale chunks after a deploy)
  App.tsx                  Providers + routes (Index eager, the rest React.lazy, one <Suspense> fallback)
  index.css                Tailwind layers + CSS variables (theme)
  pages/                   One file per route (see routes below)
  components/              Site-specific components (Layout, Navbar, Footer, SEOHead, Section, ...)
    about/                 Pieces used only by the About page (mini games, story sections)
    ui/                    shadcn/ui generated primitives (don't hand-restyle)
  hooks/                   Data hooks: usePageViews, useGitHubStats, useHackerNews, use-mobile, use-toast
  integrations/supabase/   Generated Supabase client + types (DO NOT EDIT)
  lib/utils.ts             cn() helper
  test/                    Vitest setup + tests
supabase/                  Supabase project config, edge functions, migrations (DO NOT EDIT)
wrangler.jsonc             Cloudflare Workers static-assets config
```

## Pages and components

- `App.tsx` wraps every route in `Layout`, which renders `CustomCursor`, `Navbar`, an animated `<main>` keyed by path (framer-motion `AnimatePresence`), and `Footer`. It also scrolls to the top on each route change.
- Routes:

  | Path | Page |
  |---|---|
  | `/` | `Index` |
  | `/thesis`, `/how-i-think`, `/leadership` | `Thesis` |
  | `/works`, `/systems` | `Works` |
  | `/expertise`, `/exploring`, `/about`, `/resume`, `/contact` | matching page |
  | `/blog`, `/blog/:slug` | `Blog` (posts are inline data in the file) |
  | `*` | `NotFound` |

- `HowIThink.tsx`, `Leadership.tsx` and `Systems.tsx` exist in `src/pages/` but aren't routed: their paths point at `Thesis`/`Works`. Treat them as legacy.
- Page content (projects, skills, blog posts, timelines) is hard-coded arrays at the top of each page file. There is no CMS.
- Each page renders `<SEOHead title description path />`. Its `SITE_URL` is `https://mohangowdat.com`. Keep `index.html`, `public/sitemap.xml` and `public/robots.txt` consistent with it.
- Shared building blocks: `Section` / `SectionHeader` / `GlassSection`, `CyberBackground` / `PageHero`, `ButtonLink` (from `CustomButton`), `SignalCard` / `FeaturedCard`, and `ProjectModal`.
- The home page is the heaviest: `HeroTerminal` (an interactive fake terminal), `HeroBackground`, `FloatingHex`, a Hacker News feed, GitHub stats and a page-view counter.
- New routes: add a lazy import and a `<Route>` in `App.tsx` above the `*` catch-all, and add the URL to `public/sitemap.xml`.

## Supabase dependency

The site is static, but two home-page widgets call Supabase from the browser:

- **Page views:** `usePageViews(page)` calls the `page-views` edge function, which runs the `increment_page_views` RPC on the `page_views` table and returns the count. If the function fails, the hook reads `page_views` directly.
- **GitHub stats:** `useGitHubStats` calls the `github-stats` edge function, which queries the GitHub GraphQL API for `mohangowdatdev` (contributions and pinned repos). Results are cached in `localStorage` for 1 hour.
- **Hacker News feed:** `useHackerNews` calls the public HN Firebase API directly, with no Supabase involved.

The client in `src/integrations/supabase/client.ts` reads `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`. **The `.env` file is committed on purpose.** Vite inlines those values at build time, so the Cloudflare build needs them, and the publishable key is public by design. Don't delete `.env`, move it into `.gitignore`, or edit `src/integrations/supabase/` or `supabase/`.

## Commands

```bash
npm install            # install deps (npm only)
npm run dev            # Vite dev server on http://localhost:8080
npm run build          # production build -> dist/
npm run preview        # serve dist/ with Vite
npm run lint           # ESLint (has 6 known errors in MiniGames, Thesis, shadcn ui, tailwind config)
npm test               # Vitest
npx wrangler dev       # serve dist/ through the Workers runtime locally (run npm run build first)
npx wrangler deploy    # deploy to Cloudflare. Only when the user explicitly asks
```

## Deploying (Cloudflare Workers static assets)

`wrangler.jsonc` deploys `./dist` as a Worker named `mohangowdat` with no server code. `assets.not_found_handling: "single-page-application"` serves `index.html` for unknown paths, so deep links like `/about` work and React Router handles them.

Don't deploy, merge to `main`, or change DNS unless the user explicitly asks.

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
