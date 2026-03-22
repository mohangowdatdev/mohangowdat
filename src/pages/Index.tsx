import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight, Layers, Brain, Users, Database, Cloud, Terminal, Github, Linkedin, Mail,
  BookOpen, Rocket, TrendingUp, Coffee, MapPin, Calendar, Zap, Target, Code2,
  Cpu, GitBranch, Activity, BarChart3, Clock, Flame, Star, ExternalLink,
  GraduationCap, Lightbulb, Radio, Sparkles
} from "lucide-react";
import { SEOHead } from "@/components/SEOHead";
import { Section, SectionHeader, GlassSection } from "@/components/Section";
import { SignalCard, FeaturedCard } from "@/components/SignalCard";
import { ButtonLink } from "@/components/CustomButton";
import { HeroBackground } from "@/components/HeroBackground";
import { HeroTerminal } from "@/components/HeroTerminal";
import { useState, useEffect, useRef } from "react";

/* ═══════════════════════════════════════════════════
   HOMEPAGE — Rich, informative, visually dynamic
   ═══════════════════════════════════════════════════ */

const ROTATING_PHRASES = [
  "data ecosystems.",
  "orchestration platforms.",
  "AI-native pipelines.",
  "observability-first systems.",
  "production ML workflows.",
  "scalable data platforms.",
  "intelligent tooling.",
  "high-leverage systems.",
  "teams that ship.",
];

const ROTATION_INTERVAL = 2800;

/* ─── Animated Counter ────────────────────────── */

const AnimatedCounter = ({ end, suffix = "", duration = 2000 }: { end: number; suffix?: string; duration?: number }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting && !started) setStarted(true); },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    const steps = 40;
    const stepTime = duration / steps;
    let step = 0;
    const interval = setInterval(() => {
      step++;
      setCount(Math.round((step / steps) * end));
      if (step >= steps) clearInterval(interval);
    }, stepTime);
    return () => clearInterval(interval);
  }, [started, end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
};

/* ─── Progress Ring ───────────────────────────── */

const ProgressRing = ({ percent, size = 56, stroke = 4, label }: { percent: number; size?: number; stroke?: number; label: string }) => {
  const radius = (size - stroke) / 2;
  const circ = 2 * Math.PI * radius;
  const offset = circ - (percent / 100) * circ;

  return (
    <div className="flex flex-col items-center gap-1.5">
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="hsl(var(--muted))" strokeWidth={stroke} />
        <motion.circle
          cx={size / 2} cy={size / 2} r={radius} fill="none"
          stroke="hsl(var(--primary))" strokeWidth={stroke} strokeLinecap="round"
          strokeDasharray={circ}
          initial={{ strokeDashoffset: circ }}
          whileInView={{ strokeDashoffset: offset }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
      </svg>
      <span className="text-[11px] text-muted-foreground text-center leading-tight">{label}</span>
    </div>
  );
};

/* ─── Skill Bar ───────────────────────────────── */

const SkillBar = ({ name, level, delay = 0 }: { name: string; level: number; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, x: -10 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ delay }}
    className="space-y-1"
  >
    <div className="flex justify-between text-xs">
      <span className="text-foreground/80 font-medium">{name}</span>
      <span className="text-muted-foreground">{level}%</span>
    </div>
    <div className="h-1.5 rounded-full bg-muted overflow-hidden">
      <motion.div
        className="h-full rounded-full bg-gradient-to-r from-primary to-secondary"
        initial={{ width: 0 }}
        whileInView={{ width: `${level}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, delay: delay + 0.2, ease: "easeOut" }}
      />
    </div>
  </motion.div>
);

/* ─── Live Clock ──────────────────────────────── */

const LiveClock = () => {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  const ist = new Date(time.toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
  const h = ist.getHours();
  const status = h >= 8 && h < 18 ? "Working" : h >= 18 && h < 22 ? "Indie Projects" : "Offline";
  const statusColor = h >= 8 && h < 18 ? "bg-primary" : h >= 18 && h < 22 ? "bg-secondary" : "bg-muted-foreground";
  return (
    <div className="flex items-center gap-2 text-xs text-muted-foreground">
      <div className={`w-2 h-2 rounded-full ${statusColor} animate-pulse`} />
      <span>{ist.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true })} IST</span>
      <span className="text-muted-foreground/50">·</span>
      <span className="text-foreground/70">{status}</span>
    </div>
  );
};

/* ─── Data ────────────────────────────────────── */

const LEARNING_TRACKS = [
  { name: "Kubernetes & Container Orchestration", progress: 35, icon: Cpu, status: "In Progress" },
  { name: "Go Programming Language", progress: 20, icon: Code2, status: "Just Started" },
  { name: "GCP Data Engineering", progress: 45, icon: Cloud, status: "In Progress" },
  { name: "Advanced Kafka & Stream Processing", progress: 55, icon: Activity, status: "Active" },
  { name: "MLOps & Model Lifecycle", progress: 40, icon: GitBranch, status: "In Progress" },
];

const CURRENT_READS = [
  { title: "Designing Data-Intensive Applications", author: "Martin Kleppmann", progress: 78 },
  { title: "The Staff Engineer's Path", author: "Tanya Reilly", progress: 45 },
  { title: "Building Microservices", author: "Sam Newman", progress: 30 },
];

const INTERESTS = [
  { label: "Systems Design", icon: Layers, description: "Building for failure modes, not just happy paths" },
  { label: "Developer Tooling", icon: Terminal, description: "CLIs, SDKs, and automation that saves hours" },
  { label: "Data Reliability", icon: Target, description: "Data contracts, quality gates, observability" },
  { label: "AI Engineering", icon: Brain, description: "Production ML, not just notebooks and demos" },
  { label: "Open Source", icon: GitBranch, description: "Contributing back, learning from the community" },
  { label: "Technical Writing", icon: BookOpen, description: "Clarifying thinking through structured writing" },
];

const TRENDING_TOPICS = [
  { title: "Data Lakehouse Architecture", hot: true, tag: "Data Engineering", description: "Unified batch and streaming on open table formats like Delta Lake and Iceberg" },
  { title: "AI Agents in Production", hot: true, tag: "AI/ML", description: "Moving beyond chatbots to autonomous agents with tool use and planning capabilities" },
  { title: "Platform Engineering", hot: false, tag: "DevOps", description: "Internal developer platforms abstracting infrastructure complexity" },
  { title: "Real-time Feature Stores", hot: false, tag: "MLOps", description: "Serving ML features with sub-second latency for production inference" },
  { title: "Data Contracts", hot: true, tag: "Data Quality", description: "Schema-first agreements between producers and consumers of data" },
];

const WEEKLY_LOG = [
  { day: "Mon", commits: 12, hours: 8.5 },
  { day: "Tue", commits: 8, hours: 7 },
  { day: "Wed", commits: 15, hours: 9 },
  { day: "Thu", commits: 6, hours: 7.5 },
  { day: "Fri", commits: 11, hours: 8 },
  { day: "Sat", commits: 4, hours: 3 },
  { day: "Sun", commits: 2, hours: 1.5 },
];

const TOOLS_I_USE = [
  "VS Code", "Azure Data Factory", "Databricks", "Terraform", "Docker",
  "Git", "Airflow", "dbt", "Kafka", "LangChain", "DuckDB", "Power BI",
];

/* ═══════════════════════════════════════════════════ */

const HomePage = () => {
  const [phraseIndex, setPhraseIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % ROTATING_PHRASES.length);
    }, ROTATION_INTERVAL);
    return () => clearInterval(timer);
  }, []);

  const maxCommits = Math.max(...WEEKLY_LOG.map(d => d.commits));

  return (
    <>
      <SEOHead
        title="Senior Data Engineer & AI Systems Builder"
        description="Senior Data Engineer at Inclined Plane, building orchestration platforms and production-grade data systems. Expanding into AI engineering and open-source tools."
        path="/"
      />

      {/* ═══ Hero Section ═══ */}
      <section className="relative min-h-screen flex items-center pt-20">
        <HeroBackground />
        <div className="section-container relative z-10">
          <div className="relative">
            <div className="max-w-full lg:max-w-[55%]">
              <motion.p
                initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="font-body text-lg md:text-xl font-medium text-foreground/90 mb-2 tracking-tight"
              >
                Hi, I'm Mohan Gowda T.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08 }}
                className="font-body text-sm md:text-base text-muted-foreground tracking-wide mb-8"
              >
                Senior Data Engineer · Inclined Plane · Bangalore
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="font-display font-medium mb-8"
                style={{ fontSize: "clamp(1.75rem, 3.8vw, 2.85rem)", lineHeight: 1.15, letterSpacing: "-0.02em" }}
              >
                <span className="text-foreground block">I build</span>
                <span className="block h-[1.2em] overflow-hidden relative" style={{ minWidth: "10ch" }}>
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={phraseIndex}
                      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.35, ease: "easeInOut" }}
                      className="inline-block bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"
                    >
                      {ROTATING_PHRASES[phraseIndex]}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.25 }}
                className="font-body text-base md:text-lg text-muted-foreground max-w-xl mb-10 leading-relaxed"
              >
                Leading a team of 5 engineers building enterprise-scale data platforms on Azure.
                Processing 80M+ rows per ETL cycle across 15+ operating companies. Actively building AI-powered
                observability tools and open-source systems grounded in craft.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.35 }}
                className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-stretch sm:items-center"
              >
                <ButtonLink to="/works" variant="hero" size="lg" className="sm:size-xl sm:h-14 sm:px-8">
                  View My Work <ArrowRight className="ml-2 h-4 w-4" />
                </ButtonLink>
                <ButtonLink to="/resume" variant="heroOutline" size="lg" className="sm:size-xl sm:h-14 sm:px-8">
                  Resume
                </ButtonLink>
              </motion.div>
            </div>

            <div className="hidden lg:flex absolute right-0 top-1/2 -translate-y-1/2" style={{ width: "42%", maxWidth: "560px", height: "420px" }}>
              <HeroTerminal />
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1, duration: 0.6 }}
            className="absolute bottom-12 left-1/2 -translate-x-1/2 hidden md:block"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="w-6 h-10 rounded-full border border-primary/30 flex items-start justify-center p-2"
            >
              <div className="w-1 h-2 rounded-full bg-primary/60" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══ Live Status Strip ═══ */}
      <Section>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { icon: Users, label: "Team", value: <AnimatedCounter end={5} />, suffix: "Engineers" },
            { icon: Database, label: "Scale", value: <><AnimatedCounter end={80} suffix="M+" /></>, suffix: "Rows/Cycle" },
            { icon: Cloud, label: "Platform", value: "Azure", suffix: "Multi-Cloud" },
            { icon: Brain, label: "Building", value: "AI", suffix: "Open Source" },
          ].map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: index * 0.1 }}
              className="glass-panel rounded-xl p-4 md:p-6 text-center"
            >
              <item.icon className="w-5 h-5 text-primary mx-auto mb-2" />
              <div className="text-xs text-muted-foreground mb-1">{item.label}</div>
              <div className="font-display text-foreground font-medium text-lg">{item.value}</div>
              <div className="text-[10px] text-muted-foreground/60 mt-0.5">{item.suffix}</div>
            </motion.div>
          ))}
        </div>

        {/* Status bar */}
        <motion.div
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          className="glass-panel rounded-lg px-4 py-3 flex flex-wrap items-center justify-between gap-4"
        >
          <LiveClock />
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5"><MapPin className="w-3 h-3 text-primary/60" /> Bangalore, India</span>
            <span className="flex items-center gap-1.5"><Coffee className="w-3 h-3 text-primary/60" /> <AnimatedCounter end={1847} suffix="+" /> coffees this year</span>
          </div>
        </motion.div>
      </Section>

      {/* ═══ Currently Learning ═══ */}
      <Section muted>
        <SectionHeader label="Growth" title="Currently Learning" description="Active learning tracks with real progress. I believe in depth over breadth." />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Learning tracks */}
          <div className="space-y-4">
            {LEARNING_TRACKS.map((track, i) => (
              <motion.div
                key={track.name}
                initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="glass-panel rounded-lg p-4 group hover:border-primary/30 transition-colors"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-1.5 rounded-md bg-primary/10 text-primary">
                    <track.icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-foreground truncate">{track.name}</div>
                    <div className="text-[10px] text-muted-foreground">{track.status}</div>
                  </div>
                  <span className="text-xs font-mono text-primary">{track.progress}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-primary/80 to-primary"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${track.progress}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: i * 0.1, ease: "easeOut" }}
                  />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Reading list + Skill rings */}
          <div className="space-y-6">
            <GlassSection className="space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <BookOpen className="w-4 h-4 text-primary" />
                <span className="text-sm font-display font-medium text-foreground">Currently Reading</span>
              </div>
              {CURRENT_READS.map((book, i) => (
                <motion.div
                  key={book.title}
                  initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-8 h-10 rounded bg-gradient-to-b from-primary/20 to-secondary/20 flex items-center justify-center shrink-0">
                    <BookOpen className="w-3.5 h-3.5 text-primary/70" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-medium text-foreground truncate">{book.title}</div>
                    <div className="text-[10px] text-muted-foreground">{book.author}</div>
                  </div>
                  <div className="text-[10px] font-mono text-primary">{book.progress}%</div>
                </motion.div>
              ))}
            </GlassSection>

            <GlassSection>
              <div className="flex items-center gap-2 mb-4">
                <BarChart3 className="w-4 h-4 text-primary" />
                <span className="text-sm font-display font-medium text-foreground">Expertise Depth</span>
              </div>
              <div className="flex justify-around">
                <ProgressRing percent={92} label="Data Eng" />
                <ProgressRing percent={85} label="Azure" />
                <ProgressRing percent={70} label="AI/ML" />
                <ProgressRing percent={80} label="Leadership" />
              </div>
            </GlassSection>
          </div>
        </div>
      </Section>

      {/* ═══ What I'm Into ═══ */}
      <Section>
        <SectionHeader label="Interests" title="What I'm Into" description="The spaces I actively think about, build in, and care deeply about." />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {INTERESTS.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.07 }}
              className="glass-panel-hover rounded-xl p-5 group"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors">
                  <item.icon className="w-4 h-4" />
                </div>
                <h3 className="font-display text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                  {item.label}
                </h3>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed pl-[44px]">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* ═══ Trending in My World ═══ */}
      <Section muted>
        <SectionHeader label="Pulse" title="Trending in My World" description="Topics, patterns, and shifts I'm tracking in data and AI engineering." />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {TRENDING_TOPICS.map((topic, i) => (
            <motion.div
              key={topic.title}
              initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              className="glass-panel rounded-xl p-5 hover:border-primary/20 transition-colors group"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                  {topic.tag}
                </span>
                {topic.hot && (
                  <span className="flex items-center gap-1 text-[10px] text-destructive/80">
                    <Flame className="w-3 h-3" /> Hot
                  </span>
                )}
              </div>
              <h3 className="font-display text-sm font-medium text-foreground mb-1.5 group-hover:text-primary transition-colors">
                {topic.title}
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{topic.description}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* ═══ Weekly Activity & Tools ═══ */}
      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Weekly commit graph */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Activity className="w-4 h-4 text-primary" />
              <span className="font-display text-lg font-medium text-foreground">Weekly Activity</span>
              <span className="text-[10px] text-muted-foreground/60 ml-auto">Simulated</span>
            </div>
            <GlassSection>
              <div className="flex items-end justify-between gap-2 h-32 mb-3">
                {WEEKLY_LOG.map((day, i) => (
                  <motion.div
                    key={day.day}
                    className="flex-1 flex flex-col items-center gap-1"
                    initial={{ opacity: 0, scaleY: 0 }}
                    whileInView={{ opacity: 1, scaleY: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.5 }}
                    style={{ transformOrigin: "bottom" }}
                  >
                    <div className="w-full flex flex-col items-center justify-end h-24">
                      <span className="text-[9px] font-mono text-primary/70 mb-1">{day.commits}</span>
                      <motion.div
                        className="w-full max-w-[28px] rounded-t bg-gradient-to-t from-primary/60 to-primary"
                        initial={{ height: 0 }}
                        whileInView={{ height: `${(day.commits / maxCommits) * 100}%` }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 + 0.3, duration: 0.8, ease: "easeOut" }}
                      />
                    </div>
                    <span className="text-[10px] text-muted-foreground">{day.day}</span>
                  </motion.div>
                ))}
              </div>
              <div className="flex items-center justify-between text-[10px] text-muted-foreground/60 border-t border-border/40 pt-2">
                <span><AnimatedCounter end={58} /> commits this week</span>
                <span><AnimatedCounter end={44} suffix="h" /> deep work</span>
              </div>
            </GlassSection>
          </div>

          {/* Toolbox */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Zap className="w-4 h-4 text-primary" />
              <span className="font-display text-lg font-medium text-foreground">Daily Toolbox</span>
            </div>
            <GlassSection className="space-y-5">
              <div className="flex flex-wrap gap-2">
                {TOOLS_I_USE.map((tool, i) => (
                  <motion.span
                    key={tool}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.04 }}
                    className="px-3 py-1.5 text-xs font-mono bg-muted/50 text-foreground/80 rounded-md border border-border/40 hover:border-primary/30 hover:text-primary transition-colors cursor-default"
                  >
                    {tool}
                  </motion.span>
                ))}
              </div>

              <div className="border-t border-border/40 pt-4">
                <div className="text-xs text-muted-foreground mb-3 flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3 text-primary/60" /> Proficiency Breakdown
                </div>
                <div className="space-y-2.5">
                  <SkillBar name="Python + PySpark" level={95} delay={0} />
                  <SkillBar name="SQL & Data Modeling" level={92} delay={0.05} />
                  <SkillBar name="Azure Cloud" level={90} delay={0.1} />
                  <SkillBar name="Terraform & IaC" level={85} delay={0.15} />
                  <SkillBar name="LangChain & AI" level={72} delay={0.2} />
                  <SkillBar name="TypeScript" level={65} delay={0.25} />
                </div>
              </div>
            </GlassSection>
          </div>
        </div>
      </Section>

      {/* ═══ Core Competencies ═══ */}
      <Section muted>
        <SectionHeader label="What I Do" title="Systems & Leadership" description="Deep technical work combined with team leadership and product thinking." />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <SignalCard icon={<Layers className="w-7 h-7" />} title="Orchestration & Pipelines" description="Building metadata-driven data platforms with Azure Data Factory, Synapse, and Terraform. Dozens of metadata tables powering automated workflows." delay={0} />
          <SignalCard icon={<Brain className="w-7 h-7" />} title="AI Systems Integration" description="Production ML pipelines, NLP tools, and multimodal AI systems. Focused on reliability, monitoring, and lifecycle management." delay={0.1} />
          <SignalCard icon={<Terminal className="w-7 h-7" />} title="Open Source & Indie" description="Building developer tools and open-source projects. Learning by shipping, contributing back to the community." delay={0.2} />
        </div>
      </Section>

      {/* ═══ Career Timeline ═══ */}
      <Section>
        <SectionHeader label="Journey" title="Career Velocity" description="From solo intern to leading a team in under 2 years." />
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-primary/20" />

          {[
            { date: "Aug 2024", role: "Data Engineering Intern", company: "Sail Analytics LLP (now Inclined Plane)", desc: "Solo EDM pilot. Built the architecture from scratch, no templates, no senior to lean on. Delivered in 4 months.", icon: GraduationCap, highlight: "Triggered full EMEA rollout" },
            { date: "Dec 2024", role: "Data Engineer", company: "Inclined Plane", desc: "450+ tables daily, 30+ parameterized ADF pipelines, Databricks transforms across 9 environments.", icon: Database, highlight: "100% salary hike in Y1" },
            { date: "Feb 2026", role: "Senior Data Engineer & Team Lead", company: "Inclined Plane", desc: "Leading 5 engineers. Owning the VMS platform, architectural decisions, and delivery outcomes.", icon: Rocket, highlight: "Current Role" },
          ].map((item, i) => (
            <motion.div
              key={item.date}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className={`relative flex items-start gap-6 mb-12 last:mb-0 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} flex-row`}
            >
              {/* Dot */}
              <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-primary border-2 border-background z-10" />

              {/* Content */}
              <div className={`ml-10 md:ml-0 ${i % 2 === 0 ? 'md:w-1/2 md:pr-12 md:text-right' : 'md:w-1/2 md:pl-12'}`}>
                <div className="glass-panel rounded-xl p-5 hover:border-primary/20 transition-colors">
                  <div className="flex items-center gap-2 mb-2 justify-start">
                    <item.icon className="w-4 h-4 text-primary" />
                    <span className="text-[10px] font-mono text-muted-foreground">{item.date}</span>
                  </div>
                  <h3 className="font-display text-base font-medium text-foreground mb-0.5">{item.role}</h3>
                  <p className="text-xs text-primary/70 mb-2">{item.company}</p>
                  <p className="text-xs text-muted-foreground leading-relaxed mb-2">{item.desc}</p>
                  <span className="inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                    <Star className="w-3 h-3" /> {item.highlight}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* ═══ Philosophy Preview ═══ */}
      <Section muted>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <SectionHeader label="Philosophy" title="Systems-first thinking" />
            <div className="space-y-4 text-muted-foreground">
              <p>I approach engineering as a systems problem. Tools change; principles persist. I prioritize end-to-end ownership, clear abstractions, and maintainability.</p>
              <p>Simple, boring, and correct beats clever but fragile. I think about how systems age, not just if they work today.</p>
            </div>
            <div className="mt-8">
              <ButtonLink to="/how-i-think" variant="outline" size="lg">
                How I Think <ArrowRight className="ml-2 h-4 w-4" />
              </ButtonLink>
            </div>
          </div>
          <GlassSection className="space-y-4">
            {[
              "End-to-end ownership over tasks",
              "Clear abstractions and boundaries",
              "Reliability and observability first",
              "Systems that age gracefully",
              "If it can't run at 3am without you, it's not production-ready",
              "AI is a systems problem, not a modeling problem",
            ].map((principle, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="flex items-center gap-3"
              >
                <span className="w-2 h-2 rounded-full bg-gradient-to-r from-primary to-secondary shrink-0" />
                <span className="text-foreground text-sm">{principle}</span>
              </motion.div>
            ))}
          </GlassSection>
        </div>
      </Section>

      {/* ═══ Quick Numbers ═══ */}
      <Section>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            { label: "Pipelines Built", value: 30, suffix: "+" },
            { label: "Tables Managed", value: 450, suffix: "+" },
            { label: "Environments", value: 9, suffix: "" },
            { label: "Metadata Tables", value: 40, suffix: "+" },
            { label: "Operating Cos", value: 15, suffix: "+" },
            { label: "Months to Lead", value: 18, suffix: "" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.06 }}
              className="glass-panel rounded-xl p-4 text-center hover:border-primary/20 transition-colors"
            >
              <div className="font-display text-2xl font-medium text-primary">
                <AnimatedCounter end={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-[10px] text-muted-foreground mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* ═══ Contact CTA ═══ */}
      <Section muted className="text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} className="max-w-2xl mx-auto"
        >
          <h2 className="font-display text-3xl md:text-4xl text-foreground mb-4">Let's build something</h2>
          <p className="text-lg text-muted-foreground mb-2">
            Open to collaboration, freelancing, and contribution opportunities.
          </p>
          <p className="text-sm text-muted-foreground/50 italic mb-8">
            (Or just say hi. I read every email.)
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <ButtonLink to="/contact" variant="hero" size="xl">
              Get in Touch <Mail className="ml-2 h-4 w-4" />
            </ButtonLink>
          </div>
          <div className="flex justify-center gap-4 mt-8">
            <a href="https://github.com/mohangowdatdev" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
              <Github className="w-6 h-6" />
            </a>
            <a href="https://www.linkedin.com/in/mohangowdat/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
              <Linkedin className="w-6 h-6" />
            </a>
          </div>
        </motion.div>
      </Section>
    </>
  );
};

export default HomePage;
