import { motion } from 'framer-motion';
import { CyberBackground } from '@/components/CyberBackground';
import { Sparkles, BookOpen, Rocket, Brain, ArrowRight } from 'lucide-react';
import { SEOHead } from '@/components/SEOHead';
import { Section, SectionHeader } from '@/components/Section';
import { ButtonLink } from '@/components/CustomButton';

const explorations = [
  {
    icon: Sparkles,
    category: 'Data Engineering Frontier',
    title: 'Next-Gen Data Platforms',
    note: 'The data landscape is shifting faster than any one person can track. I pick the bets that compound.',
    items: [
      { topic: 'Apache Iceberg & Project Nessie', description: 'Open table formats and catalog federation. Delta vs Iceberg tradeoffs are increasingly expected at senior level.', status: 'Evaluating' },
      { topic: 'Lakehouse Federation', description: 'Unity Catalog, Iceberg REST catalog, cross-platform querying without data movement.', status: 'Research' },
      { topic: 'Microsoft Fabric', description: 'Unified analytics platform. DP-700 already held, leaning in hard on this ecosystem.', status: 'Active' },
      { topic: 'Streaming-First Architecture', description: 'Flink SQL, Kafka Streams. Shifting from batch-first to stream-first thinking as default.', status: 'Building' },
    ],
  },
  {
    icon: Brain,
    category: 'AI & Agents',
    title: 'AI in Data Systems',
    note: 'Everyone\'s building AI demos. I\'m interested in what happens after the demo works.',
    items: [
      { topic: 'AI Agents in Pipelines', description: 'Self-healing pipelines, LLM-powered data quality, natural language interfaces for data operations.', status: 'Building' },
      { topic: 'MCP & Agent Development Kit', description: 'Model Context Protocol and Google ADK for building production-grade AI agent systems.', status: 'Exploring' },
      { topic: 'Vector Databases & Hybrid Search', description: 'pgvector, Pinecone, Weaviate moving into production RAG stacks. Evaluating for enterprise use cases.', status: 'Evaluating' },
      { topic: 'Databricks Asset Bundles + MLflow', description: 'Production ML and data engineering convergence, replacing legacy deployment patterns.', status: 'Learning' },
    ],
  },
  {
    icon: Rocket,
    category: 'Data Ecosystem',
    title: 'Tools & Patterns',
    note: 'I try things that seem promising, drop them if they don\'t fit, and double down on what sticks.',
    items: [
      { topic: 'dbt Semantic Layer + MetricFlow', description: 'Governed metric definitions becoming standard in enterprise data stacks.', status: 'Studying' },
      { topic: 'MotherDuck + DuckDB', description: 'Serverless analytical engine gaining traction for lightweight analytics and local-first development.', status: 'Using' },
      { topic: 'OpenTelemetry for Data', description: 'Standardized observability instrumentation for pipelines. Directly tied to PipelineIQ work.', status: 'Applying' },
      { topic: 'Data Mesh Concepts', description: 'Decentralized domain-oriented data ownership. Directly relevant given multi-opco ERP background.', status: 'Studying' },
    ],
  },
  {
    icon: BookOpen,
    category: 'Certifications & Growth',
    title: 'Active Pursuits',
    note: 'Structured learning keeps me honest. It\'s easy to think you know something until you sit for an exam.',
    items: [
      { topic: 'Databricks Data Engineer Professional', description: 'In progress. Deep certification validating production Databricks and Spark expertise.', status: 'In Progress' },
      { topic: 'Azure Solutions Architect Expert (AZ-305)', description: 'In progress. Expanding from data engineering into full cloud architecture scope.', status: 'In Progress' },
      { topic: 'Technical Writing & Blogging', description: 'Building a writing habit around systems, data, and engineering decisions to clarify thinking.', status: 'Starting' },
      { topic: 'Open Source Contributions', description: 'Targeting meaningful PRs to Airflow, Great Expectations, or dbt. Starting with documentation.', status: 'Planning' },
    ],
  },
];

const ExploringPage = () => {
  return (
    <>
      <SEOHead
        title="What I'm Exploring"
        description="Current areas of exploration: next-gen data platforms, AI agents, streaming architecture, and professional growth."
        path="/exploring"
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
              Current Focus
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
              What I'm exploring
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              I'm not trying to learn everything. I'm trying to learn the things that will compound over the next 5 years. Some of these will become core skills. Some will become blog posts about what didn't work. Both are useful.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Explorations */}
      <Section>
        <div className="space-y-16 md:space-y-20">
          {explorations.map((section) => (
            <motion.div
              key={section.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                  <section.icon className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-mono tracking-widest uppercase text-muted-foreground block">{section.category}</span>
                  <h2 className="font-display text-2xl text-foreground">{section.title}</h2>
                </div>
              </div>
              <p className="text-sm text-muted-foreground/60 italic mb-6 ml-12">{section.note}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {section.items.map((item, itemIndex) => (
                  <motion.div
                    key={item.topic}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: itemIndex * 0.06 }}
                    className="p-5 rounded-lg border border-border bg-card/30 hover:bg-card/60 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-medium text-foreground text-sm">{item.topic}</h3>
                      <span className="text-[10px] font-mono text-muted-foreground bg-muted px-2 py-0.5 rounded-full shrink-0 ml-2">{item.status}</span>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">{item.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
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
            Want to see what I've already shipped with this stack?
          </p>
          <ButtonLink to="/expertise" variant="heroOutline" size="lg">
            View Full Expertise
            <ArrowRight className="ml-2 h-4 w-4" />
          </ButtonLink>
        </motion.div>
      </Section>
    </>
  );
};

export default ExploringPage;
