import { motion } from 'framer-motion';
import { ArrowUpRight, Database, Cpu, Cloud, GitBranch } from 'lucide-react';
import { SEOHead } from '@/components/SEOHead';
import { Section, SectionHeader } from '@/components/Section';

const caseStudies = [
  {
    id: 'real-time-pipeline',
    title: 'Real-Time Data Pipeline at Scale',
    context: 'Enterprise financial services company processing millions of transactions daily.',
    challenge: 'Legacy batch processing couldn\'t meet new regulatory requirements for near-real-time fraud detection.',
    approach: [
      'Designed event-driven architecture using Kafka for stream processing',
      'Implemented exactly-once semantics to ensure data integrity',
      'Built monitoring and alerting for pipeline health',
      'Created graceful degradation patterns for system resilience',
    ],
    outcome: 'Reduced detection latency from 4 hours to under 30 seconds. System processes 2M+ events per hour with 99.9% uptime.',
    tags: ['Kafka', 'Flink', 'PostgreSQL', 'Kubernetes'],
    icon: Database,
  },
  {
    id: 'ml-infrastructure',
    title: 'ML Model Serving Infrastructure',
    context: 'E-commerce platform needing personalized recommendations at scale.',
    challenge: 'Data science team had models in notebooks; needed production-grade serving with low latency.',
    approach: [
      'Built feature store for consistent training/serving features',
      'Designed model registry with versioning and rollback capabilities',
      'Implemented A/B testing framework for safe model deployment',
      'Created automated retraining pipelines with drift detection',
    ],
    outcome: 'Reduced model deployment time from weeks to hours. 15% improvement in recommendation click-through rates.',
    tags: ['Python', 'MLflow', 'Redis', 'FastAPI'],
    icon: Cpu,
  },
  {
    id: 'data-platform',
    title: 'Multi-Cloud Data Platform',
    context: 'Healthcare analytics company with strict compliance requirements.',
    challenge: 'Data scattered across multiple clouds and on-premise systems. No unified governance.',
    approach: [
      'Designed medallion architecture for data quality progression',
      'Implemented centralized data catalog with lineage tracking',
      'Built access control layer meeting HIPAA requirements',
      'Created self-service analytics layer for business users',
    ],
    outcome: 'Unified 50+ data sources. Reduced compliance audit prep time by 80%. Enabled self-service analytics.',
    tags: ['Databricks', 'Delta Lake', 'dbt', 'Terraform'],
    icon: Cloud,
  },
  {
    id: 'ci-cd-data',
    title: 'DataOps Pipeline Transformation',
    context: 'Fast-growing startup with fragile manual data processes.',
    challenge: 'Data pipeline changes broke production frequently. No testing, no observability.',
    approach: [
      'Introduced data contract testing between producers and consumers',
      'Built CI/CD pipeline for data transformations with staging environment',
      'Implemented data quality checks with automated alerting',
      'Created runbooks and incident response procedures',
    ],
    outcome: 'Zero-downtime deployments. Reduced data incidents by 90%. Team velocity increased 3x.',
    tags: ['dbt', 'GitHub Actions', 'Great Expectations', 'Airflow'],
    icon: GitBranch,
  },
];

const SystemsPage = () => {
  return (
    <>
      <SEOHead
        title="Systems & Case Studies"
        description="Deep dives into data engineering and AI systems I've designed and shipped. Real problems, architectural decisions, and outcomes."
        path="/systems"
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
              Portfolio
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
              Systems & Case Studies
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              Depth over breadth. Each project represents real challenges, thoughtful decisions, 
              and measurable outcomes. Names and specifics are anonymized.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Case Studies */}
      <Section>
        <div className="space-y-16 md:space-y-24">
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
                  <div className="sticky top-32">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 rounded-lg bg-primary/10 text-primary">
                        <study.icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-medium tracking-widest uppercase text-muted-foreground">
                        Case Study {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h2 className="font-display text-2xl md:text-3xl text-foreground mb-4">
                      {study.title}
                    </h2>
                    <div className="flex flex-wrap gap-2">
                      {study.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 text-xs font-medium bg-muted text-muted-foreground rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right column - Content */}
                <div className="lg:col-span-8 space-y-8">
                  {/* Context */}
                  <div>
                    <h3 className="text-sm font-medium uppercase tracking-wider text-primary mb-2">
                      Context
                    </h3>
                    <p className="text-muted-foreground">{study.context}</p>
                  </div>

                  {/* Challenge */}
                  <div>
                    <h3 className="text-sm font-medium uppercase tracking-wider text-primary mb-2">
                      Challenge
                    </h3>
                    <p className="text-muted-foreground">{study.challenge}</p>
                  </div>

                  {/* Approach */}
                  <div>
                    <h3 className="text-sm font-medium uppercase tracking-wider text-primary mb-3">
                      Approach
                    </h3>
                    <ul className="space-y-2">
                      {study.approach.map((item, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary/50 shrink-0" />
                          <span className="text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Outcome */}
                  <div className="p-6 bg-muted/50 border border-border rounded-lg">
                    <h3 className="text-sm font-medium uppercase tracking-wider text-primary mb-2">
                      Outcome
                    </h3>
                    <p className="text-foreground font-medium">{study.outcome}</p>
                  </div>
                </div>
              </div>

              {/* Divider */}
              {index < caseStudies.length - 1 && (
                <div className="mt-16 md:mt-24 border-t border-border" />
              )}
            </motion.article>
          ))}
        </div>
      </Section>
    </>
  );
};

export default SystemsPage;
