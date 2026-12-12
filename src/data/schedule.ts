/** The public essay schedule: one every two weeks. Published essays live in src/content/notes. */
export const SCHEDULE = [
  { title: 'Don’t roll out Copilot until your semantic model is fixed', cluster: 'Context layers', due: '2026-12-19', thesis: 2 },
  { title: 'Agents don’t fail on reasoning; they fail on context', cluster: 'Context layers', due: '2027-01-02', thesis: 5 },
  { title: 'Every AI dollar needs a cost owner', cluster: 'Cost control', due: '2027-01-16', thesis: 6 },
  { title: 'One copy of the data, many engines: Iceberg, Delta, Fabric and Snowflake', cluster: 'Platforms', due: '2027-01-30', thesis: 8 },
  { title: 'Metadata-driven pipelines: how a small team scales', cluster: 'AI-ready data', due: '2027-02-13', thesis: 4 },
  { title: 'The EU AI Act for data teams: what has to exist by December 2027', cluster: 'Governance', due: '2027-02-27', thesis: 7 },
  { title: 'MCP for enterprise data: giving agents access without giving away the warehouse', cluster: 'Context layers', due: '2027-03-13' },
  { title: 'Databricks DBUs, Snowflake credits, LLM tokens: a single cost model', cluster: 'Cost control', due: '2027-03-27' },
  { title: 'The AI-readiness checklist', cluster: 'AI-ready data', due: '2027-04-10' },
];

export const HOME_FAQ = [
  {
    q: 'Who is Mohan Gowda T?',
    a: 'Mohan Gowda T is a data and AI architect based in Bangalore, India, who builds the data and context layer enterprise AI runs on. He leads the teams that design and build it, currently on the data estate for a FTSE-listed group, and writes about AI-ready data, context layers, data and AI cost control and AI governance.',
  },
  {
    q: 'What is the data and context layer?',
    a: 'It is everything between enterprise data and the AI that depends on it: tested pipelines, lineage, governed business definitions, access rules agents inherit, cost attribution and audit evidence. AI is ready when six things about that layer are true: quality, lineage, definitions, access, cost and evidence.',
  },
  {
    q: 'How does an engagement start?',
    a: 'With a two-week AI-readiness diagnostic at a fixed fee. It scores the six signals, lists the risks and ends with a 90-day plan; every later phase is scoped from what it finds. Write in with your platforms, team size and what broke first, or start with the free readiness check.',
  },
  {
    q: 'Which platforms do you work with?',
    a: 'Microsoft first: Fabric, Databricks on Azure, Data Factory, Synapse and Power BI. Platform-agnostic on open table formats (Delta Lake and Apache Iceberg), with Snowflake and the AWS data stack alongside.',
  },
  {
    q: 'Who is the practice for?',
    a: 'Heads of data, CTOs and CFOs at mid-market and lower-enterprise companies, UK and EU first, with data teams of two to ten people and no dedicated platform architect, typically on Microsoft-heavy estates.',
  },
  {
    q: 'Where are you based?',
    a: 'Bangalore, India (IST, UTC+05:30), working with UK and European teams. Afternoons in India overlap with mornings in the UK and Europe.',
  },
];
