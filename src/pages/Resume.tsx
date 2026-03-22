import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import {
  Download, Briefcase, Award, Code2, Users, Database,
  Cloud, Brain, MapPin, Calendar, ArrowRight, ChevronDown,
  ChevronUp, ExternalLink, Cpu, Terminal, Shield, LineChart
} from 'lucide-react';
import { SEOHead } from '@/components/SEOHead';

/* ─── Data ─────────────────────────────────────────── */

const highlights = [
  { value: '1.5yrs', label: 'Intern → Senior DE', icon: ArrowRight },
  { value: '80M+', label: 'Rows / ETL Cycle', icon: Database },
  { value: '5', label: 'Engineers Led', icon: Users },
  { value: '15+', label: 'Operating Companies', icon: Cloud },
  { value: '5', label: 'Azure Certifications', icon: Award },
  { value: '60+', label: 'Technical Interviews', icon: Briefcase },
];

const experience = [
  {
    role: 'Senior Data Engineer & Team Lead',
    company: 'Sail Analytics (prev. Inclined Plane)',
    location: 'Bangalore, India',
    period: 'Apr 2024 – Present',
    type: 'current',
    bullets: [
      'Lead a team of 5 engineers (2 Senior DEs, 3 DEs) building an enterprise data platform for a FTSE-listed conglomerate',
      'Architected a schema-agnostic, multi-ERP data unification platform processing 80M+ rows per ETL cycle across 15+ operating companies',
      'Designed 30+ metadata-driven ADF pipelines with parameterized linked services for multi-opco ingestion',
      'Built Databricks (PySpark) transformation layer: snowflake schema of ~20 facts and ~40 dimensions',
      'Established CI/CD across 9 environments (Dev×3 → Test×3 → Pre-Prod → UAT → Prod) with full promotion gates',
      'Primary liaison between internal team and UK client engineering, handling sprint planning, PR approvals, and codebase governance',
      'Conducted ~60 technical interviews as final-round evaluator for data engineering candidates',
    ],
  },
  {
    role: 'Data Engineer',
    company: 'Sail Analytics',
    location: 'Bangalore, India',
    period: 'Jan 2024 – Mar 2024',
    type: 'past',
    bullets: [
      'Solo pilot engineer for the VMS programme - delivered end-to-end for a single operating company (EDM)',
      'Built ingestion, transformation, and reporting layers from scratch with zero existing infrastructure',
      'Pilot success directly triggered the 12-month EMEA-wide programme rollout',
    ],
  },
  {
    role: 'Data Engineering Intern',
    company: 'Inclined Plane / Sail Analytics',
    location: 'Bangalore, India',
    period: 'Aug 2023 – Dec 2023',
    type: 'past',
    bullets: [
      'Built data quality frameworks and automated validation pipelines',
      'Contributed to client data maturity assessments and architecture proposals',
      'Ramped up on Azure Data Factory, Databricks, and enterprise orchestration patterns',
    ],
  },
];

const skillCategories = [
  {
    title: 'Languages & Core',
    icon: Code2,
    skills: ['Python', 'SQL', 'PySpark', 'Bash', 'TypeScript'],
  },
  {
    title: 'Data Engineering',
    icon: Database,
    skills: ['Azure Data Factory', 'Databricks', 'Delta Lake', 'Apache Kafka', 'Apache Flink', 'Apache Airflow', 'dbt', 'Debezium'],
  },
  {
    title: 'AI & ML',
    icon: Brain,
    skills: ['LangChain', 'GPT-4o / OpenAI', 'HuggingFace', 'RAG Pipelines', 'NLP', 'Prompt Engineering'],
  },
  {
    title: 'Cloud & Infra',
    icon: Cloud,
    skills: ['Azure (ADF, Synapse, ADLS, DevOps)', 'AWS (S3, Glue, Redshift)', 'GCP (BigQuery)', 'Terraform', 'Docker', 'CI/CD'],
  },
  {
    title: 'Databases',
    icon: Cpu,
    skills: ['Synapse Serverless', 'Snowflake', 'DuckDB', 'PostgreSQL', 'MongoDB', 'Redis'],
  },
  {
    title: 'DataOps & Governance',
    icon: Shield,
    skills: ['Prometheus', 'Grafana', 'Great Expectations', 'Apache Atlas', 'RBAC/RLS', 'GDPR Compliance'],
  },
];

const certifications = [
  { name: 'Fabric Data Engineer Associate', code: 'DP-700', status: 'active' },
  { name: 'Azure AI Engineer Associate', code: 'AI-102', status: 'active' },
  { name: 'Azure Administrator Associate', code: 'AZ-104', status: 'active' },
  { name: 'Databricks Data Engineer Professional', code: '', status: 'in-progress' },
  { name: 'Azure Solutions Architect Expert', code: 'AZ-305', status: 'in-progress' },
];

const education = {
  degree: 'B.E. in Computer Science & Engineering',
  university: 'Visvesvaraya Technological University (VTU)',
  period: 'Aug 2021 – May 2025',
  gpa: '9.00 / 10',
  highlights: [
    'Vice Chairperson, IEEE Student Chapter',
    'Co-founded STIC - largest multi-institute innovation club under VTU',
    '1st place, Backslash Inter-College Coding Competition',
    'Smart India Hackathon (SIH) representative',
  ],
};

const projects = [
  {
    name: 'VMS: Visual Management System',
    desc: 'Enterprise data unification platform - 80M+ rows, 15+ opcos, medallion architecture',
    tags: ['ADF', 'Databricks', 'PySpark', 'Delta Lake', 'Synapse'],
  },
  {
    name: 'PipelineIQ',
    desc: 'AI-powered pipeline observability - MTTD from 25min to <60s',
    tags: ['LangChain', 'GPT-4o', 'Airflow', 'Grafana', 'Redis'],
  },
  {
    name: 'QueryMind',
    desc: 'NL-to-SQL agent - 10x improvement in query validity',
    tags: ['LangChain', 'DuckDB', 'FastAPI', 'HuggingFace'],
  },
  {
    name: 'StreamSentinel',
    desc: 'Real-time CDC streaming + AI quality - <2s E2E latency',
    tags: ['Kafka', 'Flink', 'Debezium', 'Great Expectations'],
  },
];

/* ─── Expandable Section ─────────────────────────── */

const ExpandableSection = ({ title, children, defaultOpen = false }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border border-border rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 md:p-6 bg-card/50 hover:bg-card/80 transition-colors text-left"
      >
        <span className="font-display text-lg text-foreground">{title}</span>
        {open ? <ChevronUp className="w-5 h-5 text-muted-foreground" /> : <ChevronDown className="w-5 h-5 text-muted-foreground" />}
      </button>
      <motion.div
        initial={false}
        animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="overflow-hidden"
      >
        <div className="p-5 md:p-6 border-t border-border/50">
          {children}
        </div>
      </motion.div>
    </div>
  );
};

/* ─── Page ───────────────────────────────────────── */

const ResumePage = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);

  return (
    <>
      <SEOHead
        title="Resume"
        description="Senior Data Engineer resume - enterprise data platforms, AI systems, team leadership. View my full professional background."
        path="/resume"
      />

      {/* ═══ Hero ═══ */}
      <motion.section
        ref={heroRef}
        style={{ opacity: heroOpacity, scale: heroScale }}
        className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden"
      >
        {/* Background glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-primary/10 blur-[120px]" />
          <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] rounded-full bg-secondary/8 blur-[100px]" />
        </div>

        <div className="section-container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="inline-block text-xs font-medium tracking-widest uppercase text-primary">
                Resume
              </span>
              <span className="h-[1px] w-12 bg-gradient-to-r from-primary to-transparent" />
            </div>

            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl text-foreground mb-4 tracking-tight">
              Mohan Gowda T.
            </h1>
            <p className="font-display text-xl md:text-2xl text-primary mb-6">
              Senior Data Engineer & Technical Lead
            </p>

            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-10">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-primary/60" /> Bangalore, India
              </span>
              <span className="flex items-center gap-1.5">
                <Briefcase className="w-4 h-4 text-primary/60" /> Sail Analytics
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-primary/60" /> 2+ Years Experience
              </span>
            </div>

            {/* Download CTA */}
            <a
              href="/resume"
              onClick={(e) => { e.preventDefault(); /* placeholder - will redirect to Google Drive */ }}
              className="inline-flex items-center gap-3 px-6 py-3.5 bg-primary text-primary-foreground rounded-xl font-medium hover:bg-primary/90 transition-all shadow-md hover:shadow-glow group"
            >
              <Download className="w-5 h-5 group-hover:animate-bounce" />
              Download Resume (PDF)
              <ExternalLink className="w-4 h-4 opacity-60" />
            </a>
          </motion.div>
        </div>
      </motion.section>

      {/* ═══ Key Metrics Strip ═══ */}
      <section className="border-y border-border bg-card/30">
        <div className="section-container py-8 md:py-10">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
            {highlights.map((h, i) => (
              <motion.div
                key={h.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="text-center p-4 rounded-xl border border-border/50 bg-card/50 hover:border-primary/30 hover:bg-primary/5 transition-all group"
              >
                <h.icon className="w-4 h-4 text-primary/50 mx-auto mb-2 group-hover:text-primary transition-colors" />
                <div className="font-display text-2xl md:text-3xl text-foreground font-semibold tracking-tight">
                  {h.value}
                </div>
                <div className="text-[11px] text-muted-foreground mt-1">{h.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ Experience ═══ */}
      <section className="py-20 md:py-28">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-12">
              <Briefcase className="w-5 h-5 text-primary" />
              <h2 className="font-display text-3xl md:text-4xl text-foreground">Experience</h2>
            </div>
          </motion.div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-[19px] top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary/40 via-border to-transparent hidden md:block" />

            <div className="space-y-8 md:space-y-12">
              {experience.map((exp, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="relative md:pl-14"
                >
                  {/* Timeline dot */}
                  <div className={`absolute left-2.5 top-2 w-5 h-5 rounded-full border-2 hidden md:flex items-center justify-center ${
                    exp.type === 'current'
                      ? 'border-primary bg-primary/20'
                      : 'border-border bg-muted'
                  }`}>
                    {exp.type === 'current' && (
                      <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                    )}
                  </div>

                  <div className={`p-6 md:p-8 rounded-xl border transition-all ${
                    exp.type === 'current'
                      ? 'border-primary/30 bg-primary/5'
                      : 'border-border bg-card/50'
                  }`}>
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-4">
                      <div>
                        <h3 className="font-display text-xl md:text-2xl text-foreground">{exp.role}</h3>
                        <p className="text-primary/80 font-medium text-sm">{exp.company}</p>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground shrink-0">
                        <span className="font-mono">{exp.period}</span>
                        {exp.type === 'current' && (
                          <span className="px-2 py-0.5 rounded-full status-active text-[10px]">Current</span>
                        )}
                      </div>
                    </div>

                    <ul className="space-y-2.5">
                      {exp.bullets.map((bullet, bi) => (
                        <li key={bi} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary/50 shrink-0" />
                          <span className="leading-relaxed">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ Skills ═══ */}
      <section className="py-20 md:py-28 section-muted">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-12">
              <Terminal className="w-5 h-5 text-primary" />
              <h2 className="font-display text-3xl md:text-4xl text-foreground">Technical Skills</h2>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {skillCategories.map((cat, i) => (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="p-6 rounded-xl border border-border bg-card/50 hover:bg-card/80 hover:border-primary/20 transition-all"
              >
                <div className="flex items-center gap-2.5 mb-4">
                  <cat.icon className="w-4 h-4 text-primary" />
                  <h3 className="font-display text-sm font-medium text-foreground">{cat.title}</h3>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {cat.skills.map((s) => (
                    <span key={s} className="px-2.5 py-1 text-[11px] font-mono bg-muted/80 text-muted-foreground rounded-full border border-border/50 hover:border-primary/30 hover:text-foreground transition-colors cursor-default">
                      {s}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ Projects ═══ */}
      <section className="py-20 md:py-28">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-12">
              <Code2 className="w-5 h-5 text-primary" />
              <h2 className="font-display text-3xl md:text-4xl text-foreground">Key Projects</h2>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {projects.map((p, i) => (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="group p-6 rounded-xl border border-border bg-card/50 hover:bg-card hover:border-primary/20 transition-all card-lift"
              >
                <h3 className="font-display text-lg text-foreground mb-1 group-hover:text-primary transition-colors">{p.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{p.desc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span key={t} className="px-2 py-0.5 text-[10px] font-mono bg-primary/10 text-primary/80 rounded-full">{t}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ Certifications & Education ═══ */}
      <section className="py-20 md:py-28 section-muted">
        <div className="section-container space-y-6">
          <ExpandableSection title="Certifications" defaultOpen={true}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {certifications.map((cert) => (
                <div key={cert.name} className="flex items-start gap-3 p-4 rounded-lg border border-border/50 bg-muted/30">
                  <Award className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-foreground">{cert.name}</p>
                    <div className="flex items-center gap-2 mt-1">
                      {cert.code && <span className="text-xs font-mono text-muted-foreground">{cert.code}</span>}
                      <span className={`text-[10px] px-2 py-0.5 rounded-full ${cert.status === 'active' ? 'status-active' : 'status-beta'}`}>
                        {cert.status === 'active' ? 'Active' : 'In Progress'}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ExpandableSection>

          <ExpandableSection title="Education">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <h4 className="font-display text-lg text-foreground mb-1">{education.degree}</h4>
                <p className="text-sm text-muted-foreground">{education.university}</p>
                <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                  <span className="font-mono">{education.period}</span>
                  <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary font-semibold">
                    GPA: {education.gpa}
                  </span>
                </div>
              </div>
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-primary mb-3">Highlights</h4>
                <ul className="space-y-2">
                  {education.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary/50 shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </ExpandableSection>
        </div>
      </section>

      {/* ═══ Download CTA Footer ═══ */}
      <section className="py-16 md:py-20">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-xl mx-auto"
          >
            <p className="text-muted-foreground mb-6">
              Prefer the traditional format?
            </p>
            <a
              href="/resume"
              onClick={(e) => { e.preventDefault(); /* placeholder */ }}
              className="inline-flex items-center gap-3 px-8 py-4 bg-foreground text-background rounded-xl font-medium hover:bg-foreground/90 transition-all shadow-medium hover:shadow-lift"
            >
              <Download className="w-5 h-5" />
              Download Resume (PDF)
            </a>
            <p className="text-xs text-muted-foreground/50 italic mt-4">
              Same story, less personality. But hey, recruiters gotta recruit.
            </p>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default ResumePage;
