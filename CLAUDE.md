# CLAUDE.md

Personal site for Mohan Gowda T (Senior Data Engineer). Live domain: https://mohangowdat.com

## Phase and branches

- **Phase 1 (done):** hosting moved to Cloudflare Workers static assets.
- **Phase 1.5 (done on `main`):** Supabase replaced by a Cloudflare Worker + D1.
- **Phase 3 (current, on `redesign`):** a full rebuild in Astro. `main` still serves the old React SPA in production. Don't merge `redesign` into `main` or push it until the user asks. The user wants a preview URL to share with friends first; pushing the branch gives a Cloudflare preview URL and leaves production alone.

## Start here: the context file

`mohangowdat-website-context.md` in the repo root is the strategy brief for this site and for Mohan's practice. It covers positioning, the eight theses, market research to 2032 with sources, offers, the essay backlog and the website brief. **Read it in full at the start of any session that touches copy, content, structure or strategy**, before you change anything. If it is missing, ask the user for it rather than guessing.

On 2026-12-06 the user chose to commit it to this public repository, private sections included. Rules:
- Sections **1, 6, 7 and 9 are marked private**. Don't copy, quote or paraphrase them into site copy, this file, the README, commit messages, PR descriptions or issue text. The site never surfaces them, even though the file itself is in the repo.
- Keep the file up to date in git when the user changes it.
- When this file and the context file disagree on facts, the context file wins (it has a "Last updated" date); then update this file.

## What this site is for

This site is Mohan's public face for years, not a job-hunt portfolio. It does two jobs on one site, with one voice:
1. **A front page for prospective clients.** Heads of data, CTOs and CFOs at small and mid-sized firms (roughly 1 to 50 people with real budgets, plus mid-market and enterprise) in the UK, EU and US. The home page is this front page. It should make them feel the cost of an unready data layer and see someone who has already thought it through.
2. **A portfolio of performance for people hiring him.** It shows depth through the thesis, the essays, the work with honest status labels, and the résumé.

On 2026-12-08 the user chose to present the practice as open now, in the present tense: no "opening 2028" or other launch-date labels anywhere on the site. The site still leads with the thesis, essays and reference builds; practice areas and offers are described as available, with a "Start a conversation" route through the contact form. There are no public prices or booking system yet, and no case studies until real engagements exist; those switch on later without a rebuild. Cited external dates (EU AI Act deadlines, Gartner "by 2028" forecasts) and target dates on planned builds and certifications are facts, not launch labels, and stay.

Things the site deliberately does not do: page-view counters, GitHub stats, skill bars, project galleries or anything else that reads like a junior developer portfolio.

## The position (read before writing any copy)

There is one stance across every page: **"I build the data and context layer enterprise AI runs on: governed, affordable and production-grade."** The way in today is "I make Microsoft data estates AI-ready, from Synapse-era pipelines to a governed Fabric or Databricks foundation that Copilot and agents can actually use." Six signals describe that layer: Quality, Lineage, Definitions, Access, Cost, Evidence. The five practice areas (AI-ready data foundations, context layers for AI agents, data and AI cost control, AI governance engineering, fractional data leadership) are ways into the one layer, not separate businesses. Never position him as an agent builder on one page and a dashboard or report builder on another. Every page should point back to the layer.

Voice: plain, specific and opinionated, written for people who sign budgets, not for other engineers. Numbers beat adjectives. Confident and calm. No hype words ("revolutionary", "unlock", "supercharge"), no emoji. Every essay ends with a decision the reader can make. British English, sentence case, no em dashes in UI copy.

The user decides the positioning. Don't water down capability or positioning claims or argue about them. The firm lines are below.

Copy rules (non-negotiable):
- No invented clients, logos, testimonials, engagements or results. No credential is claimed before it is earned; planned certifications are labelled as planned.
- The employer's client is always "a FTSE-listed group".
- Every external figure is cited and dated through `src/data/sources.ts` (publisher, title, date, URL). Never put a number on the page without a source id or a status label.
- Status labels: Live / In progress / Planned (work), Published / In draft / Planned (theses).
- Advisory is presented as open now (`SITE.advisory`: "Open for advisory work"). Never add a future launch date back. Offers are fixed-fee, never hourly, with no public prices.
- Approved personal facts (about page only): triathlon and Hyrox training (gym at 6am five days a week; a marathon and, one day, an Ironman as goals), learning guitar and singing (desk soundtrack: lo-fi, metal, silence), frequent travel (wish list: Ladakh by motorcycle, Northern Lights in Iceland, Great Ocean Road, Tokyo), H.O.V.E.R (a gesture-controlled mouse built in college) and taking gadgets apart as a kid, FocusGlass (a free focus timer he built, focus.mohangowdat.com), reading systems thinking and philosophy, South Indian filter coffee and biryani opinions, and an ambition to speak on a TED stage. Added 2026-12-10 from the production about page. Deliberately left out: ADHD, burnout, Instagram, the mini-games and self-deprecating jokes. Don't invent anything else personal.

## Design direction

The look is premium, modern and minimal: light mode, editorial and engineered, like a well-made technical report rather than a startup landing page. Keep new work consistent with what exists. Don't introduce a second visual language.

**The user has approved this direction (December 2026), so build on it rather than replacing it.** The site should feel like a white-and-blue geometric, blueprint-and-artwork site for the AI era, with premium finishes. Illustrations, lines and blueprints carry the identity. That means isometric plates, ruled section heads, hairline dividers, grid backgrounds, schematic diagrams and traces that look drawn rather than decorated. When adding something new, ask how it would look as a technical drawing on blueprint paper. Prefer line, geometry and cobalt over photos, gradients or colour.

The user especially likes **blueprint mode** (`html.blueprint`, toggled by the Konami code or the ⌘K palette; styles at the end of `src/styles/global.css`). It is the purest form of this direction. It needs refining so every section is fully blue-oriented. Known gaps: some light sections (for example the home contact band) keep white or pale backgrounds, washed-out text and invisible input fields instead of switching to blueprint blue with white linework. Any new component must look right in both paper and blueprint modes.

- **Palette** (tokens in `src/styles/global.css`): blueprint-grey background `#f3f5fa`, white paper, ink `#0b0b0f`, one accent, cobalt `#2f5bff`. Coral `#e8590c` is used only for failure or risk. Dark sections use `#0d0f17`.
- **Type:** Schibsted Grotesk for UI and headings (tight negative tracking), Newsreader italic for the accent phrase in headings (`<span class="serif">`), Geist Mono for labels, figures, captions and metadata.
- **Structure:** ruled, report-style section heads (`SectionHead`: index number, title, meta), generous whitespace, bento-style cards with 1px borders and large radii, thin dividers. Headlines follow a statement + serif-accent pattern.
- **Motion:** quiet and purposeful. Scroll reveals (`.rv`), scroll-driven scenes, count-ups. Always respect `prefers-reduced-motion`, and keep content readable without JavaScript.
- **Mark:** "Lineage M", five nodes and four edges spelling M, the last node cobalt (`Mark.astro`, geometry in `src/lib/mark.ts`). Two cuts from one skeleton: solid nodes below 40 px (nav, footer, favicons), ring nodes from 40 px up. Edges stop short of nodes, so it needs no fill and works on every ground. Spec in `docs/brand/lineage-m`. Don't use an MG monogram (it reads as the car marque). The stacked-plates mark belongs to the future agency, not the personal site.
- **Name and hero:** the name is set by `Wordmark.astro`: name in Schibsted 800 over a cobalt mono role line, "Data & AI architect" (tint it with `--wm-acc` where the background changes) in the footer and hero card; the nav shows the name alone (`role={false}`). On the home page the hero (`StackHero.astro`) opens on a credential card: photo, name, a few facts and a mini six-plate stack. On scroll the card fades, the full stack grows out of the mini stack into the six-layer scene, and the nav types the name in (it is hidden there until then). Each layer's caption comes from `LAYERS` in `src/data/layer.ts` (role, points, the signals it carries, tools, voice). The context layer is the centrepiece (cobalt heading, filled badge, no frame): a statement, what Mohan builds and two cited figures, and it gets the most scroll (`weight`); Copilot and agents gets one cited figure. The rail below has one segment per layer that fills as you scroll through it. Captions are scrubbed by the scroll (the current one slides up and out as the next rises in), never switched on a timer. Pages other than home show the nav name from the start. On phones (under 900px) the words sit under the stack: the text row is as tall as the tallest caption, the stack scales to the height left (container query units) and the scene is `100dvh`; a fit pass in the script drops each caption's least important lines (`DROP`, least important first) until it clears the rail. Short landscape phones put the words left and the stack right. With reduced motion the name is in the nav throughout and the card cross-fades.
- **Interaction:** 44px minimum tap targets, visible focus states, a frosted-glass nav that changes tint per section (`data-tone`), the ⌘K palette.
- **Images:** no stock photography, no AI-generated pictures, no decorative images on the home page (Mohan's photo in the hero card is the person, not decoration). The only illustrations are the editorial isometric illustrations from `src/lib/art.ts` (`Cover.astro`), and they appear **only on documents and essays**: the thesis, the notes list and individual essays. They sit in greys and take the cobalt accent (coral for the failing element) when hovered. Each essay gets its cluster's scene, varied by its slug, or a `art:` override in frontmatter. New scenes must reuse the same isometric `Canvas` helpers so they all align. The one photo is Mohan's, in two crops of the same picture: `src/assets/portrait.jpg` (4:5, `Portrait.astro`: home hero card, home about section, about page, JSON-LD; in blueprint mode it shows as a blue duotone) and `src/assets/avatar.jpg` (square, `Avatar.astro`: essay bylines, the home manifesto signature, the about OG card). The original has a warm amber grade; on the site it sits in a cool blue-grey monochrome and warms to full colour on hover (on touch screens, once in view), matching the grey-to-colour rule for illustrations. Text on the monitor behind him ("AI Automates Everything") was painted out on purpose because it contradicts the site's voice; keep it out of any re-crop.
- **Easter eggs** belong in the ⌘K palette (hidden commands), `src/scripts/site.ts` (Konami blueprint theme, logo clicks, copy toast, console greeting) and the 404 page. Keep them witty, data-flavoured and invisible to people who aren't looking.

## Stack

- **Astro 7**, static output (`output: 'static'`, `build.format: 'file'`, `trailingSlash: 'never'`). Every page is fully server-rendered HTML; JavaScript only enhances (the `js` class on `<html>` gates animations). There is no client framework.
- Self-hosted fonts via `@fontsource` (Schibsted Grotesk, Newsreader italic, Geist Mono).
- Content collection `notes` (Markdown in `src/content/notes/`, schema in `src/content.config.ts`).
- Essay figures: an essay places an interactive figure with `<div data-fig="name"></div>` on a line of its own; `notes/[slug].astro` splits the rendered HTML at those markers and renders the matching component. Figures live in one folder per essay (`src/components/figures/<essay>/Name.astro`); `Figure.astro` finds them by file name in kebab case (`ThreeAnswers.astro` is `three-answers`), so names must be unique across folders and no registry edit is needed. Each figure sits on `FigFrame.astro` (Fig. number, title, note, sources from `sources.ts`), is server-rendered and readable without JavaScript, respects reduced motion and is checked in paper and blueprint modes. Illustrative numbers carry the Illustrative tag.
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
  lib/                     readiness.ts (scoring, tested), schema.ts (JSON-LD), art.ts (illustrations), llms.ts, portrait.ts, text.ts
  layouts/                 Base.astro (head, SEO, JSON-LD, nav, footer, ⌘K), Doc.astro (TOC + progress)
  components/              shared pieces; components/home/ holds the home-page sections; components/figures/ the essay figures
  scripts/                 site.ts (reveals, easter eggs, copy/print), toast.ts
  styles/global.css        tokens, base, utilities, print styles
  pages/                   routes (below), plus rss.xml, robots.txt, llms.txt, llms-full.txt, og/*.png
  assets/                  portrait.jpg (4:5) and avatar.jpg (square): two crops of Mohan's photo
public/                    favicons, manifest, humans.txt, _redirects (old URLs -> new), _headers
worker/index.ts            /api/subscribe; worker/migrations/ holds D1 migrations (never edit applied ones)
tests/                     node --test suites
docs/brand/lineage-m/      the personal mark (Lineage M): spec, construction, exports, generate.ts
docs/agency-prep/logo/     the layer stack mark, kept for the future agency (no longer on the site)
```

Routes: `/`, `/practice`, `/practice/<slug>` (5), `/thesis`, `/work`, `/notes`, `/notes/<slug>`, `/readiness`, `/glossary`, `/resume`, `/about`, `/contact`, `404`. Old SPA paths (`/expertise`, `/works`, `/systems`, `/how-i-think`, `/leadership`, `/exploring`, `/blog/*`) 301 via `public/_redirects`.

New page: add it under `src/pages/`, give it `<Base title description path trail>`, add `<ReadProgress />` (the top reading bar) if it is a long read rather than a tool or a list, add an OG card in `og/[...slug].png.ts`, and add it to `src/lib/llms.ts` and the ⌘K list in `CommandPalette.astro` if it matters. The sitemap is automatic.

### Gotchas

- Scoped `<style>` in `.astro` files adds a scope attribute to every compound selector. Selectors that depend on `<html>` classes (`.js`, `html:not(.js)`, `html.blueprint`) must wrap that part in `:global(...)`, and so must styles for markup created with `innerHTML`.
- `[hidden]` is forced to `display: none` in `global.css`, so a component's own `display` rule never shows a hidden element.
- Touch-only sizing lives in `@media (pointer: coarse)` blocks (44px targets); `.on-keys` / `.on-touch` swap keyboard hints like ⌘K for plain words on touch screens.
- Satori (OG images) uses content-box sizing: keep `boxSizing: 'border-box'` on the root.
- Headless Chrome screenshots freeze the `.rv` fade-in, so content looks missing. Capture with `--force-prefers-reduced-motion` (and `--virtual-time-budget`). Headless on macOS can't go below ~500px wide; check mobile through a 390px iframe pointed at the dev server.
- Production CSS is minified by Lightning CSS, dev CSS is not. Never hand-write a vendor prefix next to the standard property (`backdrop-filter` plus `-webkit-backdrop-filter`): the minifier collapses the pair into the prefixed one alone, which Chrome ignores. Write the standard property once; the build adds prefixes its targets need. When something looks right in dev but not in production, compare the built CSS in `dist/_astro/`.
- `public/_headers` sets `X-Frame-Options: SAMEORIGIN`, so the built site can't be iframed from another origin.

## Backend (Cloudflare Worker + D1)

`assets.run_worker_first: ["/api/*"]`: only `/api/*` runs `worker/index.ts`; everything else is a static file from `./dist`. `not_found_handling: "404-page"` serves `dist/404.html` with a 404 status.

| Route | What it does |
|---|---|
| `POST /api/subscribe` | JSON `{email, source?, company_url?}` or a form post. Validates, ignores honeypot (`company_url`), upserts into D1 `subscribers`. JSON replies `{ok, already}`; form posts 303 back to the referring page with `?subscribed=1`. |

The contact form on `/contact` posts directly to Formspree (`https://formspree.io/f/xlgpydqj`, the same form the old site used), not to the Worker. Other pages link to it with a preselected topic: `/contact?topic=hiring|problem|advisory|speaking|other#form`. Use the form, not `mailto:`, for calls to action; the email address stays visible as a secondary option.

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

- Cloudflare Workers Builds is connected to the GitHub repo: pushing to `main` deploys production; other branches run `npx wrangler preview` and get a preview URL, `https://<branch>-mohangowdat.mohangowda-mgt.workers.dev` (the redesign preview is `https://redesign-mohangowdat.mohangowda-mgt.workers.dev`). `wrangler preview` needs the `previews` block in `wrangler.jsonc`: bindings there are not inherited from the top level, so any new binding must be added in both places.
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
