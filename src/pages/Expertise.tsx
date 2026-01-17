import { motion } from 'framer-motion';
import { Database, Cpu, Cloud, Settings, LineChart, Shield } from 'lucide-react';
import { SEOHead } from '@/components/SEOHead';
import { Section, SectionHeader } from '@/components/Section';

const expertiseAreas = [
  {
    icon: Database,
    title: 'Data Engineering Foundations',
    description: 'Building reliable, scalable data infrastructure that supports analytics and ML workloads.',
    skills: [
      'Distributed data processing (Spark, Flink)',
      'Data warehousing & lake architectures',
      'ETL/ELT pipeline design & orchestration',
      'Data modeling & dimensional design',
      'SQL performance optimization',
    ],
  },
  {
    icon: Cpu,
    title: 'AI Systems Integration',
    description: 'Moving ML models from notebooks to production with reliability and observability.',
    skills: [
      'ML pipeline architecture',
      'Feature store design & implementation',
      'Model serving infrastructure',
      'LLM application development',
      'RAG system architecture',
    ],
  },
  {
    icon: Cloud,
    title: 'Cloud & Platform',
    description: 'Designing cloud-native data platforms that balance cost, performance, and security.',
    skills: [
      'AWS, GCP, Azure data services',
      'Infrastructure as Code (Terraform)',
      'Kubernetes for data workloads',
      'Cost optimization & FinOps',
      'Multi-cloud strategies',
    ],
  },
  {
    icon: Settings,
    title: 'DataOps & Reliability',
    description: 'Applying software engineering best practices to data systems.',
    skills: [
      'CI/CD for data pipelines',
      'Data quality testing frameworks',
      'Incident response & runbooks',
      'Monitoring & alerting systems',
      'Documentation & knowledge sharing',
    ],
  },
  {
    icon: LineChart,
    title: 'Production AI Mindset',
    description: 'Understanding what it takes to run AI systems reliably at scale.',
    skills: [
      'Model monitoring & drift detection',
      'A/B testing for ML systems',
      'Rollback & canary deployment',
      'Latency optimization',
      'Cost-aware model selection',
    ],
  },
  {
    icon: Shield,
    title: 'Data Governance & Security',
    description: 'Building data systems that meet compliance requirements without sacrificing usability.',
    skills: [
      'Access control & data masking',
      'Audit logging & lineage',
      'GDPR/HIPAA considerations',
      'Data catalog implementation',
      'Privacy-preserving techniques',
    ],
  },
];

const ExpertisePage = () => {
  return (
    <>
      <SEOHead
        title="AI & Data Expertise"
        description="Deep technical expertise in data engineering, AI systems, and MLOps. Production-focused skills built through years of shipping real systems."
        path="/expertise"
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
              Technical Depth
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
              AI & Data Expertise
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              Skills built through years of designing, building, and maintaining production systems. 
              Not a list of tools—an understanding of how to make things work at scale.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Expertise Grid */}
      <Section>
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
                <h2 className="font-display text-xl text-foreground">
                  {area.title}
                </h2>
              </div>
              
              <p className="text-muted-foreground mb-6">
                {area.description}
              </p>

              <ul className="space-y-2">
                {area.skills.map((skill) => (
                  <li key={skill} className="flex items-start gap-2 text-sm">
                    <span className="mt-2 w-1 h-1 rounded-full bg-primary shrink-0" />
                    <span className="text-muted-foreground">{skill}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Philosophy */}
      <Section muted>
        <div className="max-w-3xl mx-auto text-center">
          <SectionHeader
            centered
            label="Approach"
            title="Production Over Perfection"
          />
          <div className="space-y-6 text-muted-foreground">
            <p>
              I'm less interested in knowing every tool than in understanding the patterns 
              that make systems work. Technologies change; principles persist.
            </p>
            <p>
              My expertise comes from shipping—from debugging production incidents at 3am, 
              from making tradeoffs under real constraints, from seeing what works and what 
              doesn't when users depend on your systems.
            </p>
            <p className="text-foreground font-medium">
              This is not a list of buzzwords. It's a reflection of what I can actually build.
            </p>
          </div>
        </div>
      </Section>
    </>
  );
};

export default ExpertisePage;
