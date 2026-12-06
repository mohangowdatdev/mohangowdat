/**
 * Editorial illustrations for documents and essays: isometric plates in the site's blueprint style.
 * Rendered to SVG at build time; no image files, no requests. Colours come from CSS variables on
 * `.ill` (src/styles/global.css), so every illustration sits in greys and takes the cobalt accent
 * on hover. Each scene is fitted to its own bounding box, so all of them centre the same way.
 *
 * Images are allowed on documents and essays only (thesis, notes). Not on the home page.
 */

export type Scene = 'foundations' | 'context' | 'engines' | 'cost' | 'governance' | 'stack';

export const SCENE_FOR_CLUSTER: Record<string, Scene> = {
  'AI-ready data': 'foundations',
  Platforms: 'engines',
  'Context layers': 'context',
  'Cost control': 'cost',
  Governance: 'governance',
};

export const SCENE_LABEL: Record<Scene, string> = {
  foundations: 'Sources refined through bronze, silver and gold',
  context: 'A governed context layer between data and an agent',
  engines: 'One copy of the data, read by many engines',
  cost: 'Spend by workload against a budget plane',
  governance: 'Lineage traced to an evidence record',
  stack: 'The layer stack, with the context layer lit',
};

const C = Math.cos(Math.PI / 6);
const U = 12;

/** Small deterministic PRNG so an essay always gets the same variation. */
function rng(seed: string) {
  let h = 1779033703 ^ seed.length;
  for (let i = 0; i < seed.length; i++) { h = Math.imul(h ^ seed.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
  return () => { h = Math.imul(h ^ (h >>> 16), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; };
}

class Canvas {
  out: string[] = [];
  minX = Infinity; minY = Infinity; maxX = -Infinity; maxY = -Infinity;

  p(x: number, y: number, z: number): [number, number] {
    const sx = (x - y) * C * U, sy = (x + y) * 0.5 * U - z * U;
    if (sx < this.minX) this.minX = sx; if (sx > this.maxX) this.maxX = sx;
    if (sy < this.minY) this.minY = sy; if (sy > this.maxY) this.maxY = sy;
    return [sx, sy];
  }
  pts(list: [number, number, number][]) { return list.map(([x, y, z]) => this.p(x, y, z).map((n) => n.toFixed(1)).join(',')).join(' '); }
  poly(cls: string, list: [number, number, number][]) { this.out.push(`<polygon class="${cls}" points="${this.pts(list)}"/>`); }
  line(cls: string, list: [number, number, number][]) { this.out.push(`<polyline class="${cls}" points="${this.pts(list)}"/>`); }

  /** A box: top, left-front (+y) and right-front (+x) faces. `tone`: '' | 'a' (accent) | 'c' (alert) | 's' (soft accent). */
  box(x: number, y: number, z: number, w: number, d: number, h: number, tone = '') {
    const t = tone ? `-${tone}` : '';
    this.poly(`f l${t}`, [[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]]);
    this.poly(`f r${t}`, [[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]]);
    this.poly(`f t${t}`, [[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]]);
  }
  /** A flat ellipse (circle on the ground plane) as a polygon. */
  disc(cls: string, cx: number, cy: number, z: number, r: number, n = 28) {
    const l: [number, number, number][] = [];
    for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; l.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r, z]); }
    this.poly(cls, l);
  }
  /** A vertical cylinder: side band, then top. */
  cyl(cx: number, cy: number, z: number, r: number, h: number, tone = '') {
    const t = tone ? `-${tone}` : '';
    const n = 28, side: [number, number, number][] = [];
    // Front half of the rim (angles where the surface faces the viewer: 315° → 135° through 45°).
    for (let i = 0; i <= n / 2; i++) { const a = -Math.PI / 4 + (i / (n / 2)) * Math.PI; side.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r, z]); }
    const top = side.slice().reverse().map(([x, y]) => [x, y, z + h] as [number, number, number]);
    this.poly(`f r${t}`, [...side, ...top]);
    this.disc(`f t${t}`, cx, cy, z + h, r, n);
  }
  /** A rounded flag/tag standing on a point, facing +x. */
  dot(cls: string, x: number, y: number, z: number, r = 0.45) { this.disc(cls, x, y, z, r, 16); }

  svg(label: string, pad = 18) {
    const w = this.maxX - this.minX + pad * 2, h = this.maxY - this.minY + pad * 2;
    return `<svg viewBox="${(this.minX - pad).toFixed(1)} ${(this.minY - pad).toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${label}">${this.out.join('')}</svg>`;
  }
}

function foundations(c: Canvas, r: () => number) {
  // Sources on the ground, front-left.
  const srcs = [2.2, 5.5, 8.8];
  // Plates: bronze, silver, gold.
  const zs = [0, 3.6, 7.2];
  c.box(0, 0, zs[0], 11, 11, 0.6);
  // raw blocks near the front of bronze, scattered
  for (let i = 0; i < 5; i++) c.box(6 + r() * 3.2, 6 + r() * 3.2, 0.6, 1.1, 1.1, 0.4 + r() * 0.5);
  c.line('ln', [[11, 11, 0.6], [11, 11, zs[1]]]);
  c.box(0, 0, zs[1], 11, 11, 0.6);
  for (let i = 0; i < 3; i++) c.box(5.5 + i * 1.7, 8.6, zs[1] + 0.6, 1.2, 1.2, 0.7);
  c.line('ln', [[11, 11, zs[1] + 0.6], [11, 11, zs[2]]]);
  c.box(0, 0, zs[2], 11, 11, 0.6, 'a');
  c.box(2.5, 2.5, zs[2] + 0.6, 2.6, 2.6, 1.6);
  c.box(6.2, 3, zs[2] + 0.6, 2.6, 2.6, 1.1 + r() * 0.8);
  c.box(3, 6.4, zs[2] + 0.6, 2.6, 2.6, 0.9 + r() * 0.6);
  c.dot('f t', 8, 8, zs[2] + 0.6, 1.1);
  c.line('ck', [[7.5, 7.7, zs[2] + 0.62], [7.9, 8.4, zs[2] + 0.62], [8.7, 7.4, zs[2] + 0.62]]);
  // sources on the ground in front-left, piped into bronze
  srcs.forEach((x) => c.line('ln flow', [[x, 14.6, 0.9], [x, 12.6, 0.9], [x, 11, 0.3]]));
  srcs.forEach((x) => c.cyl(x, 15.8, 0, 1.2, 1.4 + r() * 1.2));
}

function context(c: Canvas, r: () => number) {
  c.box(0, 0, 0, 12, 12, 0.7);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) c.box(1.4 + i * 3.4, 1.4 + j * 3.4, 0.7, 2.2, 2.2, 0.5 + r() * 1.8);
  // links from tables to the context layer
  [[2.5, 9], [9, 2.5], [9, 9]].forEach(([x, y]) => c.line('lt', [[x, y, 3], [x, y, 6]]));
  c.box(1, 1, 6, 10, 10, 0.5, 's');
  const nodes: [number, number][] = [[3, 3.2], [7.6, 2.6], [5.4, 6], [8.8, 7.6], [3.2, 8.6], [6.6, 9.4]];
  const z = 6.5;
  [[0, 2], [1, 2], [2, 3], [2, 4], [4, 5], [3, 5], [0, 4]].forEach(([a, b]) => c.line('ln', [[nodes[a][0], nodes[a][1], z], [nodes[b][0], nodes[b][1], z]]));
  nodes.forEach(([x, y], i) => c.dot(i === 2 ? 'f t-a' : 'f t', x, y, z, i === 2 ? 0.75 : 0.5));
  // gate ring and agent
  c.disc('ring', 5.4, 6, 9.4, 1.5);
  c.line('ln flow', [[5.4, 6, z + 0.2], [5.4, 6, 12.4]]);
  c.box(4.7, 5.3, 12.4, 1.4, 1.4, 1.4, 'a');
}

function engines(c: Canvas, r: () => number) {
  c.box(0, 0, 0, 17, 17, 0.5);
  const e: [number, number][] = [[1, 1], [13.6, 1], [1, 13.6], [13.6, 13.6]];
  const hs = e.map(() => 1.4 + r() * 2);
  const top = (i: number): [number, number, number] => [e[i][0] + 1.2, e[i][1] + 1.2, 0.5 + hs[i]];
  c.box(e[0][0], e[0][1], 0.5, 2.4, 2.4, hs[0]);
  [0, 1, 2, 3].forEach((i) => c.line('ln flow', [top(i), [8.5, 8.5, 4]]));
  c.box(e[1][0], e[1][1], 0.5, 2.4, 2.4, hs[1]);
  c.box(e[2][0], e[2][1], 0.5, 2.4, 2.4, hs[2]);
  c.cyl(8.5, 8.5, 0.5, 2.6, 1.1);
  c.cyl(8.5, 8.5, 1.7, 2.6, 1.1, 's');
  c.cyl(8.5, 8.5, 2.9, 2.6, 1.1, 'a');
  c.box(e[3][0], e[3][1], 0.5, 2.4, 2.4, hs[3]);
}

function cost(c: Canvas, r: () => number) {
  c.box(0, 0, 0, 13, 13, 0.5);
  const budget = 4.2;
  const bars: { x: number; y: number; h: number }[] = [];
  for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) bars.push({ x: 1 + i * 2.9, y: 1.2 + j * 3.6, h: 0.8 + r() * 3.6 });
  // one runaway workload, always
  bars[6].h = budget + 2.6 + r() * 1.2;
  bars.sort((a, b) => a.x + a.y - (b.x + b.y));
  bars.forEach((b) => {
    if (b.h > budget) {
      c.box(b.x, b.y, 0.5, 1.8, 1.8, budget - 0.5);
      c.box(b.x, b.y, budget, 1.8, 1.8, b.h - budget + 0.5, 'c');
    } else c.box(b.x, b.y, 0.5, 1.8, 1.8, b.h, b.h > budget * 0.8 ? 's' : '');
  });
  c.poly('plane', [[0, 0, budget], [13, 0, budget], [13, 13, budget], [0, 13, budget]]);
}

function governance(c: Canvas, r: () => number) {
  c.box(0, 0, 0, 13, 13, 0.5);
  const path: [number, number][] = [[1.6, 10.8], [4.2, 8.2 + r()], [3.6, 4], [7 + r(), 2.4], [8.4, 6.4], [10.6, 9]];
  c.line('ln trace', path.map(([x, y]) => [x + 0.6, y + 0.6, 0.55] as [number, number, number]));
  path.slice().sort((a, b) => a[0] + a[1] - (b[0] + b[1])).forEach(([x, y], i) => c.box(x, y, 0.5, 1.2, 1.2, 0.6 + (i % 3) * 0.35, x === 10.6 ? 'a' : ''));
  // evidence record standing at the front-right edge
  const X = 13.6, y0 = 2.6, y1 = 9.6, z0 = 0, z1 = 9;
  c.poly('f t sheet', [[X, y0, z0], [X, y1, z0], [X, y1, z1], [X, y0, z1]]);
  for (let k = 0; k < 5; k++) { const z = z1 - 1.6 - k * 1.05; c.line('lt', [[X, y0 + 1, z], [X, y0 + (k === 4 ? 3.4 : 5.4), z]]); }
  const sx = X, sy = y1 - 1.8, sz = 1.9, sr = 1.1, seal: [number, number, number][] = [];
  for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2; seal.push([sx, sy + Math.cos(a) * sr, sz + Math.sin(a) * sr]); }
  c.poly('f t-a', seal);
  c.line('ck-w', [[sx, sy - 0.5, sz], [sx, sy - 0.1, sz - 0.4], [sx, sy + 0.55, sz + 0.45]]);
}

function stack(c: Canvas) {
  for (let i = 0; i < 6; i++) {
    const z = i * 2.6;
    c.box(0, 0, z, 11, 11, 0.5, i === 4 ? 'a' : i === 5 ? 's' : '');
    if (i < 5) c.line('lt', [[11, 11, z + 0.5], [11, 11, z + 2.6]]);
  }
  const z = 5 * 2.6 + 0.5;
  c.box(3, 3, z, 2, 2, 1.4);
  c.box(6, 4, z, 2, 2, 0.9);
  c.dot('f t-a', 5.5, 7.5, z, 0.8);
}

/** Render a scene to an SVG string. `seed` varies the details deterministically. */
export function art(scene: Scene, seed: string = scene): string {
  const c = new Canvas();
  const r = rng(seed);
  ({ foundations, context, engines, cost, governance, stack: () => stack(c) } as Record<Scene, (c: Canvas, r: () => number) => void>)[scene](c, r);
  return c.svg(SCENE_LABEL[scene]);
}
