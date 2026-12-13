/**
 * The AI-readiness check: 18 questions, three per signal, each answered on a 0–3 scale.
 * Pure functions only, so the scoring is testable (tests/readiness.test.ts) and runs the
 * same in the browser. Nothing a visitor answers leaves their browser.
 */
export type Signal = 'quality' | 'lineage' | 'definitions' | 'access' | 'cost' | 'evidence';

export type Question = { id: string; signal: Signal; text: string; options: [string, string, string, string] };

export const SIGNAL_NAMES: Record<Signal, string> = {
  quality: 'Quality',
  lineage: 'Lineage',
  definitions: 'Definitions',
  access: 'Access',
  cost: 'Cost',
  evidence: 'Evidence',
};

export const SIGNAL_AREA: Record<Signal, { slug: string; name: string }> = {
  quality: { slug: 'ai-ready-data', name: 'AI-ready data foundations' },
  lineage: { slug: 'ai-ready-data', name: 'AI-ready data foundations' },
  definitions: { slug: 'context-layer', name: 'Context layers for AI agents' },
  access: { slug: 'context-layer', name: 'Context layers for AI agents' },
  cost: { slug: 'data-ai-cost-control', name: 'Data and AI cost control' },
  evidence: { slug: 'ai-governance', name: 'AI governance engineering' },
};

/** The essay to read first for each signal (slug in src/content/notes). */
export const SIGNAL_NOTE: Record<Signal, string> = {
  quality: 'your-ai-project-didnt-stall-at-the-model',
  lineage: 'metadata-driven-pipelines',
  definitions: 'what-a-semantic-layer-is',
  access: 'agents-fail-on-context',
  cost: 'every-ai-dollar-needs-a-cost-owner',
  evidence: 'eu-ai-act-for-data-teams',
};

export const QUESTIONS: Question[] = [
  { id: 'q1', signal: 'quality', text: 'How is data quality checked before it reaches a report or an AI system?', options: ['Someone notices when a dashboard looks wrong', 'Ad hoc checks on a few critical tables', 'Automated tests on most pipelines', 'Contracts and tests at every layer, failing loudly with an owner alerted'] },
  { id: 'q2', signal: 'quality', text: 'How are new data sources added?', options: ['A new hand-built pipeline each time', 'Copy and adapt an existing pipeline', 'A shared pattern with some per-source code', 'A metadata-driven framework: configuration, not code'] },
  { id: 'q3', signal: 'quality', text: 'Do you know how fresh each critical table is right now?', options: ['No', 'For a few tables, if we look', 'Monitored for most critical tables', 'Freshness is monitored and alerting for everything consumers depend on'] },
  { id: 'q4', signal: 'lineage', text: 'When two reports disagree, how long does it take to find out why?', options: ['Days, and sometimes never', 'A day or so of digging', 'Hours, using documentation', 'Minutes, from recorded lineage'] },
  { id: 'q5', signal: 'lineage', text: 'Can raw data be replayed to rebuild any downstream table?', options: ['No, sources are overwritten', 'For some sources', 'For most sources', 'Yes: raw is append-only and every layer can be rebuilt'] },
  { id: 'q6', signal: 'lineage', text: 'Is lineage recorded from source systems to reports?', options: ['No', 'In people’s heads and some diagrams', 'In a catalogue for part of the estate', 'Column-level, captured automatically, end to end'] },
  { id: 'q7', signal: 'definitions', text: 'How many definitions of your most important metric (say, gross margin) exist?', options: ['Nobody knows', 'Several, by team', 'One official, with variants in use', 'One, written down, owned and versioned'] },
  { id: 'q8', signal: 'definitions', text: 'Do dashboards and AI tools read from the same governed semantic model?', options: ['There is no semantic model', 'Each report has its own model', 'A shared model for some reports', 'Yes: one governed model for dashboards, Copilot and agents'] },
  { id: 'q9', signal: 'definitions', text: 'Are core entities (customer, product, region) conformed across datasets?', options: ['No, each system has its own', 'Partly, with manual mapping', 'Mostly, with known exceptions', 'Yes: same keys, spelling and meaning everywhere'] },
  { id: 'q10', signal: 'access', text: 'If an AI assistant answers a question, does it respect the asker’s data permissions?', options: ['We have not considered it', 'It uses a service account with broad access', 'Partly, for some sources', 'Yes: agents inherit the asker’s row- and column-level rules'] },
  { id: 'q11', signal: 'access', text: 'How is access to sensitive data granted and reviewed?', options: ['By request, never reviewed', 'By request, reviewed occasionally', 'Role-based, reviewed annually', 'Role-based, enforced in every engine, reviewed on a schedule'] },
  { id: 'q12', signal: 'access', text: 'How do agents or LLM applications reach enterprise data?', options: ['Direct access to raw tables or exports', 'Copies made for each AI project', 'Through curated datasets', 'Through governed interfaces (semantic models, MCP servers) over governed metrics'] },
  { id: 'q13', signal: 'cost', text: 'Can you attribute data platform spend to teams or products?', options: ['No, it is one bill', 'Roughly, by subscription or workspace', 'Mostly, with tagging gaps', 'Yes, daily, to teams and outcomes'] },
  { id: 'q14', signal: 'cost', text: 'Is LLM and AI spend tracked with an owner per use case?', options: ['It is on someone’s credit card', 'Tracked as one line', 'Tracked per project', 'Metered per use case, with budgets and limits'] },
  { id: 'q15', signal: 'cost', text: 'When did you last remove waste (idle compute, oversized warehouses, redundant jobs)?', options: ['Never deliberately', 'After a bill shock', 'In a periodic review', 'Continuously, with guardrails that prevent it'] },
  { id: 'q16', signal: 'evidence', text: 'If an auditor asked for evidence of how an AI system’s data is governed, what would you show?', options: ['Nothing yet', 'A policy document', 'Some logs and documentation, gathered by hand', 'Generated evidence: lineage, access logs and control results'] },
  { id: 'q17', signal: 'evidence', text: 'Do you know which of your AI systems may fall under EU AI Act high-risk obligations?', options: ['No', 'We think none, but have not checked', 'We have a list, not yet mapped to obligations', 'Yes, mapped to obligations with owners and dates'] },
  { id: 'q18', signal: 'evidence', text: 'Are data access and changes logged and retained in a queryable form?', options: ['No', 'Logged, but not retained or searchable', 'Retained for some systems', 'Retained, queryable and tied to identities everywhere'] },
];

export type Answers = Record<string, number>;

export type Result = {
  overall: number;
  band: { name: 'Exposed' | 'Fragile' | 'Workable' | 'Ready'; summary: string };
  signals: { signal: Signal; name: string; score: number }[];
  weakest: Signal[];
  answered: number;
};

const BANDS: [number, Result['band']][] = [
  [80, { name: 'Ready', summary: 'The layer is in good shape. AI work can scale on it; the job is keeping it that way as usage grows.' }],
  [55, { name: 'Workable', summary: 'Pilots will work. Production at scale will expose the weakest signals below; fix those before the rollout, not after.' }],
  [30, { name: 'Fragile', summary: 'AI built on this layer will impress in a demo and stall in production. The weakest signals are where it will break.' }],
  [0, { name: 'Exposed', summary: 'AI on this layer is a risk: wrong answers, leaked access or unowned cost. Start with a diagnostic before any rollout.' }],
];

export function bandFor(score: number): Result['band'] {
  return BANDS.find(([min]) => score >= min)![1];
}

/** Score answers. Unanswered questions count as 0. Scores are 0–100. */
export function score(answers: Answers): Result {
  const signals = (Object.keys(SIGNAL_NAMES) as Signal[]).map((signal) => {
    const qs = QUESTIONS.filter((q) => q.signal === signal);
    const total = qs.reduce((sum, q) => sum + clampAnswer(answers[q.id]), 0);
    return { signal, name: SIGNAL_NAMES[signal], score: Math.round((total / (qs.length * 3)) * 100) };
  });
  const overall = Math.round(signals.reduce((s, x) => s + x.score, 0) / signals.length);
  const sorted = [...signals].sort((a, b) => a.score - b.score);
  const weakest = sorted.filter((s) => s.score < 67).slice(0, 3).map((s) => s.signal);
  const answered = QUESTIONS.filter((q) => answers[q.id] !== undefined).length;
  return { overall, band: bandFor(overall), signals, weakest, answered };
}

function clampAnswer(v: number | undefined): number {
  if (typeof v !== 'number' || Number.isNaN(v)) return 0;
  return Math.max(0, Math.min(3, Math.round(v)));
}

/** First moves for the 90-day plan, per weak signal. */
export const FIRST_MOVES: Record<Signal, string[]> = {
  quality: ['Add tests and freshness checks to the ten tables your executives look at most.', 'Move new sources onto one metadata-driven pattern instead of another hand-built pipeline.'],
  lineage: ['Make raw landing append-only so every downstream table can be rebuilt.', 'Turn on automated lineage capture in your catalogue and close the gaps on critical reports.'],
  definitions: ['Write down one definition, one owner and one version for your top twenty metrics.', 'Point dashboards and Copilot at the same governed semantic model.'],
  access: ['Stop giving AI tools service accounts with broad access; pass the asker’s identity through.', 'Expose governed metrics to agents through a semantic model or MCP server, not raw tables.'],
  cost: ['Tag or attribute every workspace, cluster and warehouse to a team this month.', 'Put AI and token spend under budgets and limits per use case.'],
  evidence: ['List your AI systems and check each against EU AI Act high-risk categories.', 'Retain access and change logs in a queryable store tied to identities.'],
};

/** Encode answers compactly for a shareable URL hash: 18 digits, one per question. */
export const encode = (a: Answers) => QUESTIONS.map((q) => (a[q.id] === undefined ? '-' : String(clampAnswer(a[q.id])))).join('');
export const decode = (s: string): Answers => {
  const out: Answers = {};
  QUESTIONS.forEach((q, i) => {
    const c = s[i];
    if (c && /[0-3]/.test(c)) out[q.id] = Number(c);
  });
  return out;
};
