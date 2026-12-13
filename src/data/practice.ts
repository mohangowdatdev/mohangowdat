import type { SignalKey } from './layer';
import type { SourceId } from './sources';

export type Area = {
  n: string;
  slug: string;
  name: string;
  short: string;
  /** One sentence: what this area makes true. */
  promise: string;
  signals: SignalKey[];
  role: 'Core' | 'Way in' | 'Expansion';
  summary: string;
  problem: string[];
  triggers: string[];
  outcomes: string[];
  deliverables: { name: string; detail: string }[];
  offer: { name: string; length: string; pricing: string };
  platforms: string[];
  evidence: { figure: string; claim: string; source: SourceId }[];
  theses: number[];
  faq: { q: string; a: string }[];
  seo: { title: string; description: string };
};

export const AREAS: Area[] = [
  {
    n: '01',
    slug: 'ai-ready-data',
    name: 'AI-ready data foundations',
    short: 'Foundations',
    promise: 'The numbers are right, and every one of them can be traced.',
    signals: ['quality', 'lineage'],
    role: 'Way in',
    summary:
      'Platform modernisation onto Microsoft Fabric, Databricks or Snowflake, with metadata-driven pipelines, medallion architecture, data contracts and quality checks built in from the first table.',
    problem: [
      'Most enterprise estates were built for reports, not for machines that read everything at once. Pipelines were written by hand, one per source, by people who have since moved on. Quality is checked by whoever notices the dashboard looks wrong.',
      'That is survivable when a human reads the output. It is not survivable when an agent does. AI reads your data literally, at scale, and repeats its mistakes with confidence.',
      'A foundation is AI-ready when its numbers are tested before anyone sees them, when every figure can be traced to its source, and when a small team can run it without heroics.',
    ],
    triggers: [
      'A Synapse decision is looming and nobody wants to own it',
      'Two reports disagree on the same number',
      'Each new source takes weeks and a new pipeline',
      'An AI pilot needs data the platform cannot serve',
    ],
    outcomes: [
      'A metadata-driven framework: one pipeline pattern, configured per source',
      'Bronze, silver and gold layers on Delta or Iceberg, replayable end to end',
      'Data contracts and tests that fail loudly before a report or an agent sees bad data',
      'CI/CD and environment promotion that a team of two can run',
      'A migration plan by workload: move, rebuild, retire or keep',
    ],
    deliverables: [
      { name: 'Estate assessment', detail: 'Every pipeline, table and report inventoried and scored for migration effort and business value.' },
      { name: 'Target architecture', detail: 'Medallion layers, storage format, engines and environments, written down with the reasoning.' },
      { name: 'Ingestion framework', detail: 'Metadata-driven pipelines with per-source configuration, logging and replay.' },
      { name: 'Quality gates', detail: 'Contracts and tests at every layer boundary, with alerts routed to an owner.' },
      { name: 'Runbook and handover', detail: 'How the team operates, extends and recovers it, tested with the team doing the work.' },
    ],
    offer: { name: 'Platform modernisation', length: '8 to 12 weeks', pricing: 'Fixed price per phase, scoped from the diagnostic' },
    platforms: ['Microsoft Fabric', 'Databricks', 'Azure Data Factory', 'Synapse', 'Delta Lake', 'Apache Iceberg', 'Snowflake', 'dbt'],
    evidence: [
      { figure: '60%', claim: 'of AI projects without AI-ready data will be abandoned through 2026.', source: 'gartner-ai-ready-data' },
      { figure: '40,000+', claim: 'paid Microsoft Fabric customers, growing more than 60% a year.', source: 'futurum-msft-q4' },
    ],
    theses: [1, 3, 4, 8],
    faq: [
      {
        q: 'What does AI-ready data mean?',
        a: 'Data is AI-ready when it is correct, current, traceable to its source, defined once and governed by access rules that an AI system respects. In practice that means tested pipelines, lineage, a semantic layer and access controls, not just a data lake.',
      },
      {
        q: 'Should we migrate from Azure Synapse to Microsoft Fabric?',
        a: 'Microsoft has not announced a retirement date for Synapse, but its direction is Fabric. Treat it as a decision made workload by workload: move what Fabric does better, rebuild what was fragile anyway, retire what nobody uses, and keep what works until there is a reason to move.',
      },
      {
        q: 'Why metadata-driven pipelines?',
        a: 'Because a small team cannot maintain a hand-built pipeline per source. One tested pattern, configured per source, means adding a source is a configuration change, not a project.',
      },
    ],
    seo: {
      title: 'AI-ready data foundations: Fabric, Databricks and Snowflake modernisation',
      description:
        'Platform modernisation for AI: Synapse to Fabric decisions, metadata-driven pipelines, medallion lakehouse architecture, data contracts and quality gates.',
    },
  },
  {
    n: '02',
    slug: 'context-layer',
    name: 'Context layers for AI agents',
    short: 'Context',
    promise: 'Every metric means one thing, and agents see only what the asker may see.',
    signals: ['definitions', 'access'],
    role: 'Core',
    summary:
      'Semantic models, governed metrics and entities, retrieval over enterprise data, and agent access through the Model Context Protocol, so Copilot and agents answer from the same truth as the board pack.',
    problem: [
      'An agent asked for gross margin will search for anything called margin, pick a table, join it to whatever looks like a region, and return a number. Without a context layer it has no way to know which definition Finance signed off, which spelling of EMEA is conformed, or whether the person asking may see the answer.',
      'Copilot and agents do not fail on reasoning. They fail on context. The fix is not a better prompt; it is a layer that tells every consumer, human or machine, what the business means.',
      'A context layer holds one written definition per metric with an owner and a version, conformed entities, access rules that agents inherit, and the lineage behind every answer.',
    ],
    triggers: [
      'A Copilot or agent rollout stalled after the demo',
      'Users stopped trusting the AI answers within weeks',
      'Every team has its own definition of the same KPI',
      'Security will not approve agent access to the warehouse',
    ],
    outcomes: [
      'A governed semantic model: metrics, entities and hierarchies with owners and versions',
      'Access rules applied the same way to dashboards, Copilot and agents',
      'Agent access to enterprise data through MCP servers over governed metrics, not raw tables',
      'An evaluation suite that tests agent answers against known-good figures',
      'Lineage attached to every answer an agent gives',
    ],
    deliverables: [
      { name: 'Metric and entity catalogue', detail: 'Every business term the agents will touch, with one definition, an owner and a version.' },
      { name: 'Semantic model', detail: 'Built in Power BI and Fabric, Unity Catalog metrics or dbt, depending on the estate.' },
      { name: 'Agent access layer', detail: 'MCP servers and Fabric data agents that query governed metrics and respect row-level security.' },
      { name: 'Evaluation harness', detail: 'Golden questions with expected answers, run on every change, so drift is caught before users see it.' },
      { name: 'Operating model', detail: 'Who changes a definition, how it is reviewed, and how consumers find out.' },
    ],
    offer: { name: 'Context layer build', length: '6 to 10 weeks', pricing: 'Fixed price per phase' },
    platforms: ['Power BI semantic models', 'Microsoft Fabric', 'Unity Catalog', 'dbt metrics', 'Model Context Protocol', 'Azure AI Foundry', 'Vector search'],
    evidence: [
      { figure: '59%', claim: 'of enterprises with $100M+ revenue are directing new budget to semantic layers.', source: 'futurum-semantic' },
      { figure: '40%+', claim: 'of agentic AI projects will be cancelled by the end of 2027.', source: 'gartner-agentic-cancel' },
    ],
    theses: [2, 5],
    faq: [
      {
        q: 'What is a context layer?',
        a: 'A context layer is the governed layer between enterprise data and the AI that uses it. It holds business definitions (metrics and entities), access rules, and lineage, so every consumer, from a dashboard to an agent, gets the same answer to the same question and only sees what it is allowed to see.',
      },
      {
        q: 'How is a context layer different from a semantic layer?',
        a: 'A semantic layer defines metrics and entities for analytics tools. A context layer is the semantic layer plus what AI systems need on top: access rules agents inherit, retrieval over documents and records, tool interfaces such as MCP, and evaluations that prove the answers are right.',
      },
      {
        q: 'Why do AI agents give wrong answers on enterprise data?',
        a: 'Usually not because the model reasons badly, but because it was given ambiguous context: several tables with similar names, unconformed entities, stale data and no definitions. The agent picks one confidently. Governed definitions and access rules remove the ambiguity.',
      },
      {
        q: 'Should we fix our semantic model before rolling out Copilot?',
        a: 'Yes. Copilot reads Power BI and Fabric semantic models, so weak or duplicated definitions become visible to every user at once. Fixing definitions first is cheaper than rebuilding trust after a failed rollout.',
      },
    ],
    seo: {
      title: 'Context layers for AI agents: semantic models, governed metrics and MCP',
      description:
        'Why Copilot and AI agents fail on enterprise data, and how a context layer of governed metrics, entities, access rules and MCP fixes it.',
    },
  },
  {
    n: '03',
    slug: 'data-ai-cost-control',
    name: 'Data and AI cost control',
    short: 'Cost',
    promise: 'Every dollar of data and AI spend has an owner.',
    signals: ['cost'],
    role: 'Core',
    summary:
      'Databricks DBUs, Snowflake credits, Fabric capacity and LLM tokens attributed to teams and outcomes, then the waste removed and guardrails put in place, so the savings fund the next phase of AI.',
    problem: [
      'Data and AI spend has a habit of arriving as one number: the platform bill. Nobody owns it, so nobody can defend it, and unowned spend is the first budget to be cut.',
      'AI adds a new line that grows faster than the rest. Tokens, vector search and agent runs scale with usage, not headcount, and they rarely carry a cost centre.',
      'Cost control is the easiest AI work to justify, because the savings pay for it. It starts with attribution: you cannot cut what you cannot see.',
    ],
    triggers: [
      'The data or AI bill jumped and nobody can say why',
      'Finance wants AI to fund itself',
      'Idle clusters, oversized warehouses or runaway jobs',
      'LLM spend appears on a credit card, not a budget',
    ],
    outcomes: [
      'Spend attributed to teams, products and outcomes, refreshed daily',
      'A single cost model across DBUs, credits, capacity units and tokens',
      'Waste removed: idle compute, oversized warehouses, redundant pipelines',
      'Budgets, alerts and guardrails that stop surprises before the invoice',
      'A savings figure Finance can verify',
    ],
    deliverables: [
      { name: 'Cost attribution model', detail: 'Tags, system tables and usage views joined to an org model, in the FOCUS billing format where it fits.' },
      { name: 'Waste report', detail: 'Every finding sized, ranked and assigned, with the change that removes it.' },
      { name: 'Workload tuning', detail: 'Cluster policies, warehouse sizing, job schedules and query fixes for the biggest spenders.' },
      { name: 'Guardrails', detail: 'Budgets, quotas and alerts per team, including token limits for AI workloads.' },
      { name: 'Cost dashboard', detail: 'One page per team: spend, trend, unit cost and owner.' },
    ],
    offer: { name: 'Cost control sprint', length: '4 to 6 weeks', pricing: 'Fixed fee, or a share of verified savings' },
    platforms: ['Databricks system tables', 'Snowflake usage views', 'Microsoft Fabric capacity metrics', 'Azure Cost Management', 'FOCUS', 'LLM usage APIs'],
    evidence: [
      { figure: '98%', claim: 'of FinOps teams now manage AI spend, up from 31% two years earlier.', source: 'lf-finops-2026' },
      { figure: '58%', claim: 'name AI cost management as the most desired FinOps skillset, the top answer.', source: 'finops-2026' },
    ],
    theses: [6],
    faq: [
      {
        q: 'How do you control Databricks and Snowflake costs?',
        a: 'Start with attribution: join system tables or usage views to an ownership model so every DBU and credit has a team and a purpose. Then remove waste (idle clusters, oversized warehouses, redundant jobs), tune the biggest workloads, and add budgets and alerts per team.',
      },
      {
        q: 'How do you manage LLM token costs?',
        a: 'Treat tokens like any other metered resource: tag every call with a team and use case, set budgets and rate limits, cache repeated prompts, route simple tasks to smaller models, and report cost per outcome rather than cost per month.',
      },
      {
        q: 'What is FinOps for data and AI?',
        a: 'FinOps for data and AI applies cloud financial management to data platforms and AI workloads: attributing spend to owners, optimising usage, and making cost a design input. The State of FinOps 2026 found 98% of FinOps teams now manage AI spend.',
      },
    ],
    seo: {
      title: 'Data and AI cost control: Databricks, Snowflake, Fabric and LLM spend',
      description:
        'FinOps for data and AI: attribute Databricks DBUs, Snowflake credits, Fabric capacity and LLM tokens to owners, remove waste and add guardrails.',
    },
  },
  {
    n: '04',
    slug: 'ai-governance',
    name: 'AI governance engineering',
    short: 'Governance',
    promise: 'An auditor can check every answer: lineage, access and evidence exist as artefacts.',
    signals: ['evidence', 'lineage', 'access'],
    role: 'Expansion',
    summary:
      'Lineage, access control and audit evidence for AI systems and agents, mapped to EU AI Act obligations, built as engineering artefacts rather than policy documents.',
    problem: [
      'Governance is usually written as policy and stored as a PDF. Regulators and auditors will not ask for the PDF. They will ask for the lineage behind a decision, the access log for a dataset, and the evidence that a control ran.',
      'The EU AI Act puts data governance for high-risk systems on a fixed date. Obligations under Annex III apply from 2 December 2027, and Annex I obligations follow in August 2028.',
      'Evidence that already exists is cheap. Evidence reconstructed in the month before an audit is expensive and unconvincing.',
    ],
    triggers: [
      'An EU AI Act deadline applies to a system you run',
      'An auditor asked for lineage and nobody could produce it',
      'Agents are going live and security wants controls first',
      'Data access is granted by email and never reviewed',
    ],
    outcomes: [
      'Column-level lineage from source to report and agent answer',
      'Access policies defined once and enforced in every engine',
      'Audit logs retained, queryable and tied to identities',
      'An evidence pack mapped to the obligations that apply to you',
      'Controls tested continuously, not annually',
    ],
    deliverables: [
      { name: 'Obligation map', detail: 'Which systems are in scope, which obligations apply, and what evidence each one needs.' },
      { name: 'Lineage and catalogue', detail: 'Microsoft Purview or Unity Catalog lineage, with gaps closed and owners assigned.' },
      { name: 'Access model', detail: 'Roles, row- and column-level rules, and a review process that actually runs.' },
      { name: 'Evidence kit', detail: 'Templates and automated exports for documentation, logs and control results.' },
      { name: 'Control tests', detail: 'Automated checks that prove controls still work, run on a schedule.' },
    ],
    offer: { name: 'Governance evidence pack', length: '4 to 8 weeks', pricing: 'Fixed fee' },
    platforms: ['Microsoft Purview', 'Unity Catalog', 'Microsoft Entra ID', 'Azure Monitor', 'OpenLineage'],
    evidence: [
      { figure: '2 Dec 2027', claim: 'EU AI Act high-risk obligations under Annex III apply, after the AI Omnibus delay.', source: 'eu-ai-omnibus-2026' },
      { figure: '2 Aug 2028', claim: 'Annex I high-risk obligations follow.', source: 'eu-ai-omnibus-2026' },
    ],
    theses: [7],
    faq: [
      {
        q: 'When do EU AI Act high-risk obligations apply?',
        a: 'After the AI Omnibus delay, high-risk obligations under Annex III apply from 2 December 2027 and those under Annex I from August 2028. Prohibitions, general-purpose AI rules and transparency duties are already in force or proceed on their original schedule.',
      },
      {
        q: 'What does the EU AI Act require from data teams?',
        a: 'For high-risk systems, data governance: documented, relevant and representative training and input data, record-keeping and logs, traceability, and human oversight. In engineering terms that means lineage, access logs, documentation and controls you can show on request.',
      },
      {
        q: 'Is governance a policy problem or an engineering problem?',
        a: 'Both, but the part auditors test is engineering: lineage that exists, access that is enforced, logs that are kept. Policies describe intent; artefacts prove it.',
      },
    ],
    seo: {
      title: 'AI governance engineering: lineage, access control and EU AI Act evidence',
      description:
        'EU AI Act data governance as engineering: lineage, access control and audit evidence for AI systems, ahead of the December 2027 and August 2028 deadlines.',
    },
  },
  {
    n: '05',
    slug: 'fractional-data-leadership',
    name: 'Fractional data leadership',
    short: 'Leadership',
    promise: 'Someone owns the architecture, and the decisions are written down.',
    signals: ['quality', 'lineage', 'definitions', 'access', 'cost', 'evidence'],
    role: 'Core',
    summary:
      'Architecture reviews, hiring support and delivery oversight for data teams of two to ten people who have no dedicated platform architect, on a monthly retainer.',
    problem: [
      'Small data teams are usually strong at delivery and short of one thing: someone whose job is the whole architecture. Decisions get made in pull requests, by whoever is online, and nobody writes down why.',
      'A full-time principal architect is hard to hire and often more than a team of five needs. A few days a month of senior judgement, applied at the right moments, usually is not.',
      'Fractional leadership covers the six signals across the whole estate: it is the layer, owned.',
    ],
    triggers: [
      'Two to ten data people and nobody owns the architecture',
      'A key engineer left and took the design with them',
      'Hiring data engineers without a way to assess them',
      'Delivery dates slip and nobody can say why',
    ],
    outcomes: [
      'Architecture decisions recorded with context, options and consequences',
      'A review rhythm for designs, pull requests and incidents',
      'Hiring rubrics and interview loops that predict performance',
      'Delivery that holds its dates, with risks raised early',
      'A roadmap the CFO and CTO both understand',
    ],
    deliverables: [
      { name: 'Architecture decision records', detail: 'The decisions that matter, written down with the reasoning, so they survive staff changes.' },
      { name: 'Monthly review', detail: 'Platform health, cost, risks and roadmap, in one page for leadership.' },
      { name: 'Hiring support', detail: 'Role definitions, rubrics, take-home reviews and final-round interviews.' },
      { name: 'Delivery oversight', detail: 'Sprint and release reviews, with an outside view on scope and risk.' },
    ],
    offer: { name: 'Fractional data lead', length: 'Monthly', pricing: 'Retainer' },
    platforms: ['Any of the above', 'Azure DevOps', 'GitHub', 'Scrum'],
    evidence: [
      { figure: '$746B', claim: 'forecast AI services spending in 2027, up from $576B in 2026.', source: 'gartner-ai-spend-2026' },
      { figure: '4', claim: 'service lines AI consulting has split into: strategy, implementation, governance and operations.', source: 'technow-consulting' },
    ],
    theses: [1, 4],
    faq: [
      {
        q: 'What is a fractional data lead?',
        a: 'A senior data architect or head of data who works with your team a few days a month on a retainer: reviewing architecture, guiding hiring, overseeing delivery and writing down decisions, without the cost of a full-time hire.',
      },
      {
        q: 'When does a data team need a fractional lead?',
        a: 'Typically when there are two to ten data people, no dedicated platform architect, and decisions are being made ad hoc in pull requests. Also during a migration, a first AI rollout, or after a key engineer leaves.',
      },
    ],
    seo: {
      title: 'Fractional data leadership: architecture, hiring and delivery oversight',
      description:
        'A fractional data lead for teams of two to ten: architecture decision records, reviews, hiring rubrics and delivery oversight on a monthly retainer.',
    },
  },
];

export const area = (slug: string) => AREAS.find((a) => a.slug === slug)!;

/** Diagnose, design, build, hand over. Every engagement starts with the diagnostic. */
export const METHOD = [
  {
    n: '01',
    name: 'Diagnose',
    length: '2 weeks',
    detail: 'A scored review of the six signals: quality, lineage, definitions, access, cost and evidence. A risk register and a 90-day plan.',
    artefact: 'Readiness scorecard and 90-day plan',
  },
  {
    n: '02',
    name: 'Design',
    length: '1 to 3 weeks',
    detail: 'Target architecture, decisions written down with their trade-offs, and a phased scope with a fixed price per phase.',
    artefact: 'Architecture decision records',
  },
  {
    n: '03',
    name: 'Build',
    length: '4 to 12 weeks',
    detail: 'Built in your environment, in your repositories, with your team in the pull requests. Public patterns, private data.',
    artefact: 'Working platform, tests and CI',
  },
  {
    n: '04',
    name: 'Hand over',
    length: '1 to 2 weeks',
    detail: 'Runbooks, training and a final review. The measure of success is that you do not need me for the next change.',
    artefact: 'Runbook and handover review',
  },
];

export const OFFERS = [
  { n: '1', name: 'AI-readiness diagnostic', length: '2 weeks', detail: 'Scored review of the six signals, risk register and 90-day plan. Every engagement starts here.', pricing: 'Fixed fee' },
  { n: '2', name: 'Platform modernisation', length: '8–12 weeks', detail: 'Synapse and hand-built pipelines moved to Fabric, Databricks or Snowflake, with a metadata-driven framework, tests and CI.', pricing: 'Fixed price per phase' },
  { n: '3', name: 'Context layer build', length: '6–10 weeks', detail: 'Governed metrics, entities and access rules; semantic model; agent and Copilot access over MCP; evaluation suite.', pricing: 'Fixed price per phase' },
  { n: '4', name: 'Cost control sprint', length: '4–6 weeks', detail: 'DBU, credit and token attribution to teams and workloads; waste removed; budget guardrails.', pricing: 'Fixed fee or share of verified savings' },
  { n: '5', name: 'Governance evidence pack', length: '4–8 weeks', detail: 'Lineage, access logs, documentation and controls mapped to EU AI Act obligations.', pricing: 'Fixed fee' },
  { n: '6', name: 'Fractional data lead', length: 'Monthly', detail: 'Architecture reviews, hiring support and delivery oversight.', pricing: 'Retainer' },
];

export const NOT = [
  { not: 'A generalist AI agency', is: 'The data, context, cost and governance layer only' },
  { not: 'Model training or research', is: 'Making the models you rent useful on your data' },
  { not: 'Dashboard-only BI work', is: 'The semantic layer every dashboard and agent reads' },
  { not: 'Hourly staff augmentation', is: 'Fixed scope, fixed fee, outcome first' },
];

export const AUDIENCE = [
  { who: 'Heads of data', quote: 'Two to ten people, and nobody owns the architecture.', need: 'Frameworks a small team can run, and decisions written down.' },
  { who: 'CTOs', quote: 'The Copilot pilot impressed the board. Production is another matter.', need: 'A context layer agents can trust, before the rollout, not after.' },
  { who: 'CFOs', quote: 'The data and AI bill went up, and nobody can say why.', need: 'Spend with owners, waste removed, and savings that fund the next phase.' },
];

export const TRIGGERS = [
  'A Copilot or agent rollout stalled',
  'A Synapse decision is looming',
  'Two reports disagree on one number',
  'The data or AI bill jumped',
  'An EU AI Act deadline is coming',
];
