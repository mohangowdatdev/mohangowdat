// The personal mark, "Lineage M": five nodes and four edges, a lineage graph that spells M.
// Data enters at the first node (bottom left) and lands at the last (bottom right), which is cobalt.
// One skeleton, two cuts, on a 32-unit grid:
//   display: hollow nodes, thin edges; from 40 px up (documents, app icons, large use).
//   small:   solid nodes, heavier edges; below 40 px (nav, footer, favicons): rings break up when small,
//            and solid nodes match the weight of the wordmark beside them.
// Edges stop short of every node (the gap), so the mark works on any ground without a fill colour.

export type Cut = 'display' | 'small';
type Pt = [number, number];

interface Spec { pts: Pt[]; r: number; ring: number; edge: number; gap: number; end: number }

export const MARK: Record<Cut, Spec> = {
  display: { pts: [[5, 24.4], [5, 7.9], [16, 20.4], [27, 7.9], [27, 24.4]], r: 2.6, ring: 1.7, edge: 1.6, gap: 1.3, end: 3.45 },
  small: { pts: [[5.5, 24.6], [5.5, 7.1], [16, 19.6], [26.5, 7.1], [26.5, 24.6]], r: 3.2, ring: 0, edge: 2.2, gap: 1.1, end: 3.55 },
};

/** The SVG children for a 0 0 32 32 viewBox. Colours default to the site's tokens. */
export function markSvg(cut: Cut, ink = 'currentColor', accent = 'var(--ac, #2f5bff)'): string {
  const s = MARK[cut], out: string[] = [];
  const reach = s.r + s.ring / 2 + s.gap;
  for (let i = 0; i < s.pts.length - 1; i++) {
    const [x1, y1] = s.pts[i], [x2, y2] = s.pts[i + 1];
    const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
    // The last edge stops short of the larger end node.
    const r2 = i === s.pts.length - 2 ? s.end + s.gap : reach;
    const f = (n: number) => n.toFixed(2);
    out.push(`<line x1="${f(x1 + ux * reach)}" y1="${f(y1 + uy * reach)}" x2="${f(x2 - ux * r2)}" y2="${f(y2 - uy * r2)}" stroke="${ink}" stroke-width="${s.edge}" stroke-linecap="round"/>`);
  }
  s.pts.forEach(([x, y], i) => {
    if (i === s.pts.length - 1) out.push(`<circle cx="${x}" cy="${y}" r="${s.end}" fill="${accent}"/>`);
    else if (s.ring) out.push(`<circle cx="${x}" cy="${y}" r="${s.r}" fill="none" stroke="${ink}" stroke-width="${s.ring}"/>`);
    else out.push(`<circle cx="${x}" cy="${y}" r="${s.r}" fill="${ink}"/>`);
  });
  return out.join('');
}

/** A standalone SVG document, for favicons and exported files. */
export const markFile = (cut: Cut, ink: string, accent: string, bg?: string, label = 'Mohan Gowda T') =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" role="img" aria-label="${label}">${bg ? `<rect width="32" height="32" fill="${bg}"/>` : ''}${markSvg(cut, ink, accent)}</svg>\n`;
