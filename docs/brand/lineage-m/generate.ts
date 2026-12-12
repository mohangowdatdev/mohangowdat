// Regenerates the SVGs in this folder from src/lib/mark.ts (the same geometry the site uses).
// Run from the repo root: node docs/brand/lineage-m/generate.ts docs/brand/lineage-m
// PNGs in png/ and the icons in public/ are rendered from these SVGs with headless Chrome at 512 or 1024 px, then scaled with sips.

import { writeFileSync } from 'node:fs';
import { MARK, markSvg, markFile } from '../../../src/lib/mark.ts';
const D = process.argv[2], INK = '#0b0b0f', CO = '#2f5bff', W = '#ffffff', NIGHT = '#0d0f17', BP = '#1b3bd6', GREY = '#f3f5fa';
const files: Record<string, string> = {
  'mark-display.svg': markFile('display', INK, CO),
  'mark-small.svg': markFile('small', INK, CO),
  'mark-display-on-dark.svg': markFile('display', W, '#6f8cff', NIGHT),
  'mark-small-on-dark.svg': markFile('small', W, '#6f8cff', NIGHT),
  'mark-blueprint.svg': markFile('display', W, W, BP),
  'mark-mono-ink.svg': markFile('small', INK, INK),
  'app-icon.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" role="img" aria-label="Mohan Gowda T"><rect width="32" height="32" fill="${GREY}"/><g transform="translate(4.16 4.16) scale(.74)">${markSvg('display', INK, CO)}</g></svg>\n`,
  'favicon-adaptive.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><style>svg{color:${INK}}@media (prefers-color-scheme:dark){svg{color:#e9ecf5}}</style>${markSvg('small', 'currentColor', CO)}</svg>\n`,
};
// Construction: the display cut on its grid, with node coordinates and the gap rule.
const S = 12, ox = 250, oy = 40, VW = 1240, g: string[] = [];
for (let i = 0; i <= 32; i++) {
  const a = i % 4 === 0 ? 0.2 : 0.08;
  g.push(`<line x1="${ox + i * S}" y1="${oy}" x2="${ox + i * S}" y2="${oy + 32 * S}" stroke="#fff" stroke-opacity="${a}"/>`, `<line x1="${ox}" y1="${oy + i * S}" x2="${ox + 32 * S}" y2="${oy + i * S}" stroke="#fff" stroke-opacity="${a}"/>`);
}
g.push(`<g transform="translate(${ox} ${oy}) scale(${S})">${markSvg('display', W, W)}</g>`);
const names = ['source', '', '', '', 'lands'];
MARK.display.pts.forEach(([x, y], i) => {
  const off = (MARK.display.end + 1.4) * S, label = `${i + 1} (${x}, ${y})${names[i] ? ' · ' + names[i] : ''}`;
  if (i === 2) g.push(`<text x="${ox + x * S}" y="${oy + y * S + off + 12}" text-anchor="middle">${label}</text>`);
  else g.push(`<text x="${ox + x * S + (i < 2 ? -off : off)}" y="${oy + y * S + 4}" text-anchor="${i < 2 ? 'end' : 'start'}">${label}</text>`);
});
const X = ox + 32 * S + 170;
const s = MARK.display, t = MARK.small;
const notes = [
  '32-unit grid · 22u wide, 16.5u tall',
  'display cut, 40 px and up:',
  `  ring node r ${s.r}u, ring ${s.ring}u, edge ${s.edge}u`,
  'small cut, below 40 px:',
  `  solid node r ${t.r}u, edge ${t.edge}u`,
  `gap: edges stop ${s.gap}u short of every node`,
  `end node: solid, r ${s.end}u, cobalt #2f5bff`,
  'flow: bottom left (source) to bottom right (lands)',
];
notes.forEach((n, i) => g.push(`<text xml:space="preserve" x="${X}" y="${oy + 70 + i * 24}">${n}</text>`));
g.push(`<text x="${ox}" y="${oy + 32 * S + 52}" font-size="11" opacity=".7">FIG. B · LINEAGE M · CONSTRUCTION · SHEET 1 OF 1</text>`);
files['construction.svg'] = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${VW} 480" role="img" aria-label="Construction drawing of the Lineage M mark"><rect width="${VW}" height="480" fill="${BP}"/><g font-family="ui-monospace, Menlo, monospace" font-size="12" fill="#fff">${g.join('')}</g></svg>\n`;
for (const [n, c] of Object.entries(files)) writeFileSync(`${D}/${n}`, c);
