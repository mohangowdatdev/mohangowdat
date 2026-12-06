/**
 * Résumé content. The employer is described rather than named, and the client stays
 * "a FTSE-listed group". Edit EMPLOYER below if you want the employer named.
 */
export const EMPLOYER = 'Data and AI consultancy, Bangalore';

export const HEADLINE = {
  summary:
    'Senior data engineer who leads technical delivery on an enterprise Azure lakehouse for a FTSE-listed group. Intern to senior in eighteen months. I build the data and context layer enterprise AI runs on: metadata-driven platforms, governed semantic models, agent access to enterprise data, cost attribution and governance evidence.',
  figures: [
    { value: '18 mo', label: 'intern to senior' },
    { value: '30+', label: 'production pipelines led' },
    { value: '80M+', label: 'rows per ETL cycle' },
    { value: '5', label: 'engineers led' },
    { value: '60+', label: 'technical interviews run' },
  ],
};

export const EXPERIENCE = [
  {
    role: 'Senior Data Engineer and Team Lead',
    org: EMPLOYER,
    period: 'Feb 2026 – present',
    start: '2026-02',
    note: 'Technical lead on an Azure medallion lakehouse for a FTSE-listed group.',
    points: [
      'Lead a team of five engineers owning the full platform lifecycle: architecture, governance, CI/CD and code standards.',
      'Architected multi-ERP data unification processing 80M+ rows per ETL cycle across 15+ operating companies in EMEA.',
      'Designed and run 30+ metadata-driven Data Factory pipelines with parameterised, per-source configuration.',
      'Established CI/CD across nine environments with promotion gates and release governance.',
      'Primary technical liaison with the client’s UK engineering team; own sprint planning, reviews and architecture decisions as Scrum Master.',
      'Final-round evaluator in 60+ technical interviews; own the hiring rubric for data engineering roles.',
    ],
  },
  {
    role: 'Data Engineer',
    org: EMPLOYER,
    period: 'Dec 2024 – Feb 2026',
    start: '2024-12',
    note: 'From pilot to an enterprise rollout across operating companies.',
    points: [
      'Built a multi-ERP ingestion framework processing 450 to 500 tables a day with metadata-driven orchestration.',
      'Designed the bronze, silver and gold medallion architecture on Delta Lake for auditable, replayable data flow.',
      'Built the Databricks transformation layer from scratch: dimensional models and change-data-feed incremental loads.',
      'Tuned Spark workloads and incremental processing to cut pipeline runtimes and compute cost.',
      'Scaled the platform from one operating company to a multi-company system serving group reporting.',
    ],
  },
  {
    role: 'Data Engineering Intern',
    org: EMPLOYER,
    period: 'Aug 2024 – Dec 2024',
    start: '2024-08',
    note: 'Sole engineer on the pilot that started the programme.',
    points: [
      'Sole engineer on a pilot data platform for one operating company: ingestion, transformation and reporting, from nothing.',
      'Designed the data quality checks and validation pipelines that became the baseline for later rollouts.',
      'The pilot’s success led directly to a twelve-month, EMEA-wide programme.',
    ],
  },
];

/** The skills list, grouped by layer of the stack. */
export const SKILLS: { layer: string; summary: string; items: string[] }[] = [
  {
    layer: 'Platforms',
    summary: 'Microsoft-first, platform-agnostic on open formats.',
    items: [
      'Microsoft Fabric (OneLake, Lakehouse, Warehouse, Data Factory)',
      'Azure Databricks (Unity Catalog, Delta Live Tables, system tables)',
      'Azure Synapse Analytics and Synapse-to-Fabric migration',
      'Azure Data Factory',
      'Snowflake (warehouses, Iceberg tables, Cortex)',
      'AWS data stack (S3, Glue, Athena, Redshift, Lake Formation)',
      'ADLS Gen2, Azure DevOps, Microsoft Entra ID',
    ],
  },
  {
    layer: 'Data engineering',
    summary: 'Pipelines a small team can run.',
    items: [
      'Metadata-driven ingestion frameworks',
      'Medallion and lakehouse architecture',
      'Delta Lake and Apache Iceberg, cross-engine interoperability',
      'PySpark and Spark performance tuning',
      'Change data capture and incremental processing',
      'Data contracts and data quality testing',
      'Orchestration: Data Factory, Airflow; transformation: dbt',
      'CI/CD for data, environment promotion and release governance',
    ],
  },
  {
    layer: 'Context layer',
    summary: 'What the business means, in a form machines can use.',
    items: [
      'Semantic models in Power BI and Fabric',
      'Governed metrics and conformed entities; dbt metrics',
      'Dimensional modelling (facts, dimensions, slowly changing dimensions)',
      'Retrieval over enterprise data (RAG), vector search',
      'Agent access to data through MCP servers; Fabric data agents',
      'Row- and column-level security',
    ],
  },
  {
    layer: 'Agent engineering',
    summary: 'Agents that are measured, not demoed.',
    items: [
      'Tool-using agents and structured LLM extraction',
      'Evaluation harnesses with golden questions',
      'Monitoring, guardrails and cost limits for AI workloads',
      'Azure AI Foundry, OpenAI and Anthropic APIs',
    ],
  },
  {
    layer: 'Cost control',
    summary: 'Spend with owners.',
    items: [
      'Databricks DBU, Snowflake credit and Fabric capacity attribution',
      'LLM token metering and budgets',
      'FOCUS billing format',
      'Workload tuning and budget guardrails',
    ],
  },
  {
    layer: 'Governance',
    summary: 'Evidence, not slides.',
    items: [
      'Lineage and cataloguing: Microsoft Purview, Unity Catalog',
      'Access control and audit evidence',
      'EU AI Act obligation mapping for data teams',
      'GDPR-aware data handling',
    ],
  },
  {
    layer: 'Leadership',
    summary: 'Delivery that holds its dates.',
    items: [
      'Technical leadership of a five-person team',
      'Scrum Master: sprint planning, reviews and retrospectives',
      'Client delivery and stakeholder management with UK engineering teams',
      'Hiring: rubrics, interview loops and final-round evaluation',
      'Architecture decision records and written design reviews',
    ],
  },
  {
    layer: 'Languages',
    summary: 'The everyday tools.',
    items: ['Python', 'SQL (T-SQL, Spark SQL)', 'PySpark', 'TypeScript', 'Bash', 'KQL'],
  },
];

export const CERTIFICATIONS = {
  earned: 'Four Microsoft Azure certifications',
  plan: [
    { name: 'Microsoft Fabric Data Engineer Associate', code: 'DP-700', target: 'Q1 2027' },
    { name: 'Microsoft Fabric Analytics Engineer Associate', code: 'DP-600', target: 'Q2 2027' },
    { name: 'Databricks Certified Data Engineer Associate', code: '', target: 'Q2 2027' },
    { name: 'FinOps Certified Practitioner', code: '', target: 'Q3 2027' },
    { name: 'Microsoft Azure AI Engineer Associate', code: '', target: 'Q3 2027' },
    { name: 'Databricks Certified Data Engineer Professional', code: '', target: 'Q4 2027' },
    { name: 'Databricks Generative AI Engineer Associate', code: '', target: 'Q4 2027' },
    { name: 'SnowPro Core', code: '', target: 'Q1 2028' },
    { name: 'AWS Certified Data Engineer – Associate', code: '', target: 'Q1 2028' },
  ],
};

export const EDUCATION = {
  degree: 'B.E., Computer Science and Engineering',
  school: 'Visvesvaraya Technological University',
  period: '2021 – 2025',
  grade: 'GPA 9.0 / 10',
  notes: [
    'Vice Chairperson, IEEE Student Chapter',
    'Co-founded STIC, a multi-institute innovation club',
    'First place, Backslash inter-college coding competition',
    'Built H.O.V.E.R, a gesture-controlled virtual mouse',
  ],
};
