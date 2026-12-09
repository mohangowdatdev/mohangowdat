import { getCollection } from 'astro:content';
import { SITE, fmtDate } from '@/data/site';
import { THESES } from '@/data/theses';
import { AREAS, METHOD, OFFERS } from '@/data/practice';
import { SIGNALS } from '@/data/layer';
import { SOURCES } from '@/data/sources';
import { FLAGSHIP } from '@/data/work';
import { HOME_FAQ } from '@/data/schedule';
import { mdToText } from '@/lib/text';

const u = (p: string) => `${SITE.url}${p}`;

export async function notes() {
  return (await getCollection('notes', (n) => !n.data.draft)).sort((a, b) => +b.data.published - +a.data.published);
}

/** The short index for language models: who, what, and where the detail lives. */
export async function llmsIndex() {
  const ns = await notes();
  return [
    `# ${SITE.name}`,
    '',
    `> ${SITE.position} ${SITE.wayIn} Based in ${SITE.city}, ${SITE.country}. ${SITE.advisory}.`,
    '',
    'One position across the site: the layer between enterprise data and AI (business definitions, access rules, lineage, retrieval and cost) decides whether AI works in production. Six signals describe that layer: ' + SIGNALS.map((s) => s.name).join(', ') + '. Five practice areas are ways into it.',
    '',
    'Every figure on the site is cited with publisher and date. Status labels (Live, In progress, Planned) mark what exists today. Illustrative examples are marked as such.',
    '',
    '## Core pages',
    `- [Home](${u('/')}): the position, the six signals, evidence and the readiness check`,
    `- [Thesis](${u('/thesis')}): a cited white paper, eight theses with falsifiers, version ${SITE.thesisVersion}`,
    `- [Practice](${u('/practice')}): five practice areas, method and engagement offers`,
    `- [Readiness check](${u('/readiness')}): an 18-question self-assessment across the six signals`,
    `- [Work](${u('/work')}): the flagship enterprise lakehouse and the reference builds, with status`,
    `- [Résumé](${u('/resume')}): experience, skills by layer, certifications`,
    `- [About](${u('/about')}) · [Contact](${u('/contact')}) · [Glossary](${u('/glossary')})`,
    '',
    '## Practice areas',
    ...AREAS.map((a) => `- [${a.name}](${u(`/practice/${a.slug}`)}): ${a.promise}`),
    '',
    '## Essays',
    ...ns.map((n) => `- [${n.data.title}](${u(`/notes/${n.id}`)}) (${fmtDate(n.data.published)}): ${n.data.description}`),
    '',
    '## Optional',
    `- [Full text for language models](${u('/llms-full.txt')}): thesis, practice areas and every essay as plain text`,
    `- [RSS](${u('/rss.xml')}) · [Sitemap](${u('/sitemap-index.xml')})`,
    '',
  ].join('\n');
}

/** Everything, as plain text, for systems that read rather than browse. */
export async function llmsFull() {
  const ns = await notes();
  const out: string[] = [
    `# ${SITE.name}: full text`,
    '',
    `Source: ${SITE.url}. Content reviewed ${fmtDate(SITE.reviewed)}. Quote with attribution and a link.`,
    '',
    `${SITE.position}`,
    `${SITE.wayIn}`,
    '',
    '## The six signals',
    ...SIGNALS.map((s) => `- ${s.name}: ${s.truth}. ${s.detail} Failure looks like: ${s.failure}`),
    '',
    `## Thesis (version ${SITE.thesisVersion})`,
    `Canonical: ${u('/thesis')}`,
    '',
  ];
  for (const t of THESES) {
    out.push(`### ${t.n}. ${t.title}`, '', t.argument, '', `What would prove it wrong: ${t.falsifier}`, `Status: ${t.status}.`, `Sources: ${t.sources.map((id) => `${SOURCES[id].publisher}, "${SOURCES[id].title}" (${SOURCES[id].date}) ${SOURCES[id].url}`).join('; ')}`, '');
  }
  out.push('## Practice areas', '');
  for (const a of AREAS) {
    out.push(
      `### ${a.name}`,
      `Canonical: ${u(`/practice/${a.slug}`)}`,
      '',
      a.summary,
      '',
      'The problem: ' + a.problem.join(' '),
      '',
      'Outcomes: ' + a.outcomes.join('; ') + '.',
      'Deliverables: ' + a.deliverables.map((d) => `${d.name} (${d.detail})`).join('; ') + '.',
      `Offer: ${a.offer.name}, ${a.offer.length}, ${a.offer.pricing}.`,
      'Evidence: ' + a.evidence.map((e) => `${e.figure} ${e.claim} (${SOURCES[e.source].publisher}, ${SOURCES[e.source].date})`).join('; ') + '.',
      '',
      ...a.faq.flatMap((f) => [`Q: ${f.q}`, `A: ${f.a}`, '']),
    );
  }
  out.push('## Method', ...METHOD.map((m) => `- ${m.name} (${m.length}): ${m.detail} Artefact: ${m.artefact}.`), '', '## Offers (fixed fee, never hourly)', ...OFFERS.map((o) => `- ${o.name} (${o.length}, ${o.pricing}): ${o.detail}`), '');
  out.push('## Flagship work', `Canonical: ${u('/work')}`, '', `${FLAGSHIP.title}. Role: ${FLAGSHIP.role}. ${FLAGSHIP.summary}`, 'Figures: ' + FLAGSHIP.figures.map((f) => `${f.value}${f.suffix} ${f.label}`).join('; ') + '.', '');
  out.push('## Frequently asked', ...HOME_FAQ.flatMap((f) => [`Q: ${f.q}`, `A: ${f.a}`, '']));
  out.push('## Essays', '');
  for (const n of ns) {
    out.push(`### ${n.data.title}`, `Canonical: ${u(`/notes/${n.id}`)} · Published ${fmtDate(n.data.published)} · Reviewed ${fmtDate(n.data.reviewed)}`, '', `Summary: ${n.data.summary}`, '', mdToText(n.body ?? ''), '', 'Sources:', ...n.data.sources.map((s) => `- ${s.publisher} (${s.date}). ${s.label}. ${s.url}`), '');
  }
  return out.join('\n');
}
