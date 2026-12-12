# Layer stack mark: kept for the agency

The mark that was in the nav, footer and favicon of mohangowdat.com until 12 December 2026: three isometric plates, stacked and slightly apart, with the top plate in cobalt. It reads as a company logo rather than a personal one, so it is set aside here as the starting point for the agency's identity.

![The mark](mark.svg)

## What it says

The plates are the layers of a data estate, read from the bottom up: raw data, the governed model, and on top the **context layer** that AI runs on. Only the top plate is in colour, because that layer is the one the practice is about. The stack is drawn apart, as an exploded view, the same way the six-layer scene on the home page opens.

## Construction

![Construction drawing](construction.svg)

| Property | Value |
|---|---|
| Grid | 32 × 32 units, 4u side margins |
| Plate | Rhombus 24u wide × 11.2u deep, 2:1 isometric (rise 5.6 over 12) |
| Plate centres | y = 22.6, 16, 9.4 (pitch 6.6u) |
| Plate path | `M4 cy 16 cy-5.6 28 cy 16 cy+5.6 Z` |
| Stroke | 1.8u, round joins (2u in the favicon, 2.4u inside the app icon) |
| Bottom plate | Outline only, ink tint 32% |
| Middle plate | Paper fill, ink tint 60% (the fill hides the bottom plate behind it) |
| Top plate | Cobalt fill and stroke |

The site component used to draw the tints with `stroke-opacity`, which was fine at 20 to 34 px. The master files here use solid tints instead, so the strokes don't darken where they cross at large sizes.

## Colour

| Name | Hex | Use |
|---|---|---|
| Cobalt | `#2f5bff` | Top plate; the one accent |
| Ink | `#0b0b0f` | Lines on paper |
| Paper | `#ffffff` | Middle plate fill on light grounds |
| Night | `#0d0f17` | Dark ground |
| Blueprint | `#1b3bd6` | Blueprint ground (white linework) |

## Files

| File | What it is |
|---|---|
| [mark.svg](mark.svg) | Primary, for light grounds |
| [mark-on-dark.svg](mark-on-dark.svg) | On night `#0d0f17` |
| [mark-blueprint.svg](mark-blueprint.svg) | White linework on blueprint blue |
| [mark-mono-ink.svg](mark-mono-ink.svg) | One colour, ink (print, fax, embossing) |
| [mark-mono-white.svg](mark-mono-white.svg) | One colour, white, on night |
| [mark-outline.svg](mark-outline.svg) | Line only, top plate stroked in cobalt (iteration) |
| [mark-exploded.svg](mark-exploded.svg) | Plates pulled further apart (iteration, for large display use) |
| [app-icon.svg](app-icon.svg) | Cobalt tile, white stack, 22.5% corner radius |
| [favicon-adaptive.svg](favicon-adaptive.svg) | The site's favicon until 12 December 2026: switches line colour in dark mode |
| [construction.svg](construction.svg) | The drawing above |
| `png/` | 1024 px exports of mark, on-dark, mono-ink, blueprint and app icon; app icon at 180 px; mark at 64 px; construction drawing |

## Usage

- **Clear space:** at least the depth of one plate (11.2u, about a third of the mark's width) on every side.
- **Minimum size:** 16 px on screen. Below 20 px, use the favicon weight (2u stroke).
- **Don't:** recolour the lower plates, put the cobalt on a lower plate, add a fourth plate, rotate it, or set it inside a circle or badge.
- **Lockup:** to be drawn once the agency has a name: mark on the left, name in Schibsted Grotesk 800 with tight tracking, cap height equal to the mark's plate depth.

## Status and history

- Drawn in December 2026 for the Astro rebuild of mohangowdat.com (commit `2dcc79e`).
- Set aside on 12 December 2026 for the future agency and taken off the personal site the same day, replaced by Lineage M ([`docs/brand/lineage-m`](../../brand/lineage-m/README.md)) so the two don't blur. The OG cards still draw a plate stack, but as an illustration of the layer, not as a logo.
- **Not registered.** Stacked-layer icons are a common motif in data and cloud branding. Before it becomes the agency's public logo, run a trademark search (UK IPO, EUIPO, USPTO and India's IP office) in the classes you would trade in, and get the final artwork drawn or checked by a designer.
