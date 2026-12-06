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

/** The stack drawn in the home-page hero, bottom to top. */
export const LAYERS = [
  {
    name: 'Sources',
    tools: ['SAP', 'Dynamics 365', 'Salesforce', 'SharePoint', 'Files'],
    line: 'ERP, CRM, files and SaaS, landed exactly as they are.',
    voice: 'Nothing is trustworthy yet, and that is fine.',
  },
  {
    name: 'Bronze',
    tools: ['Data Factory', 'ADLS Gen2', 'OneLake', 'Parquet'],
    line: 'Raw, append-only and replayable. Nothing fixed yet, nothing ever lost.',
    voice: 'If you cannot replay it, you cannot fix it.',
  },
  {
    name: 'Silver',
    tools: ['Databricks', 'PySpark', 'Data contracts', 'Tests'],
    line: 'Cleaned, typed and conformed: one customer, one product, one calendar.',
    voice: 'Metadata-driven pipelines keep this alive with a small team.',
  },
  {
    name: 'Gold',
    tools: ['Delta Lake', 'Iceberg', 'Fabric Warehouse', 'Snowflake'],
    line: 'Business-ready tables, built at the grain decisions are made.',
    voice: 'One copy of the data, readable by every engine.',
  },
  {
    name: 'Context layer',
    tools: ['Semantic model', 'Unity Catalog', 'Purview', 'MCP'],
    line: 'Governed metrics, entities and access rules: what margin means, who may see it, and where it came from.',
    voice: 'This is where most AI projects stall.',
  },
  {
    name: 'Copilot and agents',
    tools: ['Copilot', 'Foundry', 'Fabric data agents', 'Your agents'],
    line: 'The part everyone demos. It is only as good as the layers beneath it.',
    voice: 'It didn’t stall at the model. It stalled at the data.',
  },
] as const;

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
