import { motion } from 'framer-motion';
import { CyberBackground } from '@/components/CyberBackground';
import { Database, Cpu, Activity, Waves, ArrowRight } from 'lucide-react';
import { SEOHead } from '@/components/SEOHead';
import { Section } from '@/components/Section';
import { ButtonLink } from '@/components/CustomButton';

const caseStudies = [
  {
    id: 'vms',
    title: 'VMS: Visual Management System',
    subtitle: 'Enterprise Flagship',
    duration: '2024 - Present',
    context: 'A FTSE-listed global industrial conglomerate needed to unify fragmented data across 15+ operating companies spanning Europe and Africa. Each opco ran different ERP systems with no shared schema or reporting layer.',
    challenge: 'Legacy systems were siloed across JDE 8.11/9.2, Infor LN, SAP, Rascal, and MS Dynamics 365 CRM. No unified view existed. 20 fragmented dashboards served different teams with inconsistent numbers.',
    approach: [
      'Designed a schema-agnostic, multi-ERP data unification platform using medallion architecture (Bronze > Silver > Gold)',
      'Built 30+ parameterized, metadata-driven ADF pipelines with 10+ parameterized linked services for multi-opco ingestion',
      'Engineered Databricks (PySpark) transformation layer delivering a snowflake schema of 5 facts and 12 dims (primary scope), with broader coverage of ~20 facts and ~40 dims',
      'Implemented CDF-based incremental processing in Silver layer and RLS enforcement at Synapse + Power BI',
      'Established CI/CD across 9 environments (Dev x3 > Test x3 > Pre-Prod > UAT > Prod) with full promotion gates and GDPR governance',
    ],
    outcome: 'Processing 80M+ rows per ETL cycle across a terabyte-scale estate, 3x daily. Consolidated 20 dashboards into 1 unified Power BI report. Onboarded 15 previously invisible opcos. New opco onboarding reduced to 2-3 weeks (known ERP).',
    personalNote: 'This is my magnum opus so far. Started as a solo 4-month pilot where I was the only engineer on the project. Delivered. That success triggered the full 12-month EMEA rollout and I went from solo contributor to leading a team of 5. This system taught me more about engineering than any course or certification ever will.',
    metrics: [
      { value: '80M+', label: 'Rows per ETL cycle' },
      { value: '450+', label: 'Tables processed daily' },
      { value: '15+', label: 'Operating companies' },
      { value: '9', label: 'CI/CD environments' },
    ],
    tags: ['ADF', 'Databricks', 'PySpark', 'Delta Lake', 'Azure Synapse', 'Power BI', 'Terraform', 'DevOps'],
    icon: Database,
  },
  {
    id: 'pipelineiq',
    title: 'PipelineIQ',
    subtitle: 'AI-Powered Pipeline Observability',
    duration: '2025',
    context: 'Production data pipelines running 50+ concurrent Airflow DAG jobs lacked intelligent monitoring. Teams spent ~25 minutes per incident manually triaging failures from raw logs.',
    challenge: 'Raw failure logs are noisy and unstructured. Engineers waste time on manual root cause analysis, and critical SLA breaches go undetected until downstream impact surfaces.',
    approach: [
      'Built a real-time observability platform monitoring 50+ concurrent Airflow DAG jobs with live Grafana dashboards (sub-10s refresh)',
      'Engineered LangChain + GPT-4o log analysis engine that auto-generates structured incident summaries: root cause, affected stage, fix recommendation',
      'Designed intelligent alerting layer delivering fully-written incident reports to Slack and email within 30 seconds of failure',
      'Implemented Redis-backed job state store for sub-second status tracking across concurrent runs',
      'Built Prometheus metrics pipeline: throughput, failure rate trends, anomaly spikes, 30-day rolling window',
    ],
    outcome: 'Cut mean-time-to-diagnosis from ~25 minutes to under 60 seconds. ~91% root cause accuracy across 100+ injected failure scenarios. Sub-30s alerting latency from failure to delivered report.',
    personalNote: 'This started because I was frustrated. I\'d been on-call and spent 40 minutes reading raw logs to find one failed task. I thought "there has to be a better way." There wasn\'t. So I started building one.',
    metrics: [
      { value: '<60s', label: 'Time to diagnosis' },
      { value: '91%', label: 'RCA accuracy' },
      { value: '50+', label: 'Concurrent DAGs' },
      { value: '<30s', label: 'Alert latency' },
    ],
    tags: ['Python', 'LangChain', 'GPT-4o', 'FastAPI', 'Redis', 'Airflow', 'Grafana', 'Prometheus', 'Docker'],
    icon: Activity,
  },
  {
    id: 'querymind',
    title: 'QueryMind',
    subtitle: 'Conversational NL-to-SQL Agent',
    duration: '2025',
    context: 'Business analysts and non-technical stakeholders struggle to extract insights from large analytical datasets. Writing SQL requires training and context that most teams lack.',
    challenge: 'Off-the-shelf NL-to-SQL tools hallucinate columns, generate invalid queries, and lack context awareness. A ~34% invalid SQL rate at baseline makes them unusable for production analytics.',
    approach: [
      'Built a production-grade conversational AI agent translating natural language into executable SQL against a 5M+ row DuckDB analytical dataset',
      'Engineered schema-aware prompt architecture dynamically injecting real table structures at inference time, eliminating hallucinated columns',
      'Implemented multi-turn conversation memory via LangChain session management, stable across 10+ query turns',
      'Added confidence scoring and transparent assumption-flagging on every response',
      'Dockerized with FastAPI backend and Streamlit frontend for one-command deployment',
    ],
    outcome: 'Reduced invalid SQL generation from ~34% baseline to under 3%, a 10x improvement. Multi-turn context retention stable across 10+ turns. 200+ distinct NL query patterns handled.',
    personalNote: 'I watched a PM spend 30 minutes trying to write a SQL query for monthly revenue by region. They knew exactly what they wanted. They just couldn\'t speak the language. That\'s a systems problem, not a people problem.',
    metrics: [
      { value: '10x', label: 'Query validity improvement' },
      { value: '<3%', label: 'Invalid SQL rate' },
      { value: '5M+', label: 'Row dataset' },
      { value: '89%', label: 'Confidence accuracy' },
    ],
    tags: ['Python', 'LangChain', 'GPT-4o', 'DuckDB', 'FastAPI', 'Streamlit', 'HuggingFace', 'Docker'],
    icon: Cpu,
  },
  {
    id: 'streamsentinel',
    title: 'StreamSentinel',
    subtitle: 'Real-Time Streaming + AI Quality',
    duration: '2025',
    context: 'Modern data platforms need real-time capabilities: CDC capture, stream processing, and automated quality monitoring. Most teams bolt these on as afterthoughts.',
    challenge: 'Building a streaming platform that handles late-arriving events, out-of-order processing, and schema drift while maintaining data quality and full lineage is architecturally complex.',
    approach: [
      'Implemented Debezium CDC to capture row-level database changes, streaming through Kafka at 10,000+ events/sec into Apache Flink',
      'Built Flink stateful operators handling late-arriving events, watermark management, and out-of-order processing',
      'Designed AI-powered quality layer: GPT-4o introspects schemas and auto-generates validation rules (null checks, referential integrity, anomaly detection)',
      'Integrated Great Expectations as execution engine with auto-regenerating rules on schema change',
      'Added Apache Atlas for end-to-end data lineage across 6 pipeline stages, with Delta Lake sink for ACID guarantees and time-travel',
    ],
    outcome: 'End-to-end CDC-to-dashboard latency under 2 seconds. Sustaining 10,000+ events/sec with zero data loss. AI-generated quality rules covering 95%+ of standard validation scenarios.',
    personalNote: 'After 2 years of batch-first systems, I kept hitting the same wall: "can we get this faster?" I built this to learn what real-time engineering actually feels like when the data never stops arriving.',
    metrics: [
      { value: '<2s', label: 'E2E latency' },
      { value: '10K+', label: 'Events per second' },
      { value: '95%+', label: 'Quality rule coverage' },
      { value: '6', label: 'Lineage stages' },
    ],
    tags: ['Debezium', 'Kafka', 'Flink', 'Delta Lake', 'GPT-4o', 'Great Expectations', 'Apache Atlas', 'Docker'],
    icon: Waves,
  },
];

const SystemsPage = () => {
  return (
    <>
      <SEOHead
        title="Systems & Case Studies"
        description="Deep dives into enterprise data platforms, AI-powered observability, and production systems I've designed and shipped."
        path="/systems"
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
              Systems I've built.
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              Not mock-ups. Not concepts. These are real systems with real users, real constraints, and real lessons learned. The kind where if something breaks, actual people notice.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Case Studies */}
      <Section>
        <div className="space-y-20 md:space-y-28">
          {caseStudies.map((study, index) => (
            <motion.article
              key={study.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5 }}
              className="group"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                {/* Left column - Meta */}
                <div className="lg:col-span-4">
                  <div className="lg:sticky lg:top-32">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 rounded-lg bg-primary/10 text-primary">
                        <study.icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-mono tracking-widest uppercase text-muted-foreground">
                        {study.duration}
                      </span>
                    </div>
                    <h2 className="font-display text-2xl md:text-3xl text-foreground mb-1">
                      {study.title}
                    </h2>
                    <p className="text-sm text-primary/80 font-medium mb-4">{study.subtitle}</p>

                    {/* Metrics grid */}
                    {study.metrics && (
                      <div className="grid grid-cols-2 gap-3 mb-5">
                        {study.metrics.map((m) => (
                          <div key={m.label} className="p-3 rounded-lg bg-muted/50 border border-border/50">
                            <div className="font-display text-lg text-primary font-semibold">{m.value}</div>
                            <div className="text-[11px] text-muted-foreground">{m.label}</div>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="flex flex-wrap gap-1.5">
                      {study.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 text-[10px] font-mono font-medium bg-muted text-muted-foreground rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right column - Content */}
                <div className="lg:col-span-8 space-y-7">
                  {/* Personal note */}
                  {study.personalNote && (
                    <div className="p-4 bg-primary/5 border border-primary/15 rounded-lg">
                      <h3 className="text-xs font-mono font-medium uppercase tracking-wider text-primary mb-1.5">
                        The Real Story
                      </h3>
                      <p className="text-sm text-foreground/80 italic">{study.personalNote}</p>
                    </div>
                  )}

                  <div>
                    <h3 className="text-xs font-mono font-medium uppercase tracking-wider text-primary mb-2">
                      Context
                    </h3>
                    <p className="text-muted-foreground">{study.context}</p>
                  </div>

                  <div>
                    <h3 className="text-xs font-mono font-medium uppercase tracking-wider text-primary mb-2">
                      Challenge
                    </h3>
                    <p className="text-muted-foreground">{study.challenge}</p>
                  </div>

                  <div>
                    <h3 className="text-xs font-mono font-medium uppercase tracking-wider text-primary mb-3">
                      Approach
                    </h3>
                    <ul className="space-y-2.5">
                      {study.approach.map((item, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary/50 shrink-0" />
                          <span className="text-muted-foreground text-sm leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-5 bg-muted/50 border border-border rounded-lg">
                    <h3 className="text-xs font-mono font-medium uppercase tracking-wider text-primary mb-2">
                      Outcome
                    </h3>
                    <p className="text-foreground font-medium text-sm leading-relaxed">{study.outcome}</p>
                  </div>
                </div>
              </div>

              {index < caseStudies.length - 1 && (
                <div className="mt-20 md:mt-28 border-t border-border" />
              )}
            </motion.article>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section muted className="text-center">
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
    </>
  );
};

export default SystemsPage;
