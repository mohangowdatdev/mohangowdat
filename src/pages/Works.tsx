import { motion } from 'framer-motion';
import { Activity, MessageSquare, Waves, ArrowRight } from 'lucide-react';
import { SEOHead } from '@/components/SEOHead';
import { Section } from '@/components/Section';
import { ButtonLink } from '@/components/CustomButton';

const works = [
  {
    id: 'pipelineiq',
    title: 'PipelineIQ',
    tagline: 'AI-Powered Pipeline Observability',
    status: 'Building',
    statusClass: 'status-beta',
    backstory: 'Born out of a Friday night incident where I spent 40 minutes reading through raw Airflow logs trying to find a single failed task. I thought, "there has to be a better way." There wasn\'t. So I\'m building it.',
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
    backstory: 'Watched a product manager struggle for 30 minutes trying to write a SQL query to get monthly revenue by region. They knew exactly what they wanted - they just couldn\'t speak the language. That stuck with me.',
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
    backstory: 'After building batch-first systems for 2 years, I kept hitting the same wall: "can we get this data faster?" This is me learning to build the real-time systems I keep wanting to reach for.',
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
              Stuff I'm building<br />
              <span className="text-muted-foreground text-3xl md:text-4xl lg:text-5xl">because I couldn't not.</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              These aren't portfolio filler. Every project here started with a real problem that annoyed me enough to open a new repo on a Saturday morning. Some are almost ready. Some are still messy. All are honest.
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

                  {/* Backstory */}
                  <div className="p-3 bg-muted/30 border border-border/50 rounded-lg mb-4">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-primary/60 block mb-1">Origin story</span>
                    <p className="text-xs text-muted-foreground/80 italic leading-relaxed">{work.backstory}</p>
                  </div>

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

      {/* Why I Build Independently */}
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
              At work, I operate within constraints - client requirements, team velocity, enterprise compliance. That's valuable. But independently? I get to follow curiosity wherever it goes. Bad ideas become good architecture. Failed experiments become blog posts. And occasionally, something actually useful falls out.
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
          className="max-w-xl mx-auto"
        >
          <p className="text-muted-foreground mb-6">
            Want to see how I think about systems at enterprise scale?
          </p>
          <ButtonLink to="/systems" variant="heroOutline" size="lg">
            View Case Studies
            <ArrowRight className="ml-2 h-4 w-4" />
          </ButtonLink>
        </motion.div>
      </Section>
    </>
  );
};

export default WorksPage;
