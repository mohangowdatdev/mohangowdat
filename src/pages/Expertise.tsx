import { motion } from 'framer-motion';
import { CyberBackground } from '@/components/CyberBackground';
import { Database, Cpu, Cloud, Settings, LineChart, Shield, ArrowRight } from 'lucide-react';
import { SEOHead } from '@/components/SEOHead';
import { Section, SectionHeader } from '@/components/Section';
import { ButtonLink } from '@/components/CustomButton';

const skillTiers = [
  {
    tier: 'Primary',
    description: 'Daily production use, deep hands-on expertise',
    items: [
      'Python', 'SQL', 'PySpark', 'Bash',
      'Azure Data Factory', 'Databricks', 'Delta Lake',
      'Medallion Architecture', 'CDC / CDF',
      'Metadata-Driven Pipelines',
      'Azure Synapse Analytics', 'Azure DevOps',
      'CI/CD Pipelines', 'Git',
      'Power BI', 'RBAC / RLS', 'GDPR / PII Governance',
    ],
  },
  {
    tier: 'Working',
    description: 'Built with, shipped in projects, confident to discuss',
    items: [
      'Apache Kafka', 'Apache Flink', 'Apache Airflow',
      'dbt', 'Debezium', 'Spark Structured Streaming',
      'Snowflake', 'BigQuery', 'DuckDB', 'PostgreSQL', 'MongoDB',
      'Terraform', 'Docker', 'GitHub Actions',
      'Prometheus', 'Grafana',
      'FastAPI', 'Streamlit',
      'LangChain', 'GPT-4o / OpenAI APIs', 'HuggingFace', 'RAG Pipelines',
      'Great Expectations', 'Apache Atlas',
      'AWS S3', 'AWS Glue', 'Redshift', 'ADLS',
    ],
  },
  {
    tier: 'Exploring',
    description: 'Actively learning and evaluating',
    items: [
      'GCP Vertex AI', 'Azure AI Studio',
      'MCP (Model Context Protocol)', 'ADK',
      'Pinecone', 'Weaviate', 'pgvector',
      'Microsoft Fabric', 'Apache Iceberg',
      'dbt Semantic Layer', 'MotherDuck',
      'OpenTelemetry', 'Data Mesh', 'Data Vault',
    ],
  },
];

const expertiseAreas = [
  {
    icon: Database,
    title: 'Data Platform Engineering',
    description: 'Designing and operating enterprise-scale data platforms with metadata-driven architecture, medallion lakehouse patterns, and multi-source ERP ingestion.',
    skills: [
      'Schema-agnostic pipeline design',
      'Medallion architecture (Bronze > Silver > Gold)',
      'Metadata-driven orchestration with ADF',
      'Dimensional modeling (snowflake schema)',
      'CDF-based incremental processing',
    ],
  },
  {
    icon: Cpu,
    title: 'AI Systems & LLM Engineering',
    description: 'Building production AI tools: NL-to-SQL agents, LLM-powered observability, and RAG pipelines. AI is a systems problem first.',
    skills: [
      'LangChain + GPT-4o integration',
      'Schema-aware prompt architecture',
      'RAG pipeline design',
      'Confidence scoring & assumption flagging',
      'Multi-turn conversation memory',
    ],
  },
  {
    icon: Cloud,
    title: 'Cloud & Infrastructure',
    description: 'Azure-primary with multi-cloud fluency. Terraform-managed infrastructure with full CI/CD across environments.',
    skills: [
      'Azure (ADF, Databricks, Synapse, ADLS, DevOps)',
      'AWS (S3, Glue, Redshift)',
      'GCP (BigQuery, Vertex AI)',
      'Terraform for IaC',
      '9-environment CI/CD pipelines',
    ],
  },
  {
    icon: Settings,
    title: 'DataOps & Reliability',
    description: 'Production-grade operations: monitoring, alerting, incident response, and cost-aware scaling with full governance.',
    skills: [
      'Prometheus + Grafana observability',
      'Data quality with Great Expectations',
      'Automated incident reporting',
      'PII/GDPR governance',
      'Cost-aware pipeline scaling',
    ],
  },
  {
    icon: LineChart,
    title: 'Stream Processing',
    description: 'Real-time data architectures with CDC capture, stateful stream processing, and event-driven pipelines.',
    skills: [
      'Debezium CDC capture',
      'Apache Kafka (10K+ events/sec)',
      'Apache Flink stateful operators',
      'Watermark & late-arrival handling',
      'Delta Lake ACID sinks',
    ],
  },
  {
    icon: Shield,
    title: 'Data Governance & Security',
    description: 'Enterprise-grade access control, lineage tracking, and compliance across multi-opco environments.',
    skills: [
      'Row-Level Security (Synapse + Power BI)',
      'Apache Atlas data lineage',
      'RBAC across 25-30 operating companies',
      'PII classification & masking',
      'Cross-environment promotion gates',
    ],
  },
];

const ExpertisePage = () => {
  return (
    <>
      <SEOHead
        title="AI & Data Expertise"
        description="Deep expertise in data platform engineering, AI systems, cloud infrastructure, and production-grade DataOps."
        path="/expertise"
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
              Technical Depth
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
              What I actually know.
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              Not a list of buzzwords. Not "proficient in Microsoft Office." This is what I can build, operate, debug at 3am, and teach to someone else. Skills earned through shipping, not tutorials.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Skill Tiers */}
      <Section muted>
        <SectionHeader label="Stack" title="Technical Skills" description="Tiered honestly - primary means I dream in it, working means I've shipped with it, exploring means I'm investing time." />
        <div className="space-y-8">
          {skillTiers.map((tier, idx) => (
            <motion.div
              key={tier.tier}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-6 md:p-8 rounded-xl border border-border bg-card/50"
            >
              <div className="flex items-baseline gap-3 mb-1">
                <h3 className="font-display text-lg text-foreground">{tier.tier}</h3>
                <span className="text-xs text-muted-foreground font-mono">{tier.description}</span>
              </div>
              <div className="flex flex-wrap gap-2 mt-4">
                {tier.items.map((s) => (
                  <span key={s} className={`px-3 py-1.5 text-xs font-mono rounded-full border ${
                    idx === 0
                      ? 'bg-primary/10 text-primary border-primary/20'
                      : idx === 1
                      ? 'bg-muted text-foreground/80 border-border'
                      : 'bg-muted/50 text-muted-foreground border-border/50'
                  }`}>
                    {s}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Expertise Grid */}
      <Section>
        <SectionHeader label="Domains" title="Areas of Expertise" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {expertiseAreas.map((area, index) => (
            <motion.div
              key={area.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="p-6 md:p-8 rounded-xl border border-border bg-card/30 hover:bg-card/60 transition-colors"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                  <area.icon className="w-5 h-5" />
                </div>
                <h2 className="font-display text-lg text-foreground">{area.title}</h2>
              </div>
              <p className="text-sm text-muted-foreground mb-5">{area.description}</p>
              <ul className="space-y-2">
                {area.skills.map((skill) => (
                  <li key={skill} className="flex items-start gap-2 text-sm">
                    <span className="mt-1.5 w-1 h-1 rounded-full bg-primary shrink-0" />
                    <span className="text-muted-foreground">{skill}</span>
                  </li>
                ))}
              </ul>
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
          <p className="text-muted-foreground italic text-sm">
            "The best engineers I know aren't the ones with the longest skill lists. They're the ones who know which skills to reach for when."
          </p>
          <ButtonLink to="/works" variant="heroOutline" size="lg">
            See what I'm building with this
            <ArrowRight className="ml-2 h-4 w-4" />
          </ButtonLink>
        </motion.div>
      </Section>
    </>
  );
};

export default ExpertisePage;
