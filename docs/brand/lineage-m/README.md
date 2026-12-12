# Lineage M: Mohan's personal mark

The mark in the nav, footer, favicon and app icons of mohangowdat.com since 12 December 2026. It replaced the layer-stack mark, which is kept for the future agency in [`docs/agency-prep/logo`](../../agency-prep/logo/README.md).

![Lineage M, display cut](mark-display.svg)

## What it says

Five nodes and four edges: a lineage graph that happens to spell M. Data enters at the first node (bottom left), moves through the graph and lands at the last node (bottom right), the only one in cobalt. It is Mohan's initial and his work in one line drawing, and it follows the site's one-accent rule: cobalt marks where things land.

It's an M on its own, not "MG": MG is a car marque in two of the three target markets, and the name, set beside the mark, does the identifying.

## Construction

![Construction drawing](construction.svg)

Source of truth: [`src/lib/mark.ts`](../../../src/lib/mark.ts). The site component, the favicons and every file here are drawn from it.

| | Display cut | Small cut |
|---|---|---|
| Use | 40 px and up: documents, app icons, large use | Below 40 px: nav (22 px), footer (34 px), favicons |
| Nodes | Rings, r 2.6u, stroke 1.7u | Solid, r 3.2u |
| Edges | 1.6u, round caps | 2.2u, round caps |
| Node centres | (5, 24.4) (5, 7.9) (16, 20.4) (27, 7.9) (27, 24.4) | (5.5, 24.6) (5.5, 7.1) (16, 19.6) (26.5, 7.1) (26.5, 24.6) |
| End node | Solid cobalt, r 3.45u | Solid cobalt, r 3.55u |

Both cuts share the skeleton and the **gap rule**: every edge stops short of its nodes (1.3u display, 1.1u small). Nothing relies on a fill colour, so the mark works on paper, frosted glass, night and blueprint grounds alike. Why two cuts: rings break into noise below about 24 px, and next to the 800-weight wordmark the solid cut matches its weight.

The [refinement study](png/refinement-study.png) shows the variants considered (gapped or joined edges, deeper or shallower V, ring or solid nodes) at 96, 36, 24, 20 and 16 px on four grounds.

## Colour

| Ground | Lines and nodes | End node |
|---|---|---|
| Paper / blueprint grey | Ink `#0b0b0f` | Cobalt `#2f5bff` |
| Night `#0d0f17` | White | Light cobalt `#6f8cff` in exports (the site footer keeps cobalt) |
| Blueprint `#1b3bd6` | White | White (it stays solid, so it still reads as the end) |
| One colour | All ink | All ink |

On the site the colours come from tokens (`currentColor` and `--ac`), so the nav, footer and blueprint mode tint it automatically.

## Files

| File | What it is |
|---|---|
| [mark-display.svg](mark-display.svg), [mark-small.svg](mark-small.svg) | The two cuts, transparent, for light grounds |
| [mark-display-on-dark.svg](mark-display-on-dark.svg), [mark-small-on-dark.svg](mark-small-on-dark.svg) | On night |
| [mark-blueprint.svg](mark-blueprint.svg) | White on blueprint blue |
| [mark-mono-ink.svg](mark-mono-ink.svg) | One colour |
| [app-icon.svg](app-icon.svg) | Display cut at 74% on blueprint grey (the public icons use this; the maskable one is at 56%) |
| [favicon-adaptive.svg](favicon-adaptive.svg) | The live favicon: small cut, lines switch to light in dark mode |
| [construction.svg](construction.svg) | The drawing above |
| `png/` | 1024 px exports, the construction drawing and the refinement study |
| [generate.ts](generate.ts) | Rebuilds the SVGs from `src/lib/mark.ts` |

## Usage

- **Always beside the name** in the nav and footer. Alone it is for favicons, avatars and stamps.
- **Clear space:** one node diameter on every side.
- **Minimum size:** 16 px (small cut).
- **Don't:** recolour a node other than the last; add or move nodes; join the edges to the nodes; put it in a circle, octagon or badge (that drifts towards the MG car badge); add "G".
