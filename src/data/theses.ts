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
      'Hand-built pipelines scale with headcount. A metadata-driven framework scales with configuration: one tested pattern for ingestion, logging, retries and replay, and a row of metadata per source. Adding the hundredth source should be a pull request, not a project. That is how two to ten people run an enterprise estate.',
    falsifier: 'Teams of under ten maintaining hundreds of bespoke pipelines without incident.',
    status: 'Planned',
    area: 'ai-ready-data',
    sources: [],
  },
  {
    n: 5,
    slug: 'agents-fail-on-context',
    title: 'Agents don’t fail on reasoning. They fail on context.',
    short: 'Give an agent three definitions of margin and it will confidently choose one.',
    argument:
      'Gartner expects over 40% of agentic AI projects to be cancelled by the end of 2027, on cost, unclear value or weak risk controls. Watch an agent fail on enterprise data and the pattern is rarely bad logic. It is ambiguity: similar tables, unconformed entities, no owner, no access rule. Context is the product.',
    falsifier: 'Agent accuracy on enterprise questions that does not improve when definitions and access rules are added.',
    status: 'Planned',
    area: 'context-layer',
    sources: ['gartner-agentic-cancel', 'gartner-assistive-ai'],
  },
  {
    n: 6,
    slug: 'every-ai-dollar-needs-an-owner',
    title: 'Every AI dollar needs a cost owner.',
    short: 'Data and AI spend without attribution is a budget waiting to be cut.',
    argument:
      'The State of FinOps 2026 found 98% of FinOps teams now manage AI spend, up from 31% two years earlier, and AI cost management is the most desired skillset. Spend that cannot be tied to a team and an outcome cannot be defended. Attribution is what turns AI from a cost into an investment.',
    falsifier: 'AI budgets that survive a downturn without attribution.',
    status: 'Planned',
    area: 'data-ai-cost-control',
    sources: ['lf-finops-2026', 'finops-2026', 'gartner-da-finops'],
  },
  {
    n: 7,
    slug: 'governance-is-engineering',
    title: 'Governance is an engineering problem, not a policy document.',
    short: 'Regulators will ask for lineage, access logs and evidence, not slides.',
    argument:
      'EU AI Act high-risk obligations, data governance among them, apply from 2 December 2027 under Annex III and August 2028 under Annex I. An auditor tests what exists: lineage that can be queried, access that is enforced, logs that are kept. Evidence built into the platform is cheap; evidence reconstructed before an audit is not.',
    falsifier: 'Audits of high-risk AI systems that are satisfied by policy documents alone.',
    status: 'Planned',
    area: 'ai-governance',
    sources: ['csa-ai-act', 'fpf-ai-act'],
  },
  {
    n: 8,
    slug: 'one-copy-many-engines',
    title: 'One copy of the data, many engines.',
    short: 'Open table formats end the warehouse-versus-lakehouse argument. The work moves to the layer above.',
    argument:
      'OneLake and Snowflake now read each other’s Iceberg tables, and Fabric serves Delta tables as Iceberg. When every engine can read the same copy, the platform choice matters less and the layer above it, definitions, access and cost, matters more. Copying data between platforms becomes a design smell.',
    falsifier: 'Vendors closing their open-format interoperability.',
    status: 'Planned',
    area: 'ai-ready-data',
    sources: ['fabric-snowflake', 'fabric-iceberg'],
  },
];
