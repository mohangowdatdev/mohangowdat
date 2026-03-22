import { motion } from 'framer-motion';
import { Activity, MessageSquare, Waves } from 'lucide-react';
import { SEOHead } from '@/components/SEOHead';
import { Section } from '@/components/Section';

const works = [
  {
    id: 'pipelineiq',
    title: 'PipelineIQ',
    tagline: 'AI-Powered Pipeline Observability',
    status: 'Building',
    statusClass: 'status-beta',
    problem: 'Production pipelines fail silently. Engineers spend ~25 minutes per incident manually triaging failures from raw, unstructured logs. Existing monitoring tools are enterprise-heavy or require extensive setup.',
    solution: 'Real-time observability platform with LangChain + GPT-4o powered log analysis that auto-generates structured incident summaries, fires Slack alerts within 30 seconds, and tracks 50+ concurrent Airflow DAGs on live Grafana dashboards.',
    stack: ['Python', 'LangChain', 'GPT-4o', 'FastAPI', 'Redis', 'Airflow', 'Grafana', 'Prometheus', 'Docker'],
    highlights: [
      'MTTD reduced from ~25min to <60 seconds',
      '~91% root cause accuracy across 100+ failure scenarios',
      'Sub-30s alerting from failure to delivered report',
      'Redis-backed sub-second job state tracking',
    ],
    icon: Activity,
  },
  {
    id: 'querymind',
    title: 'QueryMind',
    tagline: 'Conversational NL-to-SQL Agent',
    status: 'Building',
    statusClass: 'status-beta',
    problem: 'Business analysts struggle to extract insights from large datasets. Off-the-shelf NL-to-SQL tools hallucinate columns, generate ~34% invalid queries, and lack multi-turn context.',
    solution: 'Production-grade conversational agent with schema-aware prompt architecture that dynamically injects real table structures, eliminating hallucinations. Runs live against a 5M+ row DuckDB dataset with confidence scoring on every response.',
    stack: ['Python', 'LangChain', 'GPT-4o', 'DuckDB', 'FastAPI', 'Streamlit', 'HuggingFace', 'Docker'],
    highlights: [
      '10x improvement in query validity (34% to <3% invalid)',
      'Multi-turn memory stable across 10+ query turns',
      '200+ distinct NL query patterns handled',
      '89% accuracy on ambiguous scenario flagging',
    ],
    icon: MessageSquare,
  },
  {
    id: 'streamsentinel',
    title: 'StreamSentinel',
    tagline: 'Real-Time Streaming + AI Quality',
    status: 'Planned',
    statusClass: 'status-planning',
    problem: 'Real-time data platforms need CDC capture, stream processing, and automated quality monitoring. Most teams bolt these on as afterthoughts, leading to fragile architectures with no lineage.',
    solution: 'End-to-end streaming platform using Debezium CDC through Kafka into Flink, with GPT-4o auto-generating quality rules and Apache Atlas providing full data lineage across 6 pipeline stages.',
    stack: ['Debezium', 'Kafka', 'Flink', 'Delta Lake', 'GPT-4o', 'Great Expectations', 'Apache Atlas', 'Docker'],
    highlights: [
      'CDC-to-dashboard latency under 2 seconds',
      '10K+ events/sec with zero data loss',
      'AI-generated quality rules covering 95%+ scenarios',
      '8-container Docker Compose, single command deploy',
    ],
    icon: Waves,
  },
];

const WorksPage = () => {
  return (
    <>
      <SEOHead
        title="Indie Works"
        description="Independent AI and data engineering tools I'm building. From pipeline observability to NL-to-SQL agents, solving real problems in the data space."
        path="/works"
      />

      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <span className="inline-block text-xs font-medium tracking-widest uppercase text-primary mb-6">
              Indie Lab
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
              What I'm Building
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              Independent projects built to solve real problems I've encountered in production. Each represents end-to-end ownership: architecture to deployment.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Works */}
      <Section>
        <div className="grid grid-cols-1 gap-8 md:gap-10">
          {works.map((work, index) => (
            <motion.article
              key={work.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group p-6 md:p-8 lg:p-10 rounded-xl border border-border bg-card/50 hover:bg-card transition-all duration-300 card-lift"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Header */}
                <div className="lg:col-span-4">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary">
                      <work.icon className="w-5 h-5" />
                    </div>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${work.statusClass}`}>
                      {work.status}
                    </span>
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl text-foreground mb-1 group-hover:text-primary transition-colors">
                    {work.title}
                  </h2>
                  <p className="text-sm text-primary/70 font-medium mb-4">{work.tagline}</p>

                  <div className="flex flex-wrap gap-1.5">
                    {work.stack.map((t) => (
                      <span key={t} className="px-2 py-0.5 text-[10px] font-mono bg-muted text-muted-foreground rounded-full">{t}</span>
                    ))}
                  </div>
                </div>

                {/* Content */}
                <div className="lg:col-span-8 space-y-5">
                  <div>
                    <h3 className="text-xs font-mono font-medium uppercase tracking-wider text-primary mb-2">Problem</h3>
                    <p className="text-muted-foreground text-sm">{work.problem}</p>
                  </div>

                  <div>
                    <h3 className="text-xs font-mono font-medium uppercase tracking-wider text-primary mb-2">Solution</h3>
                    <p className="text-muted-foreground text-sm">{work.solution}</p>
                  </div>

                  <div className="p-4 bg-muted/30 border border-border/50 rounded-lg">
                    <h3 className="text-xs font-mono font-medium uppercase tracking-wider text-primary mb-3">Key Outcomes</h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {work.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary/60 shrink-0" />
                          <span className="text-foreground/80">{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </Section>

      {/* Philosophy */}
      <Section muted className="text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <h2 className="font-display text-2xl md:text-3xl text-foreground mb-6">
            Why I Build Independently
          </h2>
          <p className="text-muted-foreground mb-4">
            Building end-to-end teaches what no role in a large organization can. From architecture to deployment, from user experience to observability. Owning the full lifecycle builds intuition that transfers to any leadership role.
          </p>
          <p className="text-muted-foreground">
            These aren't side projects. They're deliberate investments in depth, shipped to learn, not to demo.
          </p>
        </motion.div>
      </Section>
    </>
  );
};

export default WorksPage;
