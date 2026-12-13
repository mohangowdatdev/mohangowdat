export type BuildStatus = 'Live' | 'In progress' | 'Planned';

export const FLAGSHIP = {
  status: 'Live' as BuildStatus,
  title: 'An Azure medallion lakehouse for a FTSE-listed group',
  role: 'Architecture and delivery lead',
  summary:
    'Leading architecture and delivery from ingestion to reporting on an enterprise lakehouse spanning operating companies across EMEA, with metadata-driven pipelines doing the heavy lifting, so a small team runs a large estate without drowning in it.',
  stack: ['Azure Data Factory', 'Databricks', 'Synapse', 'Power BI', 'PySpark', 'Delta Lake', 'Azure DevOps'],
  figures: [
    { value: 30, suffix: '+', label: 'production pipelines, metadata-driven' },
    { value: 9, suffix: '', label: 'environments with promotion gates' },
    { value: 80, suffix: 'M+', label: 'rows per ETL cycle' },
    { value: 15, suffix: '+', label: 'operating companies unified' },
  ],
  phases: [
    { name: 'Ingest', detail: 'One framework, configured per source: 450 to 500 tables a day from multiple ERPs.' },
    { name: 'Refine', detail: 'Bronze, silver and gold on Delta, with change-data-feed incremental processing.' },
    { name: 'Serve', detail: 'Fact and dimension models in Synapse and Power BI for cross-company reporting.' },
    { name: 'Run', detail: 'CI/CD across nine environments, release governance, and onboarding new sources and operating companies.' },
  ],
  /** The essay that sets out the approach behind it. */
  note: 'metadata-driven-pipelines',
  lessons: [
    'Metadata beats code: the framework, not the pipeline count, is what lets a small team scale.',
    'The hard part of a multi-company estate is not volume. It is agreeing what a customer, a product and a month mean.',
    'Promotion gates are a governance control. They are also the cheapest insurance a data team can buy.',
  ],
};

export const BUILDS: {
  name: string;
  slug: string;
  status: BuildStatus;
  summary: string;
  proves: string;
  area: string;
  parts: string[];
  target: string;
  /** Slug of the essay that argues for this build. */
  note?: string;
}[] = [
  {
    name: 'Earlybird',
    slug: 'earlybird',
    status: 'In progress',
    summary: 'A job-intelligence pipeline for data, AI and security roles, with postings parsed into structured records by an LLM. The early bird gets the job.',
    proves: 'Applied AI, LLM extraction, pipelines',
    area: 'context-layer',
    parts: ['Collectors', 'LLM extraction with schema validation', 'Deduplication', 'Search and alerts'],
    target: 'Public launch 2027',
  },
  {
    name: 'Synapse-to-Fabric migration accelerator',
    slug: 'synapse-fabric-accelerator',
    status: 'Planned',
    summary: 'An assessment script that inventories a Synapse workspace, a readiness checklist, and the migration patterns that come up every time.',
    proves: 'Platform modernisation',
    area: 'ai-ready-data',
    note: 'synapse-to-fabric-is-a-decision',
    parts: ['Workspace inventory', 'Effort and value scoring', 'Readiness checklist', 'Pattern library'],
    target: 'First build, 2027',
  },
  {
    name: 'Context layer for agents',
    slug: 'context-layer-reference',
    status: 'Planned',
    summary: 'A semantic model, an MCP server over governed metrics, and an evaluation harness that keeps agent answers honest.',
    proves: 'Context layers, agent engineering',
    area: 'context-layer',
    note: 'agents-fail-on-context',
    parts: ['Metric catalogue', 'MCP server', 'Row-level security passthrough', 'Golden-question evals'],
    target: '2027',
  },
  {
    name: 'Data and AI cost attribution toolkit',
    slug: 'cost-attribution-toolkit',
    status: 'Planned',
    summary: 'Databricks system tables and Snowflake usage views turned into per-team cost dashboards, with token spend alongside.',
    proves: 'Cost control',
    area: 'data-ai-cost-control',
    note: 'every-ai-dollar-needs-a-cost-owner',
    parts: ['Usage extractors', 'Ownership model', 'FOCUS mapping', 'Team dashboards'],
    target: '2027',
  },
  {
    name: 'One copy, many engines',
    slug: 'one-copy-many-engines',
    status: 'Planned',
    summary: 'The same Iceberg and Delta tables served to Fabric, Databricks and Snowflake without copying a byte.',
    proves: 'Interoperability, Snowflake',
    area: 'ai-ready-data',
    note: 'one-copy-many-engines',
    parts: ['OneLake tables', 'Iceberg metadata', 'Snowflake external access', 'Cross-engine tests'],
    target: '2027–2028',
  },
  {
    name: 'AWS lakehouse reference',
    slug: 'aws-lakehouse',
    status: 'Planned',
    summary: 'S3, Glue and Athena with Iceberg, mirrored against the Fabric build so the patterns can be compared side by side.',
    proves: 'AWS data stack',
    area: 'ai-ready-data',
    parts: ['S3 and Glue catalogue', 'Iceberg tables', 'Athena serving', 'Parity tests'],
    target: '2028',
  },
  {
    name: 'AI Act data-governance evidence kit',
    slug: 'ai-act-evidence-kit',
    status: 'Planned',
    summary: 'Lineage exports, access-log queries and documentation templates mapped to EU AI Act obligations for high-risk systems.',
    proves: 'Governance',
    area: 'ai-governance',
    note: 'eu-ai-act-for-data-teams',
    parts: ['Obligation map', 'Lineage exports', 'Access-log queries', 'Documentation templates'],
    target: '2028',
  },
  {
    name: 'State of AI-ready data',
    slug: 'state-of-ai-ready-data',
    status: 'Planned',
    summary: 'An annual report on where enterprise data stands against the six signals. First edition targeted for late 2027.',
    proves: 'Research and authority',
    area: 'ai-ready-data',
    parts: ['Survey', 'Readiness benchmark', 'Platform trends', 'Recommendations'],
    target: 'Late 2027',
  },
];
