import { motion } from 'framer-motion';
import { ArrowUpRight, Wrench, Lightbulb, Zap } from 'lucide-react';
import { SEOHead } from '@/components/SEOHead';
import { Section } from '@/components/Section';

const works = [
  {
    id: 'data-quality-monitor',
    title: 'Data Quality Monitor',
    status: 'Active',
    statusColor: 'bg-emerald-500',
    problem: 'Data teams spend too much time debugging data quality issues reactively.',
    why: 'Early detection of data drift and schema changes prevents downstream chaos. Most monitoring tools are enterprise-heavy or require extensive setup.',
    built: 'Lightweight CLI tool and dashboard for monitoring data pipelines. Integrates with common data warehouses. Configurable alerts for anomalies.',
    direction: 'Expanding detection algorithms and adding collaborative features for teams.',
    icon: Wrench,
  },
  {
    id: 'prompt-engineering-toolkit',
    title: 'Prompt Engineering Toolkit',
    status: 'Beta',
    statusColor: 'bg-amber-500',
    problem: 'Iterating on LLM prompts is tedious—no version control, no easy testing.',
    why: 'Prompt engineering is becoming a critical skill, but tooling is immature. Teams need structured ways to develop, test, and deploy prompts.',
    built: 'Local-first tool for managing prompt templates with variables. Supports A/B testing, version history, and export to common formats.',
    direction: 'Adding team collaboration features and integration with major LLM providers.',
    icon: Lightbulb,
  },
  {
    id: 'pipeline-cost-analyzer',
    title: 'Pipeline Cost Analyzer',
    status: 'Planning',
    statusColor: 'bg-slate-400',
    problem: 'Cloud data pipeline costs are opaque and often discovered too late.',
    why: 'FinOps for data is nascent. Engineering teams need visibility into cost per pipeline, per query, per team before bills arrive.',
    built: 'Designing a tool to connect to cloud cost APIs and data pipeline metadata to attribute costs accurately.',
    direction: 'Early research phase. Validating approach with potential users.',
    icon: Zap,
  },
];

const WorksPage = () => {
  return (
    <>
      <SEOHead
        title="Works - Indie Lab"
        description="Independent tools and products I'm building. From data quality monitoring to prompt engineering—solving real problems in the data and AI space."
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
              Independent products and tools. Not just experiments—focused attempts to solve 
              real problems I've encountered. Each represents long-term thinking and product ownership.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Works Grid */}
      <Section>
        <div className="grid grid-cols-1 gap-8 md:gap-12">
          {works.map((work, index) => (
            <motion.article
              key={work.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group p-6 md:p-8 lg:p-10 rounded-xl border border-border bg-card/50 hover:bg-card transition-all duration-300 card-lift"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Header */}
                <div className="lg:col-span-4">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary">
                      <work.icon className="w-5 h-5" />
                    </div>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium text-white ${work.statusColor}`}>
                      {work.status}
                    </span>
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl text-foreground mb-2 group-hover:text-primary transition-colors">
                    {work.title}
                  </h2>
                </div>

                {/* Content */}
                <div className="lg:col-span-8 space-y-6">
                  <div>
                    <h3 className="text-sm font-medium uppercase tracking-wider text-primary mb-2">
                      Problem
                    </h3>
                    <p className="text-muted-foreground">{work.problem}</p>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium uppercase tracking-wider text-primary mb-2">
                      Why It Matters
                    </h3>
                    <p className="text-muted-foreground">{work.why}</p>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium uppercase tracking-wider text-primary mb-2">
                      What I Built
                    </h3>
                    <p className="text-muted-foreground">{work.built}</p>
                  </div>

                  <div className="p-4 bg-muted/30 border border-border/50 rounded-lg">
                    <h3 className="text-sm font-medium uppercase tracking-wider text-amber mb-2">
                      Current Direction
                    </h3>
                    <p className="text-foreground text-sm">{work.direction}</p>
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
            Building products end-to-end teaches what no role in a large organization can. 
            From user research to shipping, from marketing to support—owning the full lifecycle 
            builds intuition that transfers to any leadership role.
          </p>
          <p className="text-muted-foreground">
            These aren't side hustles. They're deliberate practice for the future.
          </p>
        </motion.div>
      </Section>
    </>
  );
};

export default WorksPage;
