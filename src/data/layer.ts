import type { SourceId } from './sources';

/**
 * The nexus. Everything on the site is one claim: there is a layer between enterprise
 * data and the AI that depends on it, and "AI-ready" means six things about that layer
 * are true. The five practice areas are the ways in; the readiness check scores the six.
 */
export const SIGNALS = [
  {
    key: 'quality',
    name: 'Quality',
    truth: 'The numbers are right',
    detail: 'Tested pipelines, data contracts and freshness checks, so what reaches a report or an agent is correct and current.',
    failure: 'An agent answers confidently from a table nobody has refreshed in 41 days.',
  },
  {
    key: 'lineage',
    name: 'Lineage',
    truth: 'Every number can be traced',
    detail: 'From the source system through bronze, silver and gold to the answer, with the path recorded rather than remembered.',
    failure: 'Two reports disagree and nobody can say which pipeline produced which figure.',
  },
  {
    key: 'definitions',
    name: 'Definitions',
    truth: 'Every metric means one thing',
    detail: 'One written definition per business metric and entity, with an owner and a version, shared by dashboards and agents alike.',
    failure: 'Three tables are called "margin" and the agent picks the one with no owner.',
  },
  {
    key: 'access',
    name: 'Access',
    truth: 'Agents see only what the asker may see',
    detail: 'Row- and column-level rules that agents inherit from the person asking. No looser back door for bots.',
    failure: 'A chat assistant summarises salary data for someone who could never open the report.',
  },
  {
    key: 'cost',
    name: 'Cost',
    truth: 'Every dollar has an owner',
    detail: 'Compute, storage and token spend attributed to teams and outcomes, with waste removed and guardrails in place.',
    failure: 'The data and AI bill jumps and the only answer is "the platform".',
  },
  {
    key: 'evidence',
    name: 'Evidence',
    truth: 'An auditor can check it',
    detail: 'Lineage, access logs, documentation and controls that exist as artefacts, mapped to the obligations that apply.',
    failure: 'The governance answer is a slide deck written the week before the audit.',
  },
] as const;

export type SignalKey = (typeof SIGNALS)[number]['key'];

/** A cited figure shown on a layer. Every figure needs a source id. */
type LayerStat = { figure: string; claim: string; source: SourceId };

export type Layer = {
  name: string;
  /** Short label for the rail. */
  short: string;
  /** What the layer does, in one word. */
  role: string;
  tools: readonly string[];
  line: string;
  /** What happens here, in plain terms. */
  points: readonly string[];
  /** Which of the six signals this layer carries. */
  signals: readonly SignalKey[];
  voice: string;
  /** Extra emphasis: the context layer is the core, agents are where it is heading. */
  tier?: 'core' | 'future';
  tag?: string;
  statement?: string;
  build?: string;
  stats?: readonly LayerStat[];
  /** Share of the scroll this layer gets, relative to 1. */
  weight?: number;
};

/** The stack drawn in the home-page hero, bottom to top. */
export const LAYERS: readonly Layer[] = [
  {
    name: 'Sources',
    short: 'Sources',
    role: 'Land',
    tools: ['SAP', 'Dynamics 365', 'Salesforce', 'SharePoint', 'Files'],
    line: 'ERP, CRM, files and SaaS, landed exactly as they are.',
    points: [
      'Connectors for every system, on a schedule you can see.',
      'Owners and access recorded before anything moves.',
      'No logic yet: what arrives is what the source said.',
    ],
    signals: ['lineage', 'access'],
    voice: 'Nothing is trustworthy yet, and that is fine.',
  },
  {
    name: 'Bronze',
    short: 'Bronze',
    role: 'Keep',
    tools: ['Data Factory', 'ADLS Gen2', 'OneLake', 'Parquet'],
    line: 'Raw, append-only and replayable. Nothing fixed yet, nothing ever lost.',
    points: [
      'Every load kept, stamped with when it arrived.',
      'Any day can be replayed when a rule changes.',
      'Open formats on cheap storage, nothing locked in.',
    ],
    signals: ['lineage', 'evidence', 'cost'],
    voice: 'If you cannot replay it, you cannot fix it.',
  },
  {
    name: 'Silver',
    short: 'Silver',
    role: 'Clean',
    tools: ['Databricks', 'PySpark', 'Data contracts', 'Tests'],
    line: 'Cleaned, typed and conformed: one customer, one product, one calendar.',
    points: [
      'Types fixed, duplicates merged, keys conformed.',
      'Contracts and tests fail loudly before bad rows move on.',
      'Metadata-driven, so a new source is configuration, not code.',
    ],
    signals: ['quality', 'definitions'],
    voice: 'Metadata-driven pipelines keep this alive with a small team.',
  },
  {
    name: 'Gold',
    short: 'Gold',
    role: 'Serve',
    tools: ['Delta Lake', 'Iceberg', 'Fabric Warehouse', 'Snowflake'],
    line: 'Business-ready tables, built at the grain decisions are made.',
    points: [
      'Orders, margin and stock at the grain people decide at.',
      'One copy in open formats, read by every engine.',
      'Compute and storage attributed to the teams that use them.',
    ],
    signals: ['quality', 'cost'],
    voice: 'One copy of the data, readable by every engine.',
  },
  {
    name: 'Context layer',
    short: 'Context',
    role: 'The core',
    tier: 'core',
    tag: 'Where enterprise AI is won',
    tools: ['Semantic model', 'Unity Catalog', 'Purview', 'MCP'],
    line: 'Governed metrics, entities and access rules: what margin means, who may see it, and where it came from.',
    statement: 'Models are interchangeable. Context is not.',
    points: [
      'One owned, versioned definition per metric and entity.',
      'Access rules that agents inherit from the person asking.',
      'Served to Copilot and agents with lineage attached.',
    ],
    build: 'I build it with your team, alongside the data platform rather than after it.',
    stats: [
      { figure: '59%', claim: 'of $100M+ enterprises are putting new budget into semantic layers', source: 'futurum-semantic' },
      { figure: '60%', claim: 'of AI projects without AI-ready data will be abandoned through 2026', source: 'gartner-ai-ready-data' },
    ],
    signals: ['definitions', 'access', 'lineage', 'evidence'],
    voice: 'This is where most AI projects stall.',
    weight: 1.7,
  },
  {
    name: 'Copilot and agents',
    short: 'Agents',
    role: 'Act',
    tier: 'future',
    tag: 'Where it is heading',
    tools: ['Copilot', 'Foundry', 'Fabric data agents', 'Your agents'],
    line: 'The part everyone demos. It is only as good as the layers beneath it.',
    points: [
      'Copilot, Foundry and your own agents, asking in plain language.',
      'They inherit definitions, access and lineage from below.',
    ],
    stats: [
      { figure: '40%', claim: 'of enterprise apps will include task-specific AI agents by the end of 2026, up from under 5% in 2025', source: 'gartner-agents-apps' },
    ],
    signals: ['access', 'cost', 'evidence'],
    voice: 'It didn’t stall at the model. It stalled at the data.',
    weight: 1.25,
  },
];

export const PLATFORMS = [
  'Microsoft Fabric',
  'Databricks',
  'Azure Data Factory',
  'Synapse',
  'Power BI',
  'Delta Lake',
  'Apache Iceberg',
  'Snowflake',
  'Unity Catalog',
  'Microsoft Purview',
  'OneLake',
  'PySpark',
  'dbt',
  'Model Context Protocol',
  'AWS Glue',
  'Azure AI Foundry',
];
