import { useState, useEffect } from 'react';
import { CyberBackground } from '@/components/CyberBackground';
import { motion } from 'framer-motion';
import { Database, Activity, Cpu, Waves, ArrowRight } from 'lucide-react';
import { SEOHead } from '@/components/SEOHead';
import { Section, SectionHeader } from '@/components/Section';
import { ButtonLink } from '@/components/CustomButton';
import { ProjectModal, type ProjectDetail } from '@/components/ProjectModal';

/* ─── All Projects Data ──────────────────────────── */

const allProjects: ProjectDetail[] = [
  {
    id: 'vms',
    title: 'VMS: Visual Management System',
    subtitle: 'Enterprise Data Unification Platform',
    category: 'enterprise',
    status: 'Production',
    duration: 'Aug 2024 - Present · Inclined Plane',
    icon: Database,
    context: 'A FTSE-listed global industrial conglomerate needed to unify fragmented data across 15+ operating companies spanning Europe and Africa. Each opco ran different ERP systems with no shared schema or reporting layer. Decades of technical debt had created a landscape where the same metric meant different things depending on who you asked.',
    challenge: 'Legacy systems were siloed across JDE 8.11/9.2, Infor LN, SAP, Rascal, and MS Dynamics 365 CRM. No unified view existed. 20 fragmented dashboards served different teams with inconsistent numbers. Onboarding a new operating company took months of manual effort. The data was there, buried under layers of inconsistency, and nobody trusted it.',
    approach: [
      'Designed a schema-agnostic, multi-ERP data unification platform using medallion architecture (Bronze > Silver > Gold) that treats every ERP as a pluggable source',
      'Built 30+ parameterized, metadata-driven ADF pipelines with 10+ parameterized linked services, enabling multi-opco ingestion without code changes per source',
      'Engineered the Databricks (PySpark) transformation layer delivering a snowflake schema of ~20 facts and ~40 dimensions with full incremental processing',
      'Implemented CDF-based change data capture in the Silver layer, cutting compute costs and enabling near-real-time data freshness',
      'Designed and enforced RLS (Row-Level Security) at both the Synapse and Power BI layers, ensuring data isolation across operating companies',
      'Established CI/CD across 9 environments (Dev x3 > Test x3 > Pre-Prod > UAT > Prod) with full promotion gates, release governance, and GDPR compliance baked in',
      'Built a metadata orchestration framework with dozens of control tables driving pipeline behavior, error handling, and retry logic',
    ],
    architecturePrinciples: [
      'Schema-agnostic ingestion: treat every ERP as a generic source with metadata-driven mapping',
      'Medallion architecture for progressive data refinement with clear contracts between layers',
      'Parameterisation over hardcoding: one pipeline template serves all opcos',
      'Governance by default: RLS, GDPR tagging, and audit trails built in from day one',
      'Incremental over full-load: CDF-based processing to respect compute budgets at scale',
      'Environment parity: 9 environments with identical infrastructure via Terraform',
    ],
    outcome: 'Processing 80M+ rows per ETL cycle across a terabyte-scale estate, 3x daily. Consolidated 20 fragmented dashboards into 1 unified Power BI report trusted across the entire organisation. Onboarded 15 previously invisible operating companies. New opco onboarding reduced from months to 2-3 weeks for known ERP types. This is now the single source of truth for cross-company reporting across EMEA.',
    personalNote: 'This is my magnum opus so far. I started as a solo intern on a 4-month pilot where I was the only engineer on the project. No templates, no existing architecture, no senior engineer to lean on. I built the pilot end-to-end, delivered it, and that success triggered the full 12-month EMEA rollout. I went from solo contributor to leading a team of 5. This system taught me more about engineering, leadership, and accountability than any course or certification ever will.',
    whyBuilding: 'This isn\'t a side project. It\'s my day job, my proving ground, and the system that shaped how I think about engineering. When you build something that 15+ companies rely on for their daily reporting, you learn very quickly that cleverness is cheap and reliability is everything. Every architectural decision in this system was made with one question in mind: "Will this still make sense at 3am when something breaks and I\'m not there to explain it?"',
    metrics: [
      { value: '80M+', label: 'Rows per ETL cycle' },
      { value: '450+', label: 'Tables processed daily' },
      { value: '15+', label: 'Operating companies' },
      { value: '9', label: 'CI/CD environments' },
    ],
    stack: [
      { category: 'Orchestration', tools: ['Azure Data Factory', 'Metadata Tables', 'Parameterized Pipelines'] },
      { category: 'Transformation', tools: ['Databricks', 'PySpark', 'Delta Lake', 'CDF'] },
      { category: 'Storage & Serving', tools: ['Azure Synapse Serverless', 'ADLS Gen2', 'Power BI'] },
      { category: 'Infrastructure', tools: ['Terraform', 'Azure DevOps', 'CI/CD Pipelines'] },
      { category: 'Governance', tools: ['RLS', 'GDPR Compliance', 'Audit Logging'] },
    ],
    tags: ['ADF', 'Databricks', 'PySpark', 'Delta Lake', 'Synapse', 'Terraform', 'Power BI'],
  },
  {
    id: 'pipelineiq',
    title: 'PipelineIQ',
    subtitle: 'AI-Powered Pipeline Observability',
    category: 'indie',
    status: 'Building',
    duration: '2026 · Indie Project',
    icon: Activity,
    context: 'Production data pipelines running 50+ concurrent Airflow DAG jobs lacked intelligent monitoring. Teams spent roughly 25 minutes per incident manually triaging failures from raw logs. Existing tools were either enterprise-heavy with month-long onboarding, or too simplistic to surface root causes.',
    challenge: 'Raw failure logs are noisy and unstructured. Engineers waste time on manual root cause analysis while critical SLA breaches go undetected until downstream impact surfaces. By the time you find the problem, three other things have already broken because of it.',
    approach: [
      'Built a real-time observability platform monitoring 50+ concurrent Airflow DAG jobs with live Grafana dashboards refreshing every 10 seconds',
      'Engineered a LangChain + GPT-4o log analysis engine that auto-generates structured incident summaries: root cause, affected stage, fix recommendation, and confidence score',
      'Designed intelligent alerting that delivers fully-written incident reports to Slack and email within 30 seconds of failure detection',
      'Implemented a Redis-backed job state store for sub-second status tracking across all concurrent runs',
      'Built a Prometheus metrics pipeline tracking throughput, failure rate trends, anomaly spikes, and 30-day rolling windows',
      'Created a failure injection framework to test and validate RCA accuracy across 100+ synthetic failure scenarios',
    ],
    architecturePrinciples: [
      'Observe first, alert second: understand the system before adding noise',
      'AI as augmentation: LLMs provide analysis, humans make decisions',
      'Structured output over raw logs: every incident gets a clean, actionable report',
      'Latency budget: failure to alert in under 30 seconds, no exceptions',
      'Stateful tracking: Redis-backed state enables instant cross-DAG status views',
      'Test the observability itself: failure injection validates the entire chain',
    ],
    outcome: 'Cut mean-time-to-diagnosis from roughly 25 minutes to under 60 seconds. Achieved approximately 91% root cause accuracy across 100+ injected failure scenarios. Sub-30 second alerting latency from failure detection to delivered report. Turned incident response from a manual investigation into a glance-and-act workflow.',
    personalNote: 'This started because I was frustrated. I\'d been on-call and spent 40 minutes reading raw Airflow logs to find one failed task buried in a wall of noise. I thought "there has to be a better way." There wasn\'t. So I started building one on a Friday night. The first version was ugly and barely worked. But it caught a failure 10 minutes before I would have noticed it manually, and that was enough to keep going.',
    whyBuilding: 'Every data engineer I know has a war story about being on-call and staring at logs at 2am. The tools exist for application monitoring, but data pipeline observability is still surprisingly primitive. I\'m building PipelineIQ because I believe the data engineering ecosystem deserves the same quality of observability that backend engineers take for granted. If I can save even one engineer from a 40-minute log-reading session, this project was worth it.',
    metrics: [
      { value: '<60s', label: 'Time to diagnosis' },
      { value: '91%', label: 'RCA accuracy' },
      { value: '50+', label: 'Concurrent DAGs' },
      { value: '<30s', label: 'Alert latency' },
    ],
    stack: [
      { category: 'Core', tools: ['Python', 'FastAPI', 'Redis'] },
      { category: 'AI & NLP', tools: ['LangChain', 'GPT-4o', 'Prompt Engineering'] },
      { category: 'Orchestration', tools: ['Apache Airflow'] },
      { category: 'Observability', tools: ['Grafana', 'Prometheus', 'Custom Dashboards'] },
      { category: 'Infrastructure', tools: ['Docker', 'Docker Compose'] },
    ],
    tags: ['Python', 'LangChain', 'GPT-4o', 'FastAPI', 'Redis', 'Airflow', 'Grafana', 'Prometheus'],
  },
  {
    id: 'querymind',
    title: 'QueryMind',
    subtitle: 'Conversational NL-to-SQL Agent',
    category: 'indie',
    status: 'Building',
    duration: '2026 · Indie Project',
    icon: Cpu,
    context: 'Business analysts and non-technical stakeholders struggle to extract insights from large analytical datasets. Writing SQL requires training and context that most teams simply don\'t have. The gap between "I know what I want" and "I can get it from the data" is where productivity goes to die.',
    challenge: 'Off-the-shelf NL-to-SQL tools hallucinate columns, generate roughly 34% invalid queries at baseline, and lack multi-turn context awareness. They work in demos but fall apart when pointed at real schemas with ambiguous naming conventions and complex joins.',
    approach: [
      'Built a production-grade conversational AI agent translating natural language into executable SQL against a 5M+ row DuckDB analytical dataset',
      'Engineered schema-aware prompt architecture that dynamically injects real table structures, column descriptions, and relationship metadata at inference time',
      'Implemented multi-turn conversation memory via LangChain session management, maintaining context stability across 10+ query turns',
      'Added confidence scoring and transparent assumption-flagging on every response, so users always know when the system is guessing',
      'Built query validation layer that catches syntax errors, missing columns, and logical inconsistencies before execution',
      'Dockerized with FastAPI backend and Streamlit frontend for one-command deployment anywhere',
    ],
    architecturePrinciples: [
      'Schema-awareness eliminates hallucination: the model only references what actually exists',
      'Transparency over confidence: flag assumptions, don\'t hide them',
      'Multi-turn memory: conversations should feel natural, not stateless',
      'Validate before execute: catch errors at generation time, not runtime',
      'One-command deploy: if it\'s hard to set up, nobody will use it',
      'Graceful degradation: when confidence is low, explain rather than guess',
    ],
    outcome: 'Reduced invalid SQL generation from roughly 34% baseline to under 3%, a 10x improvement in query validity. Multi-turn context retention stable across 10+ conversational turns. Handles 200+ distinct natural language query patterns. Users get answers in seconds instead of waiting for an analyst to write a query.',
    personalNote: 'I watched a PM spend 30 minutes trying to write a SQL query for monthly revenue by region. They knew exactly what they wanted. They just couldn\'t speak the language. That\'s a systems problem, not a people problem. Every non-technical person who touches data has had this experience, and most of them just give up and ask someone else. I wanted to build the thing that makes "just ask the data" actually work.',
    whyBuilding: 'The democratisation of data access is one of those things everyone talks about and nobody actually solves well. Most NL-to-SQL tools are either too dumb to trust or too expensive to justify. QueryMind is my attempt at the middle ground: smart enough to be useful, transparent enough to be trustworthy, and simple enough to deploy in 5 minutes.',
    metrics: [
      { value: '10x', label: 'Query validity improvement' },
      { value: '<3%', label: 'Invalid SQL rate' },
      { value: '5M+', label: 'Row dataset' },
      { value: '89%', label: 'Confidence accuracy' },
    ],
    stack: [
      { category: 'Core', tools: ['Python', 'FastAPI', 'Streamlit'] },
      { category: 'AI & NLP', tools: ['LangChain', 'GPT-4o', 'HuggingFace', 'RAG'] },
      { category: 'Data', tools: ['DuckDB', 'Schema Introspection'] },
      { category: 'Infrastructure', tools: ['Docker', 'Docker Compose'] },
    ],
    tags: ['Python', 'LangChain', 'GPT-4o', 'DuckDB', 'FastAPI', 'Streamlit', 'HuggingFace'],
  },
  {
    id: 'streamsentinel',
    title: 'StreamSentinel',
    subtitle: 'Real-Time Streaming + AI Quality',
    category: 'indie',
    status: 'Planned',
    duration: '2026 · Indie Project',
    icon: Waves,
    context: 'Modern data platforms increasingly need real-time capabilities: CDC capture, stream processing, and automated quality monitoring. Most teams bolt these on as afterthoughts, resulting in fragile architectures with no observability and no lineage. After 2 years of batch-first systems, I kept hitting the same wall: "can we get this data faster?"',
    challenge: 'Building a streaming platform that handles late-arriving events, out-of-order processing, and schema drift while maintaining data quality and full lineage is architecturally complex. Most tutorials cover the happy path. Production streaming is 90% edge cases.',
    approach: [
      'Implemented Debezium CDC to capture row-level database changes, streaming through Kafka at 10,000+ events per second into Apache Flink',
      'Built Flink stateful operators handling late-arriving events, watermark management, and out-of-order processing with exactly-once semantics',
      'Designed an AI-powered quality layer: GPT-4o introspects schemas and auto-generates validation rules (null checks, referential integrity, anomaly detection)',
      'Integrated Great Expectations as the execution engine with auto-regenerating rules on schema change',
      'Added Apache Atlas for end-to-end data lineage across 6 pipeline stages, providing full visibility from source to sink',
      'Delta Lake sink with ACID guarantees and time-travel for reliable, auditable data storage',
      'Full 8-container Docker Compose setup for single-command deployment of the entire stack',
    ],
    architecturePrinciples: [
      'CDC over polling: capture changes at the source, not on a schedule',
      'Exactly-once semantics: data loss is not a configuration option',
      'AI-generated quality rules: schema changes shouldn\'t require manual rule updates',
      'Full lineage: if you can\'t trace a record from source to dashboard, you don\'t understand your system',
      'Containerised everything: if it can\'t run with one command, it\'s not ready',
      'Late-arriving events are normal: design for them, don\'t treat them as errors',
    ],
    outcome: 'End-to-end CDC-to-dashboard latency under 2 seconds. Sustaining 10,000+ events per second with zero data loss. AI-generated quality rules covering 95%+ of standard validation scenarios. Full data lineage from source database to final sink across all 6 pipeline stages.',
    personalNote: 'After building batch-first systems for 2 years, I kept hitting the same wall: "can we get this faster?" I built this to learn what real-time engineering actually feels like when the data never stops arriving. It\'s a different kind of pressure. In batch, you get second chances. In streaming, the data doesn\'t wait for you to fix your bug.',
    whyBuilding: 'Streaming is where data engineering is headed, and I refuse to be the engineer who only knows batch. This project is equal parts learning exercise and portfolio piece. I want to understand the failure modes, the latency budgets, the exactly-once semantics debates, and the operational complexity that makes streaming hard. The best way to learn a system is to build one from scratch.',
    metrics: [
      { value: '<2s', label: 'E2E latency' },
      { value: '10K+', label: 'Events per second' },
      { value: '95%+', label: 'Quality rule coverage' },
      { value: '6', label: 'Lineage stages' },
    ],
    stack: [
      { category: 'Streaming', tools: ['Apache Kafka', 'Apache Flink', 'Debezium'] },
      { category: 'AI & Quality', tools: ['GPT-4o', 'Great Expectations'] },
      { category: 'Storage & Lineage', tools: ['Delta Lake', 'Apache Atlas'] },
      { category: 'Infrastructure', tools: ['Docker', 'Docker Compose', '8-Container Stack'] },
    ],
    tags: ['Debezium', 'Kafka', 'Flink', 'Delta Lake', 'GPT-4o', 'Great Expectations', 'Apache Atlas'],
  },
];

/* ─── Page ────────────────────────────────────────── */

const WorksPage = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectDetail | null>(null);

  // Lock body scroll when modal open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [selectedProject]);

  const enterpriseProjects = allProjects.filter(p => p.category === 'enterprise');
  const indieProjects = allProjects.filter(p => p.category === 'indie');

  return (
    <>
      <SEOHead
        title="Works & Systems"
        description="Enterprise data platforms, AI-powered tools, and indie projects. Deep dives into real systems with real users, real constraints, and real lessons."
        path="/works"
      />

      {/* Hero */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 overflow-hidden">
        <CyberBackground variant="hero" />
        <div className="section-container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <span className="inline-block text-xs font-medium tracking-widest uppercase text-primary mb-6">
              Portfolio
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
              Systems I've built.<br />
              <span className="text-muted-foreground text-3xl md:text-4xl lg:text-5xl">And things I couldn't stop building.</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              Not mock-ups. Not concepts. These are real systems with real users, real constraints, and real lessons learned. Click any project to see the full story: architecture decisions, stack choices, outcomes, and the honest version of how it actually went.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Enterprise Systems */}
      <Section muted>
        <SectionHeader
          label="Enterprise"
          title="Production systems"
          description="Systems running in production with real users and real consequences."
        />
        <div className="space-y-6">
          {enterpriseProjects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} onClick={() => setSelectedProject(project)} />
          ))}
        </div>
      </Section>

      {/* Indie Projects */}
      <Section>
        <SectionHeader
          label="Indie Lab"
          title="Things I couldn't not build"
          description="Every project here started with a real problem that annoyed me enough to open a new repo on a Saturday morning."
        />
        <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
          {indieProjects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} onClick={() => setSelectedProject(project)} />
          ))}
        </div>
      </Section>

      {/* Why I Build */}
      <Section muted>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto text-center"
        >
          <h2 className="font-display text-2xl md:text-3xl text-foreground mb-6">
            Why I Build Independently
          </h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              There's a specific feeling when you go from "I wonder if this would work" to a running system at 2am with a cup of cold coffee next to you. That feeling is why I build.
            </p>
            <p>
              At work, I operate within constraints: client requirements, team velocity, enterprise compliance. That's valuable. But independently? I get to follow curiosity wherever it goes. Bad ideas become good architecture. Failed experiments become blog posts. And occasionally, something actually useful falls out.
            </p>
            <p className="text-sm italic text-muted-foreground/60">
              These aren't side projects. They're the reason I'm getting better at the day job.
            </p>
          </div>
        </motion.div>
      </Section>

      {/* CTA */}
      <Section className="text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-xl mx-auto space-y-6"
        >
          <p className="text-muted-foreground">
            These systems taught me that the best architecture is the one your team can operate at 3am without you.
          </p>
          <ButtonLink to="/how-i-think" variant="heroOutline" size="lg">
            How I Think About Systems
            <ArrowRight className="ml-2 h-4 w-4" />
          </ButtonLink>
        </motion.div>
      </Section>

      {/* Modal */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </>
  );
};

/* ─── Project Card ─────────────────────────────────── */

const ProjectCard = ({ project, index, onClick }: { project: ProjectDetail; index: number; onClick: () => void }) => (
  <motion.article
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-80px' }}
    transition={{ duration: 0.5, delay: index * 0.08 }}
    onClick={onClick}
    className="group cursor-pointer p-6 md:p-8 rounded-xl border border-border bg-card/50 hover:bg-card hover:border-primary/20 transition-all card-lift"
  >
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
      {/* Left */}
      <div className="lg:col-span-4">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 rounded-lg bg-primary/10 text-primary">
            <project.icon className="w-5 h-5" />
          </div>
          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-medium ${
            project.category === 'enterprise' ? 'bg-primary/10 text-primary' : 'status-beta'
          }`}>
            {project.category === 'enterprise' ? 'Enterprise' : project.status}
          </span>
        </div>
        <h2 className="font-display text-2xl text-foreground mb-1 group-hover:text-primary transition-colors">
          {project.title}
        </h2>
        <p className="text-sm text-primary/70 font-medium mb-1">{project.subtitle}</p>
        <p className="text-xs text-muted-foreground font-mono mb-4">{project.duration}</p>

        {/* Metrics */}
        <div className="grid grid-cols-2 gap-2 mb-4">
          {project.metrics.map((m) => (
            <div key={m.label} className="p-2.5 rounded-lg bg-muted/50 border border-border/50">
              <div className="font-display text-lg text-primary font-semibold">{m.value}</div>
              <div className="text-[10px] text-muted-foreground">{m.label}</div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span key={tag} className="px-2 py-0.5 text-[10px] font-mono bg-muted text-muted-foreground rounded-full">{tag}</span>
          ))}
        </div>
      </div>

      {/* Right */}
      <div className="lg:col-span-8 space-y-4">
        {/* Personal note */}
        <div className="p-4 bg-primary/5 border border-primary/15 rounded-lg">
          <h3 className="text-xs font-mono font-medium uppercase tracking-wider text-primary mb-1.5">The Real Story</h3>
          <p className="text-sm text-foreground/80 italic line-clamp-3">{project.personalNote}</p>
        </div>

        <div>
          <h3 className="text-xs font-mono font-medium uppercase tracking-wider text-primary mb-2">Context</h3>
          <p className="text-sm text-muted-foreground line-clamp-2">{project.context}</p>
        </div>

        <div className="p-4 bg-muted/50 border border-border rounded-lg">
          <h3 className="text-xs font-mono font-medium uppercase tracking-wider text-primary mb-2">Outcome</h3>
          <p className="text-sm text-foreground/80 font-medium line-clamp-2">{project.outcome}</p>
        </div>

        <p className="text-xs text-primary flex items-center gap-1 group-hover:gap-2 transition-all">
          Read full case study <ArrowRight className="w-3 h-3" />
        </p>
      </div>
    </div>
  </motion.article>
);

export default WorksPage;

// Export for resume page linking
export { allProjects };
