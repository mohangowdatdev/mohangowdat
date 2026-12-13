export type Term = { term: string; slug: string; group: string; definition: string; why: string; area?: string; aka?: string[]; /** Slug of the essay that argues it in depth. */ note?: string };

const s = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const T: Omit<Term, 'slug'>[] = [
  // The layer
  { term: 'AI-ready data', group: 'The layer', definition: 'Data that is correct, current, traceable to its source, defined once and protected by access rules that AI systems respect.', why: 'Gartner expects organisations to abandon 60% of AI projects that lack it. It is a property of the whole estate, not of one table.', area: 'ai-ready-data' },
  { term: 'Context layer', group: 'The layer', definition: 'The governed layer between enterprise data and the AI that uses it: business definitions, access rules, retrieval, tool interfaces and lineage.', why: 'It is what an agent reads before it writes a query. Without it, agents guess.', area: 'context-layer' },
  { term: 'Semantic layer', group: 'The layer', definition: 'A shared, governed definition of business metrics, entities and hierarchies that every analytics tool queries instead of raw tables.', why: 'It makes one number mean one thing. Copilot and agents inherit its quality, good or bad.', area: 'context-layer', aka: ['Semantic model'] },
  { term: 'Governed metric', group: 'The layer', definition: 'A business measure with one written definition, a named owner, a version and tests, published for every consumer to use.', why: 'Three ungoverned definitions of margin produce three answers. A governed metric produces one.', area: 'context-layer' },
  { term: 'Conformed entity', group: 'The layer', definition: 'A business object, such as customer, product or region, that has the same keys, spelling and meaning in every dataset.', why: 'Unconformed entities make joins silently drop rows. An agent never notices.', area: 'context-layer' },
  { term: 'Lineage', group: 'The layer', definition: 'The recorded path a piece of data took from its source system, through each transformation, to a report or an answer.', why: 'It is how you find out why two numbers disagree, and what an auditor asks for first.', area: 'ai-governance' },
  // Architecture
  { term: 'Medallion architecture', group: 'Architecture', definition: 'A lakehouse pattern that refines data in three layers: bronze (raw, as landed), silver (cleaned and conformed) and gold (business-ready).', why: 'Each layer has one job, so problems are found where they start and the raw data can always be replayed.', area: 'ai-ready-data', aka: ['Bronze, silver, gold'] },
  { term: 'Lakehouse', group: 'Architecture', definition: 'A data platform that stores data in open file formats on cheap object storage and adds warehouse features such as transactions, schemas and SQL on top.', why: 'One copy of the data can serve analytics, data science and AI.', area: 'ai-ready-data' },
  { term: 'Metadata-driven pipeline', group: 'Architecture', definition: 'An ingestion framework where one tested pipeline pattern reads per-source configuration (tables, keys, schedules) from metadata instead of being hand-built for each source.', why: 'Adding a source becomes a configuration change, which is how a small team scales.', area: 'ai-ready-data' },
  { term: 'Data contract', group: 'Architecture', definition: 'An agreed, versioned specification of a dataset’s schema, meaning and quality guarantees between the team that produces it and the teams that consume it.', why: 'Breaking changes are caught at the boundary instead of in a board report.', area: 'ai-ready-data' },
  { term: 'Delta Lake', group: 'Architecture', definition: 'An open table format that adds ACID transactions, schema enforcement and time travel to Parquet files. The default format in Databricks and Microsoft Fabric.', why: 'Reliable, replayable tables on object storage.', area: 'ai-ready-data' },
  { term: 'Apache Iceberg', group: 'Architecture', definition: 'An open table format for large analytic tables, readable by many engines including Snowflake, Spark, Trino and, through OneLake, Microsoft Fabric.', why: 'With Delta, it lets one copy of the data serve many engines.', area: 'ai-ready-data' },
  { term: 'OneLake', group: 'Architecture', definition: 'Microsoft Fabric’s single, tenant-wide data lake, built on ADLS Gen2, that every Fabric workload reads and writes.', why: 'It removes copies between Fabric workloads, and now interoperates with Snowflake through Iceberg.', area: 'ai-ready-data' },
  { term: 'Change data capture', group: 'Architecture', definition: 'Reading only the rows that changed in a source since the last load, rather than reloading everything.', why: 'Faster loads, lower compute cost and fresher data.', area: 'ai-ready-data', aka: ['CDC', 'Change data feed'] },
  // AI
  { term: 'Model Context Protocol', group: 'AI', definition: 'An open protocol that lets AI applications and agents connect to tools and data sources through a standard interface, known as MCP.', why: 'It is becoming the standard way to give agents access to enterprise data. The question is what sits behind the server.', area: 'context-layer', aka: ['MCP'] },
  { term: 'Retrieval-augmented generation', group: 'AI', definition: 'A pattern where an AI system retrieves relevant documents or records at question time and uses them to ground its answer, known as RAG.', why: 'Answers cite your data instead of the model’s memory, if the retrieved data is right.', area: 'context-layer', aka: ['RAG'] },
  { term: 'Agent evaluation', group: 'AI', definition: 'Testing an AI agent against a fixed set of questions with known-good answers, run on every change to data, prompts or models.', why: 'Without evaluations, quality drifts silently and users find out first.', area: 'context-layer', aka: ['Evals', 'Golden questions'] },
  { term: 'Agentic AI', group: 'AI', definition: 'AI systems that plan and take multi-step actions using tools, rather than only answering a prompt.', why: 'Gartner expects over 40% of agentic AI projects to be cancelled by the end of 2027, largely on cost, value and risk controls.', area: 'context-layer' },
  // Cost
  { term: 'FinOps', group: 'Cost', definition: 'The practice of managing cloud and technology spend as a shared responsibility between engineering, finance and the business: attribute, optimise, operate.', why: '98% of FinOps teams now manage AI spend, according to the State of FinOps 2026.', area: 'data-ai-cost-control' },
  { term: 'DBU', group: 'Cost', definition: 'Databricks Unit: the normalised unit of processing capability Databricks bills by, per second of use, varying by workload type and tier.', why: 'Attributing DBUs to teams through system tables is the start of Databricks cost control.', area: 'data-ai-cost-control', aka: ['Databricks Unit'] },
  { term: 'Snowflake credit', group: 'Cost', definition: 'The unit Snowflake bills compute in, consumed by virtual warehouses and serverless features according to size and run time.', why: 'Oversized and idle warehouses are the most common source of waste.', area: 'data-ai-cost-control' },
  { term: 'Fabric capacity', group: 'Cost', definition: 'Microsoft Fabric’s compute model: a purchased pool of capacity units shared by every workload in the capacity, with smoothing and throttling.', why: 'One shared pool makes attribution to teams essential, or the noisiest workload wins.', area: 'data-ai-cost-control', aka: ['Capacity units', 'CU'] },
  { term: 'FOCUS', group: 'Cost', definition: 'The FinOps Open Cost and Usage Specification: an open standard format for cloud and SaaS billing data.', why: 'One schema for every bill makes a single cost model across platforms possible.', area: 'data-ai-cost-control' },
  // Governance
  { term: 'EU AI Act', group: 'Governance', definition: 'The European Union’s regulation on artificial intelligence, which sets risk-based obligations for AI systems placed on the EU market or used in the EU.', why: 'High-risk obligations, including data governance, apply from 2 December 2027 (Annex III) and August 2028 (Annex I).', area: 'ai-governance' },
  { term: 'Annex III', group: 'Governance', definition: 'The EU AI Act annex listing stand-alone high-risk use cases, such as employment, credit scoring and access to essential services.', why: 'Its obligations apply from 2 December 2027, after the AI Omnibus delay.', area: 'ai-governance' },
  { term: 'AI Omnibus', group: 'Governance', definition: 'The Digital Omnibus on AI, Regulation (EU) 2026/1744, in force since 27 July 2026. It amended the AI Act timeline, moving high-risk obligations to 2 December 2027 (Annex III) and 2 August 2028 (Annex I).', aka: ['Digital Omnibus on AI'], why: 'It bought time. It did not remove the obligations.', area: 'ai-governance' },
  { term: 'Row-level security', group: 'Governance', definition: 'Access rules that filter which rows of a table a user can see, based on who they are, enforced by the data platform.', why: 'Agents must inherit the asker’s row-level rules, or they become a back door.', area: 'ai-governance', aka: ['RLS'] },
  { term: 'Unity Catalog', group: 'Governance', definition: 'Databricks’ unified governance layer for data and AI assets: access control, lineage, auditing and discovery across workspaces.', why: 'Governance defined once, enforced everywhere Databricks reads.', area: 'ai-governance' },
  { term: 'Microsoft Purview', group: 'Governance', definition: 'Microsoft’s data governance, cataloguing, lineage and compliance service across Azure, Fabric and Microsoft 365.', why: 'The lineage and classification backbone for Microsoft estates.', area: 'ai-governance' },
];

/** The essay that covers each term in depth. The glossary links it only if the essay is published. */
const NOTE_FOR: Record<string, string> = {
  'AI-ready data': 'your-ai-project-didnt-stall-at-the-model',
  'Context layer': 'agents-fail-on-context',
  'Semantic layer': 'what-a-semantic-layer-is',
  'Governed metric': 'fix-your-semantic-model-before-copilot',
  'Conformed entity': 'agents-fail-on-context',
  Lineage: 'eu-ai-act-for-data-teams',
  'Medallion architecture': 'metadata-driven-pipelines',
  Lakehouse: 'one-copy-many-engines',
  'Metadata-driven pipeline': 'metadata-driven-pipelines',
  'Change data capture': 'metadata-driven-pipelines',
  'Delta Lake': 'one-copy-many-engines',
  'Apache Iceberg': 'one-copy-many-engines',
  OneLake: 'one-copy-many-engines',
  'Model Context Protocol': 'agents-fail-on-context',
  'Agent evaluation': 'agents-fail-on-context',
  'Agentic AI': 'agents-fail-on-context',
  FinOps: 'every-ai-dollar-needs-a-cost-owner',
  DBU: 'every-ai-dollar-needs-a-cost-owner',
  'Snowflake credit': 'every-ai-dollar-needs-a-cost-owner',
  'Fabric capacity': 'every-ai-dollar-needs-a-cost-owner',
  FOCUS: 'every-ai-dollar-needs-a-cost-owner',
  'EU AI Act': 'eu-ai-act-for-data-teams',
  'Annex III': 'eu-ai-act-for-data-teams',
  'AI Omnibus': 'eu-ai-act-for-data-teams',
  'Row-level security': 'fix-your-semantic-model-before-copilot',
  'Unity Catalog': 'eu-ai-act-for-data-teams',
  'Microsoft Purview': 'eu-ai-act-for-data-teams',
};

export const GLOSSARY: Term[] = T.map((t) => ({ ...t, slug: s(t.term), note: NOTE_FOR[t.term] }));
export const GROUPS = [...new Set(GLOSSARY.map((t) => t.group))];
