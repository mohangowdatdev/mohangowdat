import type { SourceId } from './sources';

export type Thesis = {
  n: number;
  slug: string;
  title: string;
  short: string;
  argument: string;
  /** What would have to be true for this position to be wrong. */
  falsifier: string;
  /** Slug of a published note that defends it, if any. */
  note?: string;
  status: 'Published' | 'In draft' | 'Planned';
  area: string;
  sources: SourceId[];
};

export const THESES: Thesis[] = [
  {
    n: 1,
    slug: 'stalled-at-the-data',
    title: 'Your AI project didn’t stall at the model. It stalled at the data.',
    short: 'Models are rented. Clean, governed data with agreed meaning is the part you cannot buy.',
    argument:
      'Frontier models are available to every competitor by the hour, through the same APIs, at falling prices. What differs between two companies using the same model is the data and context underneath it. Gartner expects organisations to abandon 60% of AI projects that are not supported by AI-ready data. The bottleneck has moved from the model to the estate.',
    falsifier: 'Models that reliably infer business meaning from raw, ungoverned tables, without definitions or lineage.',
    note: 'your-ai-project-didnt-stall-at-the-model',
    status: 'Published',
    area: 'ai-ready-data',
    sources: ['gartner-ai-ready-data'],
  },
  {
    n: 2,
    slug: 'fix-the-semantic-model-first',
    title: 'Don’t roll out Copilot until your semantic model is fixed.',
    short: 'Copilot reads your semantic models, so weak definitions become visible to every user at once.',
    argument:
      'Microsoft surfaces Fabric data inside Copilot, building on Power BI semantic models. That turns a private weakness into a public one: three definitions of revenue used to confuse an analyst; now they confuse the whole company, in natural language, with confidence. Fixing definitions before the rollout is cheaper than rebuilding trust after it.',
    falsifier: 'Copilot adoption that holds up on estates with duplicated, ownerless metrics.',
    note: 'fix-your-semantic-model-before-copilot',
    status: 'Published',
    area: 'context-layer',
    sources: ['ms-copilot-pbi-fabric', 'msft-fabcon-2026', 'futurum-semantic'],
  },
  {
    n: 3,
    slug: 'synapse-to-fabric-is-a-decision',
    title: 'Synapse to Fabric is a decision, not a lift-and-shift.',
    short: 'Microsoft has set the direction. What you move, rebuild or retire is still your call.',
    argument:
      'Microsoft has announced no retirement date for Synapse, but its direction is Fabric, and new investment follows that direction. Every Synapse estate therefore faces a decision. Made well, workload by workload, it retires fragile pipelines and lands the estate on open formats. Made as a lift-and-shift, it moves the same problems to a new bill.',
    falsifier: 'A renewed Synapse roadmap with meaningful new capability.',
    note: 'synapse-to-fabric-is-a-decision',
    status: 'Published',
    area: 'ai-ready-data',
    sources: ['dom-synapse', 'futurum-msft-q4'],
  },
  {
    n: 4,
    slug: 'metadata-driven-pipelines',
    title: 'Metadata-driven pipelines are the only ones a small team can scale.',
    short: 'One framework configured per source beats a hundred hand-built pipelines that each need a person.',
    argument:
      'Hand-built pipelines scale with headcount: in Fivetran’s 2026 benchmark, data teams spent 53% of engineering time on pipeline maintenance, with 328 pipelines kept running by 35 engineers. A metadata-driven framework scales with configuration: one tested pattern for ingestion, logging, retries, watermarks and replay, and a row of metadata per source. Adding the hundredth source should be a reviewed change to a table, not a project, and the same rows become the start of the lineage and ownership evidence AI needs.',
    falsifier: 'Teams of under ten maintaining hundreds of bespoke pipelines without incident.',
    note: 'metadata-driven-pipelines',
    status: 'Published',
    area: 'ai-ready-data',
    sources: ['fivetran-benchmark-2026', 'ms-adf-metadata-copy', 'dbx-sdp-meta'],
  },
  {
    n: 5,
    slug: 'agents-fail-on-context',
    title: 'Agents don’t fail on reasoning. They fail on context.',
    short: 'Give an agent three definitions of margin and it will confidently choose one.',
    argument:
      'Gartner expects over 40% of agentic AI projects to be cancelled by the end of 2027. Watch an agent fail on enterprise data and the logic is rarely the problem. The inputs are: look-alike tables, unconformed entities, three definitions, stale data and access granted to a service account. On Spider 2.0, built from real enterprise databases, an o1-preview agent solved 21.3% of tasks against 91.2% on the tidier Spider 1.0. Context is the product.',
    falsifier: 'Agent accuracy on enterprise questions that does not improve when definitions and access rules are added.',
    note: 'agents-fail-on-context',
    status: 'Published',
    area: 'context-layer',
    sources: ['gartner-agentic-cancel', 'gartner-semantics-agents', 'spider2-benchmark', 'anthropic-context-engineering', 'owasp-excessive-agency'],
  },
  {
    n: 6,
    slug: 'every-ai-dollar-needs-an-owner',
    title: 'Every AI dollar needs a cost owner.',
    short: 'Data and AI spend without attribution is a budget waiting to be cut.',
    argument:
      'Data and AI spend arrives by meter: DBUs, credits, capacity units and tokens. Budgets are defended by owner and outcome. In the State of FinOps 2026, 98% of respondents manage AI spend, up from 31% in 2024. Spend that cannot be tied to a team and an outcome cannot be defended, so it is the first line cut when budgets tighten. Attribution is what turns AI from a cost into an investment.',
    falsifier: 'AI budgets that survive a downturn without attribution.',
    note: 'every-ai-dollar-needs-a-cost-owner',
    status: 'Published',
    area: 'data-ai-cost-control',
    sources: ['finops-data-2026', 'ciodive-finops-skills', 'gartner-da-finops'],
  },
  {
    n: 7,
    slug: 'governance-is-engineering',
    title: 'Governance is an engineering problem, not a policy document.',
    short: 'Regulators will ask for lineage, access logs and evidence, not slides.',
    argument:
      'The Digital Omnibus moved EU AI Act high-risk obligations to 2 December 2027 for Annex III systems and 2 August 2028 for Annex I. It did not soften them. An authority will test what exists: lineage it can follow, logs kept for at least six months, documentation kept for ten years, oversight it can see. Each is something a data platform either holds or does not. Evidence built into the platform is cheap; evidence reconstructed before an audit is not.',
    falsifier: 'Audits of high-risk AI systems that are satisfied by policy documents alone.',
    note: 'eu-ai-act-for-data-teams',
    status: 'Published',
    area: 'ai-governance',
    sources: ['eu-ai-omnibus-2026', 'iapp-ai-act-records', 'ai-act-art-12', 'ai-act-art-99'],
  },
  {
    n: 8,
    slug: 'one-copy-many-engines',
    title: 'One copy of the data, many engines.',
    short: 'Open table formats end the warehouse-versus-lakehouse argument. The work moves to the layer above.',
    argument:
      'Fabric and Snowflake now query each other’s tables in general availability, Databricks lets any Iceberg engine read and write its managed Iceberg tables, and Snowflake writes to tables that other catalogues own. When every engine can read the same copy, the platform choice matters less and the layer above it, ownership, definitions, access and cost, matters more. A copy between platforms becomes an exception that needs a reason, an owner and an expiry date.',
    falsifier: 'Vendors closing their open-format interoperability, or shared tables proving too slow or ungovernable for production.',
    note: 'one-copy-many-engines',
    status: 'Published',
    area: 'ai-ready-data',
    sources: ['snowflake-fabric-ga', 'databricks-iceberg-v3-ga', 'snowflake-horizon-irc-ga', 'ms-onelake-iceberg'],
  },
];
