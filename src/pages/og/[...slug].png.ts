import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { SITE } from '@/data/site';
import { AREAS } from '@/data/practice';

/** Open Graph cards, rendered at build time: one 1200×630 PNG per page, in the site's type system. */
const require = createRequire(import.meta.url);
// Read from the project root: endpoints run from a bundled location at build time.
const AVATAR = (() => { try { return `data:image/jpeg;base64,${readFileSync(`${process.cwd()}/src/assets/avatar.jpg`).toString('base64')}`; } catch { return undefined; } })();
const font = (pkg: string, file: string) => readFileSync(require.resolve(`@fontsource/${pkg}/files/${file}`));
const FONTS = [
  { name: 'Schibsted Grotesk', data: font('schibsted-grotesk', 'schibsted-grotesk-latin-500-normal.woff'), weight: 500 as const, style: 'normal' as const },
  { name: 'Schibsted Grotesk', data: font('schibsted-grotesk', 'schibsted-grotesk-latin-700-normal.woff'), weight: 700 as const, style: 'normal' as const },
  { name: 'Newsreader', data: font('newsreader', 'newsreader-latin-400-italic.woff'), weight: 400 as const, style: 'italic' as const },
  { name: 'Geist Mono', data: font('geist-mono', 'geist-mono-latin-500-normal.woff'), weight: 500 as const, style: 'normal' as const },
];

type Card = { eyebrow: string; title: string; serif?: string; foot?: string; photo?: boolean };

export const getStaticPaths = (async () => {
  const notes = await getCollection('notes', (n) => !n.data.draft);
  const cards: [string, Card][] = [
    ['home', { eyebrow: 'Data and context layer for enterprise AI', title: 'The layer your AI', serif: 'actually runs on.', foot: SITE.advisory }],
    ['thesis', { eyebrow: `White paper · Version ${SITE.thesisVersion}`, title: 'The context layer is', serif: 'where AI succeeds or stalls.', foot: 'Eight theses, every figure cited' }],
    ['practice', { eyebrow: 'Practice', title: 'One layer.', serif: 'Five ways in.', foot: SITE.advisory }],
    ['work', { eyebrow: 'Work', title: 'Built, running,', serif: 'and labelled honestly.', foot: 'Live · In progress · Planned' }],
    ['notes', { eyebrow: 'Notes', title: 'An essay every two weeks.', serif: 'Each ends with a decision.' }],
    ['resume', { eyebrow: 'Résumé', title: SITE.name, serif: 'Senior Data Engineer', foot: 'Experience · Skills by layer · Certifications' }],
    ['about', { eyebrow: 'About', title: 'The person you speak to', serif: 'is the person who does the work.', photo: true }],
    ['contact', { eyebrow: 'Contact', title: 'Write to me.', serif: 'I read everything.', foot: SITE.email }],
    ['readiness', { eyebrow: 'Free tool · 4 minutes', title: 'Where would your AI stall?', serif: 'Score six signals.', foot: 'Quality · Lineage · Definitions · Access · Cost · Evidence' }],
    ['glossary', { eyebrow: 'Glossary', title: 'The words,', serif: 'defined once.' }],
    ...AREAS.map((a): [string, Card] => [`practice/${a.slug}`, { eyebrow: `Practice · ${a.role}`, title: a.name, foot: a.promise }]),
    ...notes.map((n): [string, Card] => [`notes/${n.id}`, { eyebrow: `Essay · ${n.data.cluster}`, title: n.data.title, foot: `${SITE.name} · ${n.data.published.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })}` }]),
  ];
  return cards.map(([slug, card]) => ({ params: { slug }, props: { card } }));
}) satisfies GetStaticPaths;

const h = (type: string, style: Record<string, unknown>, children?: unknown) => ({ type, props: { style, children } });

const plate = (top: number, fill: string, stroke: string) =>
  h('div', { position: 'absolute', left: 0, top, width: 220, height: 128, display: 'flex' }, {
    type: 'svg',
    props: { width: 220, height: 128, viewBox: '0 0 220 128', children: { type: 'path', props: { d: 'M4 64 110 4 216 64 110 124Z', fill, stroke, strokeWidth: 3, strokeLinejoin: 'round' } } },
  });

export const GET: APIRoute = async ({ props }) => {
  const { card } = props as { card: Card };
  const long = card.title.length + (card.serif?.length ?? 0) > 60;
  const size = card.photo ? 60 : long ? 56 : 74;
  const tree = h('div', { width: 1200, height: 630, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '64px 72px', background: '#f3f5fa', fontFamily: 'Schibsted Grotesk', color: '#0b0b0f', position: 'relative' }, [
    card.photo && AVATAR
      ? h('div', { position: 'absolute', right: 72, top: 118, width: 300, height: 300, display: 'flex', borderRadius: 150, overflow: 'hidden', border: '6px solid #ffffff', boxShadow: '0 30px 60px -30px rgba(20,30,80,0.45)' }, [
          { type: 'img', props: { src: AVATAR, width: 300, height: 300, style: { width: 300, height: 300, objectFit: 'cover' } } },
        ])
      : h('div', { position: 'absolute', right: 76, top: 150, width: 220, height: 280, display: 'flex' }, [
          plate(150, 'rgba(255,255,255,0)', 'rgba(11,11,15,0.22)'),
          plate(75, '#ffffff', 'rgba(11,11,15,0.45)'),
          plate(0, '#2f5bff', '#2f5bff'),
        ]),
    h('div', { display: 'flex', alignItems: 'center', gap: 14, fontSize: 26, fontWeight: 700, letterSpacing: '-0.02em' }, [
      h('div', { width: 14, height: 14, borderRadius: 7, background: '#2f5bff' }),
      SITE.name,
    ]),
    h('div', { display: 'flex', flexDirection: 'column', maxWidth: card.photo ? 680 : 820 }, [
      h('div', { display: 'flex', fontFamily: 'Geist Mono', fontSize: 20, color: '#2f5bff', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 22 }, card.eyebrow),
      h('div', { display: 'flex', fontSize: size, fontWeight: 700, lineHeight: 1.04, letterSpacing: '-0.045em' }, card.title),
      ...(card.serif ? [h('div', { display: 'flex', fontFamily: 'Newsreader', fontStyle: 'italic', fontWeight: 400, fontSize: size, lineHeight: 1.1, color: '#2f5bff', letterSpacing: '-0.02em' }, card.serif)] : []),
    ]),
    h('div', { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderTop: '2px solid #0b0b0f', paddingTop: 20, fontSize: 22, color: '#4a4f63' }, [
      h('div', { display: 'flex', maxWidth: 860 }, card.foot ?? SITE.tagline),
      h('div', { display: 'flex', fontFamily: 'Geist Mono', fontSize: 18 }, 'mohangowdat.com'),
    ]),
  ]);
  const svg = await satori(tree as never, { width: 1200, height: 630, fonts: FONTS });
  const png = new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
