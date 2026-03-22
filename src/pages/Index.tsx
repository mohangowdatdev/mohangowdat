import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight, Layers, Brain, Users, Database, Cloud, Terminal, Github, Linkedin, Mail,
  BookOpen, Rocket, TrendingUp, Coffee, MapPin, Calendar, Zap, Target, Code2,
  Cpu, GitBranch, Activity, BarChart3, Clock, Flame, Star, ExternalLink,
  GraduationCap, Lightbulb, Radio, Sparkles, Quote, Newspaper, ChevronRight,
  Container, Server, Workflow, MessageSquare, PenTool
} from "lucide-react";
import { SEOHead } from "@/components/SEOHead";
import { Section, SectionHeader, GlassSection } from "@/components/Section";
import { SignalCard, FeaturedCard } from "@/components/SignalCard";
import { ButtonLink } from "@/components/CustomButton";
import { HeroBackground } from "@/components/HeroBackground";
import { FloatingHex } from "@/components/FloatingHex";
import { HeroTerminal } from "@/components/HeroTerminal";
import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useHackerNews } from "@/hooks/useHackerNews";
import { useGitHubStats } from "@/hooks/useGitHubStats";
import { usePageViews } from "@/hooks/usePageViews";
import { Eye, GitFork } from "lucide-react";

/* ═══════════════════════════════════════════════════
   HOMEPAGE — Dynamic, opinionated, alive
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

const ProgressRing = ({ percent, size = 64, stroke = 5, label, sublabel }: { percent: number; size?: number; stroke?: number; label: string; sublabel?: string }) => {
  const radius = (size - stroke) / 2;
  const circ = 2 * Math.PI * radius;
  const offset = circ - (percent / 100) * circ;

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative">
        <svg width={size} height={size} className="-rotate-90">
          <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="hsl(var(--muted))" strokeWidth={stroke} />
          <motion.circle
            cx={size / 2} cy={size / 2} r={radius} fill="none"
            stroke="url(#ringGrad)" strokeWidth={stroke} strokeLinecap="round"
            strokeDasharray={circ}
            initial={{ strokeDashoffset: circ }}
            whileInView={{ strokeDashoffset: offset }}
            viewport={{ once: true }}
            transition={{ duration: 1.8, ease: "easeOut" }}
          />
          <defs>
            <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="hsl(var(--primary))" />
              <stop offset="100%" stopColor="hsl(var(--secondary))" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xs font-mono font-bold text-primary">{percent}%</span>
        </div>
      </div>
      <span className="text-[11px] text-foreground/80 text-center leading-tight font-medium">{label}</span>
      {sublabel && <span className="text-[9px] text-muted-foreground -mt-1">{sublabel}</span>}
    </div>
  );
};

/* ─── Live Clock ──────────────────────────────── */

const LiveClock = () => {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  const ist = new Date(time.toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
  const h = ist.getHours();
  const status = h >= 8 && h < 18 ? "Deep Work Mode" : h >= 18 && h < 22 ? "Building Side Projects" : "Recharging";
  const statusColor = h >= 8 && h < 18 ? "bg-primary" : h >= 18 && h < 22 ? "bg-secondary" : "bg-muted-foreground";
  return (
    <div className="flex items-center gap-2 text-xs text-muted-foreground">
      <div className={`w-2 h-2 rounded-full ${statusColor} animate-pulse`} />
      <span className="font-mono">{ist.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false })} IST</span>
      <span className="text-muted-foreground/30">|</span>
      <span className="text-foreground/70 font-medium">{status}</span>
    </div>
  );
};

/* ─── Marquee Ticker ──────────────────────────── */

const FALLBACK_TICKER = [
  "🔥 Databricks Unity Catalog GA",
  "⚡ Kafka 4.0 drops ZooKeeper",
  "🚀 Kubernetes 1.32 released",
  "📦 AWS re:Invent 2025 highlights",
  "🧠 OpenAI Agents SDK goes open-source",
  "📊 dbt Cloud gets Iceberg support",
  "🐳 Docker acquires Testcontainers",
  "☁️ GCP BigQuery adds continuous queries",
  "🔧 Terraform 2.0 preview",
  "📡 Apache Flink 2.0 milestone",
];

const TICKER_EMOJIS = ['🔥', '⚡', '🚀', '📦', '🧠', '📊', '🐳', '☁️', '🔧', '📡'];

const MarqueeTicker = ({ headlines }: { headlines?: string[] }) => {
  const items = headlines && headlines.length > 0
    ? headlines.map((h, i) => `${TICKER_EMOJIS[i % TICKER_EMOJIS.length]} ${h}`)
    : FALLBACK_TICKER;

  return (
    <div className="overflow-hidden py-3 border-y border-border/30 bg-muted/10">
      <motion.div
        className="flex gap-12 whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      >
        {[...items, ...items].map((item, i) => (
          <span key={i} className="text-xs font-mono text-muted-foreground/70 flex items-center gap-2">
            {item}
            <span className="text-primary/20">·</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
};

/* ─── GitHub Activity Heatmap ──────────────────── */

const GitHubHeatmap = ({ weeks }: { weeks?: Array<{ contributionDays: Array<{ contributionCount: number; date: string }> }> }) => {
  const colors = [
    "bg-muted/30",
    "bg-primary/20",
    "bg-primary/40",
    "bg-primary/60",
    "bg-primary/90",
  ];

  const getLevel = (count: number) => {
    if (count === 0) return 0;
    if (count <= 2) return 1;
    if (count <= 5) return 2;
    if (count <= 10) return 3;
    return 4;
  };

  // Use real data or generate fallback
  const displayWeeks = weeks
    ? weeks.slice(-20).map(w => w.contributionDays.map(d => getLevel(d.contributionCount)))
    : Array.from({ length: 20 }, () => Array.from({ length: 7 }, () => {
        const r = Math.random();
        return r < 0.15 ? 0 : r < 0.4 ? 1 : r < 0.7 ? 2 : r < 0.9 ? 3 : 4;
      }));

  return (
    <div className="flex gap-[3px]">
      {displayWeeks.map((week, wi) => (
        <div key={wi} className="flex flex-col gap-[3px]">
          {week.map((level, di) => (
            <motion.div
              key={di}
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: (wi * 7 + di) * 0.003 }}
              className={`w-[10px] h-[10px] rounded-[2px] ${colors[level]}`}
            />
          ))}
        </div>
      ))}
    </div>
  );
};

/* ─── Tech Radar ───────────────────────────────── */

const TechRadar = () => {
  const rings = [
    { label: "Adopt", items: ["Databricks", "Kafka", "Kubernetes", "Terraform", "Docker"] },
    { label: "Trial", items: ["dbt", "Apache Iceberg", "Flink", "ArgoCD"] },
    { label: "Assess", items: ["Pulumi", "Wasm", "DuckDB", "Polars"] },
    { label: "Hold", items: ["Hadoop", "SSIS", "Pentaho"] },
  ];

  const ringColors = [
    "border-primary/60 bg-primary/5",
    "border-primary/30 bg-primary/3",
    "border-secondary/30 bg-secondary/3",
    "border-muted-foreground/20 bg-muted/5",
  ];

  return (
    <div className="space-y-3">
      {rings.map((ring, ri) => (
        <motion.div
          key={ring.label}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: ri * 0.1 }}
          className={`rounded-lg border p-3 ${ringColors[ri]}`}
        >
          <div className="flex items-center gap-2 mb-2">
            <span className={`text-[10px] font-mono font-bold uppercase tracking-wider ${ri === 0 ? 'text-primary' : ri === 1 ? 'text-primary/70' : ri === 2 ? 'text-secondary/70' : 'text-muted-foreground'}`}>
              {ring.label}
            </span>
            <div className="h-px flex-1 bg-border/30" />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {ring.items.map((item) => (
              <span key={item} className="px-2 py-0.5 text-[10px] font-mono rounded bg-background/50 text-foreground/70 border border-border/30">
                {item}
              </span>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  );
};

/* ─── Fallback feed if HN returns nothing ───── */

const FALLBACK_FEED = [
  { source: "Hacker News", title: "Databricks open-sources Unity Catalog for multi-cloud lakehouse", url: "https://news.ycombinator.com", tag: "Data Engineering", time: "2h ago" },
  { source: "Dev.to", title: "Why Kafka 4.0 dropping ZooKeeper changes everything", url: "https://dev.to", tag: "Streaming", time: "5h ago" },
  { source: "The New Stack", title: "Kubernetes Gateway API reaches GA", url: "https://thenewstack.io", tag: "DevOps", time: "8h ago" },
  { source: "AWS Blog", title: "Amazon Bedrock adds multi-agent collaboration", url: "https://aws.amazon.com/blogs", tag: "AI/ML", time: "12h ago" },
  { source: "InfoQ", title: "Container-native CI/CD: Tekton vs GitHub Actions vs ArgoCD", url: "https://infoq.com", tag: "Containers", time: "1d ago" },
  { source: "Databricks", title: "Delta Lake 4.0: Row-level lineage and liquid clustering", url: "https://databricks.com/blog", tag: "Lakehouse", time: "1d ago" },
];

/* ─── Blog Data ───────────────────────────────── */

const BLOG_POSTS = [
  {
    slug: "why-metadata-driven-etl",
    title: "Why Metadata-Driven ETL is the Only ETL That Scales",
    date: "Feb 8, 2026",
    readTime: "6 min",
    tag: "Data Engineering",
    excerpt: "Most ETL pipelines are born as scripts and die as incidents. Here's why parameterizing everything through metadata tables changed how my team ships.",
  },
  {
    slug: "kafka-not-just-messaging",
    title: "Kafka Isn't Just Messaging — It's Your System's Nervous System",
    date: "Feb 22, 2026",
    readTime: "8 min",
    tag: "Streaming",
    excerpt: "After building event-driven architectures with Kafka at scale, I've learned that treating it as 'just a message bus' is the most expensive mistake teams make.",
  },
  {
    slug: "containers-changed-how-i-think",
    title: "Containers Changed How I Think About Reliability",
    date: "Mar 5, 2026",
    readTime: "5 min",
    tag: "DevOps",
    excerpt: "Docker and Kubernetes didn't just change deployment — they changed how I reason about failure modes, blast radius, and system boundaries.",
  },
  {
    slug: "databricks-vs-synapse-honest-take",
    title: "Databricks vs Synapse: An Honest Take from Someone Who Uses Both",
    date: "Mar 18, 2026",
    readTime: "10 min",
    tag: "Cloud",
    excerpt: "I run production workloads on both platforms. Here's what the marketing pages won't tell you about cost, DX, and where each one actually shines.",
  },
];

/* ─── Opinionated Takes ────────────────────────── */

const HOT_TAKES = [
  {
    take: "If your data pipeline can't run at 3 AM without waking someone up, it's not production-ready — it's a prototype with a cron job.",
    context: "On reliability",
    icon: Flame,
  },
  {
    take: "Kubernetes isn't overkill. Your team not investing in platform engineering is. The abstraction pays for itself in the second year.",
    context: "On infrastructure",
    icon: Container,
  },
  {
    take: "The best AI systems I've seen in production aren't impressive models — they're boring orchestration layers with great observability.",
    context: "On AI engineering",
    icon: Brain,
  },
];

/* ─── Currently Deep In ────────────────────────── */

const DEEP_DIVES = [
  { name: "Databricks", icon: Database, detail: "Unity Catalog, Delta Live Tables, Workflows orchestration", intensity: 90 },
  { name: "Apache Kafka", icon: Activity, detail: "KRaft mode, exactly-once semantics, Schema Registry patterns", intensity: 80 },
  { name: "AWS", icon: Cloud, detail: "S3, Glue, Step Functions, Bedrock — building multi-cloud fluency", intensity: 70 },
  { name: "Kubernetes", icon: Container, detail: "Pod scheduling, Helm charts, ArgoCD GitOps workflows", intensity: 60 },
  { name: "DevOps & IaC", icon: Server, detail: "Terraform modules, GitHub Actions, container registries", intensity: 75 },
];

/* ═══════════════════════════════════════════════════ */

const HomePage = () => {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const { stories: hnStories, loading: hnLoading, lastUpdated: hnLastUpdated } = useHackerNews(10);
  const { stats: ghStats, loading: ghLoading, lastUpdated: ghLastUpdated } = useGitHubStats();
  const { views: pageViews } = usePageViews('/');

  useEffect(() => {
    const timer = setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % ROTATING_PHRASES.length);
    }, ROTATION_INTERVAL);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <SEOHead
        title="Mohan Gowda T. — Lead Data Engineer & Systems Builder"
        description="Lead Data Engineer building orchestration platforms, streaming systems, and production-grade AI at scale. Databricks, Kafka, Kubernetes, AWS."
        path="/"
      />

      {/* ═══ Hero Section ═══ */}
      <section className="relative min-h-screen flex items-center pt-20">
        <HeroBackground />
        <FloatingHex />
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
                Lead Data Engineer · Inclined Plane · Bangalore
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
                Leading a team of 5 engineers building enterprise-scale data platforms.
                Processing 80M+ rows per ETL cycle. Deep into Databricks, Kafka, Kubernetes, and AWS.
                Currently obsessed with making data systems that survive contact with reality.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.35 }}
                className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-stretch sm:items-center"
              >
                <ButtonLink to="/works" variant="hero" size="lg" className="sm:size-xl sm:h-14 sm:px-8">
                  View My Work <ArrowRight className="ml-2 h-4 w-4" />
                </ButtonLink>
                <ButtonLink to="/blog" variant="heroOutline" size="lg" className="sm:size-xl sm:h-14 sm:px-8">
                  Read My Blog <PenTool className="ml-2 h-4 w-4" />
                </ButtonLink>
              </motion.div>
            </div>

            <div className="hidden lg:flex absolute right-0 top-1/2 -translate-y-1/2" style={{ width: "42%", maxWidth: "560px", height: "420px" }}>
              <HeroTerminal />
            </div>
          </div>

        </div>
      </section>

      {/* ═══ Marquee Ticker ═══ */}
      <MarqueeTicker headlines={hnStories.slice(0, 10).map(s => s.title)} />

      {/* ═══ Live Status Strip ═══ */}
      <Section>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {[
            { icon: Users, label: "Team Size", value: <AnimatedCounter end={5} />, suffix: "Direct Reports" },
            { icon: Database, label: "Data Scale", value: <><AnimatedCounter end={80} suffix="M+" /></>, suffix: "Rows Per Cycle" },
            { icon: Workflow, label: "Pipelines", value: <AnimatedCounter end={30} suffix="+" />, suffix: "Production Flows" },
            { icon: Server, label: "Environments", value: <AnimatedCounter end={9} />, suffix: "Managed" },
          ].map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: index * 0.1 }}
              className="glass-panel rounded-xl p-5 text-center group hover:border-primary/20 transition-all"
            >
              <item.icon className="w-5 h-5 text-primary mx-auto mb-2 group-hover:scale-110 transition-transform" />
              <div className="text-[10px] text-muted-foreground mb-1 uppercase tracking-wider">{item.label}</div>
              <div className="font-display text-foreground font-medium text-2xl">{item.value}</div>
              <div className="text-[10px] text-muted-foreground/50 mt-0.5">{item.suffix}</div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          className="glass-panel rounded-lg px-4 py-3 flex flex-wrap items-center justify-between gap-4"
        >
          <LiveClock />
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5"><MapPin className="w-3 h-3 text-primary/60" /> Bangalore, India</span>
            <span className="flex items-center gap-1.5"><Coffee className="w-3 h-3 text-primary/60" /> Powered by filter coffee</span>
          </div>
        </motion.div>
      </Section>

      {/* ═══ Hot Takes — Opinionated Section ═══ */}
      <Section muted>
        <SectionHeader label="Unfiltered" title="Things I Believe" description="Opinions forged in production incidents and late-night debugging." />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {HOT_TAKES.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              className="relative glass-panel rounded-2xl p-6 md:p-8 group hover:border-primary/20 transition-all overflow-hidden"
            >
              {/* Large quote mark */}
              <div className="absolute top-3 right-4 text-primary/5 font-display text-[120px] leading-none pointer-events-none select-none">"</div>
              
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-4">
                  <div className="p-1.5 rounded-lg bg-primary/10">
                    <item.icon className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-primary/60">{item.context}</span>
                </div>
                <p className="text-foreground text-sm md:text-base leading-relaxed font-medium italic">
                  "{item.take}"
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* ═══ Currently Deep In ═══ */}
      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <SectionHeader label="Focus" title="Currently Deep In" description="Not just 'interested' — actively building, breaking, and learning these daily." />

            <div className="space-y-3">
              {DEEP_DIVES.map((item, i) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="glass-panel rounded-xl p-4 group hover:border-primary/20 transition-all"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors">
                      <item.icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-display font-medium text-foreground">{item.name}</span>
                        <span className="text-xs font-mono text-primary">{item.intensity}%</span>
                      </div>
                      <p className="text-[11px] text-muted-foreground truncate">{item.detail}</p>
                    </div>
                  </div>
                  <div className="h-1 rounded-full bg-muted overflow-hidden">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-primary to-secondary"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.intensity}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, delay: i * 0.1, ease: "easeOut" }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Tech Radar */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Radio className="w-4 h-4 text-primary" />
              <span className="font-display text-lg font-medium text-foreground">Tech Radar</span>
              <span className="text-[9px] font-mono text-muted-foreground/40 ml-auto">MY ASSESSMENT · 2026</span>
            </div>
            <GlassSection>
              <TechRadar />
            </GlassSection>
          </div>
        </div>
      </Section>

      {/* ═══ Live Feed — Industry Pulse ═══ */}
      <Section muted>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-2">
          <SectionHeader label="Radar" title="What I'm Reading" description="Live from Hacker News, filtered for data engineering, DevOps, and AI. Auto-refreshes every hour." />
          {hnLastUpdated && !hnLoading && (
            <div className="flex items-center gap-2 text-[10px] text-muted-foreground/60 font-mono pb-6 shrink-0">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Updated {hnLastUpdated.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} · refreshes hourly</span>
            </div>
          )}
        </div>

        {hnLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="glass-panel rounded-xl p-5 animate-pulse">
                <div className="h-3 w-16 bg-muted rounded mb-3" />
                <div className="h-4 w-full bg-muted rounded mb-2" />
                <div className="h-4 w-3/4 bg-muted rounded mb-3" />
                <div className="h-3 w-20 bg-muted rounded" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {(hnStories.length > 0 ? hnStories.slice(0, 6).map(s => ({ source: s.source, title: s.title, url: s.url, tag: s.tag, time: s.time })) : FALLBACK_FEED).map((item, i) => (
              <motion.a
                key={i}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="glass-panel rounded-xl p-5 group hover:border-primary/20 transition-all cursor-pointer block"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-primary/10 text-primary">{item.tag}</span>
                  <span className="text-[10px] text-muted-foreground/50">{item.time}</span>
                </div>
                <h3 className="text-sm font-medium text-foreground mb-2 group-hover:text-primary transition-colors leading-snug">
                  {item.title}
                </h3>
                <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground/60">
                  <Newspaper className="w-3 h-3" />
                  <span>{item.source}</span>
                  <ExternalLink className="w-3 h-3 ml-auto opacity-0 group-hover:opacity-100 transition-opacity text-primary" />
                </div>
              </motion.a>
            ))}
          </div>
        )}
      </Section>

      {/* ═══ GitHub Activity + Expertise ═══ */}
      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* GitHub-style heatmap */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Github className="w-4 h-4 text-primary" />
              <span className="font-display text-lg font-medium text-foreground">Contribution Activity</span>
              <a href="https://github.com/mohangowdatdev" target="_blank" rel="noopener noreferrer" className="ml-auto text-xs text-primary hover:underline flex items-center gap-1">
                @mohangowdatdev <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <GlassSection>
              {ghLoading ? (
                <div className="animate-pulse space-y-2">
                  <div className="h-20 bg-muted/30 rounded" />
                  <div className="h-3 w-32 bg-muted/30 rounded" />
                </div>
              ) : (
                <>
                  <div className="overflow-x-auto pb-2 scrollbar-hide">
                    <GitHubHeatmap weeks={ghStats?.contributions.weeks} />
                  </div>
                  <div className="flex items-center gap-2 mt-3 text-[10px] text-muted-foreground/50">
                    <span>Less</span>
                    {[0, 1, 2, 3, 4].map(l => (
                      <div key={l} className={`w-[10px] h-[10px] rounded-[2px] ${["bg-muted/30", "bg-primary/20", "bg-primary/40", "bg-primary/60", "bg-primary/90"][l]}`} />
                    ))}
                    <span>More</span>
                  </div>
                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-border/30 text-xs text-muted-foreground">
                    <span><span className="text-foreground font-medium"><AnimatedCounter end={ghStats?.contributions.total || 342} /></span> contributions this year</span>
                    <span><span className="text-foreground font-medium"><AnimatedCounter end={ghStats?.totalRepos || 12} /></span> repos active</span>
                  </div>
                  {ghLastUpdated && (
                    <div className="flex items-center gap-2 mt-2 text-[10px] text-muted-foreground/40 font-mono">
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                      </span>
                      Live · updated {ghLastUpdated.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  )}
                </>
              )}
            </GlassSection>
          </div>

          {/* Expertise Rings */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <BarChart3 className="w-4 h-4 text-primary" />
              <span className="font-display text-lg font-medium text-foreground">Expertise Depth</span>
            </div>
            <GlassSection>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-4 justify-items-center">
                <ProgressRing percent={95} label="Data Eng" sublabel="Core" />
                <ProgressRing percent={88} label="Azure" sublabel="Primary" />
                <ProgressRing percent={75} label="AI/ML" sublabel="Growing" />
                <ProgressRing percent={70} label="DevOps" sublabel="Active" />
                <ProgressRing percent={82} label="Leadership" sublabel="Daily" />
              </div>

              <div className="mt-6 pt-4 border-t border-border/30">
                <div className="text-[10px] text-muted-foreground/50 mb-3 uppercase tracking-wider">Daily Toolkit</div>
                <div className="flex flex-wrap gap-1.5">
                  {["Python", "PySpark", "SQL", "Azure ADF", "Databricks", "Terraform", "Docker", "Kafka", "Git", "K8s", "dbt", "VS Code"].map((tool) => (
                    <span key={tool} className="px-2 py-1 text-[10px] font-mono bg-muted/40 text-foreground/60 rounded border border-border/30 hover:border-primary/30 hover:text-primary transition-colors">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </GlassSection>
          </div>
        </div>

        {/* Pinned Repos */}
        {ghStats?.pinnedRepos && ghStats.pinnedRepos.length > 0 && (
          <div className="mt-10">
            <div className="flex items-center gap-2 mb-6">
              <GitBranch className="w-4 h-4 text-primary" />
              <span className="font-display text-lg font-medium text-foreground">Pinned Repositories</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {ghStats.pinnedRepos.map((repo, i) => (
                <motion.a
                  key={repo.name}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="glass-panel rounded-xl p-5 group hover:border-primary/20 transition-all block"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <Code2 className="w-4 h-4 text-primary" />
                    <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors truncate">{repo.name}</span>
                  </div>
                  {repo.description && (
                    <p className="text-xs text-muted-foreground leading-relaxed mb-3 line-clamp-2">{repo.description}</p>
                  )}
                  <div className="flex items-center gap-3 text-[10px] text-muted-foreground/60">
                    {repo.primaryLanguage && (
                      <span className="flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: repo.primaryLanguage.color }} />
                        {repo.primaryLanguage.name}
                      </span>
                    )}
                    <span className="flex items-center gap-1"><Star className="w-3 h-3" />{repo.stargazerCount}</span>
                    <span className="flex items-center gap-1"><GitFork className="w-3 h-3" />{repo.forkCount}</span>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        )}
      </Section>

      {/* ═══ Stack Showcase ═══ */}
      <Section muted>
        <SectionHeader label="Arsenal" title="Stack & Tools" description="The tools I reach for daily — categorized by domain and battle-tested in production." />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              category: "Data Engineering",
              icon: Database,
              tools: [
                { name: "PySpark", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apachespark/apachespark-original.svg" },
                { name: "Databricks", logo: "https://www.vectorlogo.zone/logos/databricks/databricks-icon.svg" },
                { name: "Azure Data Factory", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg" },
                { name: "Synapse", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg" },
                { name: "dbt", logo: "https://seeklogo.com/images/D/dbt-logo-500AB0BAA7-seeklogo.com.png" },
              ],
            },
            {
              category: "Streaming & Orchestration",
              icon: Activity,
              tools: [
                { name: "Kafka", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apachekafka/apachekafka-original.svg" },
                { name: "Airflow", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apacheairflow/apacheairflow-original.svg" },
                { name: "Flink", logo: "https://flink.apache.org/img/logo/png/50/color_50.png" },
                { name: "Event Hubs", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg" },
                { name: "Celery", logo: "https://docs.celeryq.dev/en/stable/_static/celery_512.png" },
              ],
            },
            {
              category: "Cloud & Infra",
              icon: Cloud,
              tools: [
                { name: "Azure", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg" },
                { name: "AWS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg" },
                { name: "Terraform", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/terraform/terraform-original.svg" },
                { name: "Docker", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
                { name: "Kubernetes", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg" },
              ],
            },
            {
              category: "Languages",
              icon: Code2,
              tools: [
                { name: "Python", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
                { name: "SQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
                { name: "TypeScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
                { name: "Bash", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bash/bash-original.svg" },
                { name: "React", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
              ],
            },
            {
              category: "AI & ML",
              icon: Brain,
              tools: [
                { name: "Scikit-learn", logo: "https://upload.wikimedia.org/wikipedia/commons/0/05/Scikit_learn_logo_small.svg" },
                { name: "LangChain", logo: "https://python.langchain.com/img/brand/wordmark.png" },
                { name: "OpenAI", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/openai/openai-original.svg" },
                { name: "MLflow", logo: "https://mlflow.org/img/mlflow-black.svg" },
                { name: "HuggingFace", logo: "https://huggingface.co/datasets/huggingface/brand-assets/resolve/main/hf-logo.svg" },
              ],
            },
            {
              category: "DevOps & Tooling",
              icon: Terminal,
              tools: [
                { name: "Git", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
                { name: "GitHub Actions", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
                { name: "Azure DevOps", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg" },
                { name: "Grafana", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/grafana/grafana-original.svg" },
                { name: "ArgoCD", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/argocd/argocd-original.svg" },
              ],
            },
          ].map((group, gi) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: gi * 0.08 }}
              className="glass-panel rounded-xl p-5 group hover:border-primary/20 transition-all"
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                  <group.icon className="w-4 h-4" />
                </div>
                <span className="font-display text-sm font-medium text-foreground">{group.category}</span>
              </div>
              <div className="flex flex-wrap gap-3">
                {group.tools.map((tool, ti) => (
                  <motion.div
                    key={tool.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: gi * 0.06 + ti * 0.05 }}
                    className="flex flex-col items-center gap-1.5 p-2 rounded-lg hover:bg-muted/30 transition-colors cursor-default"
                    title={tool.name}
                  >
                    <div className="w-9 h-9 rounded-lg bg-background/60 border border-border/30 flex items-center justify-center p-1.5">
                      <img src={tool.logo} alt={tool.name} className="w-full h-full object-contain" loading="lazy" />
                    </div>
                    <span className="text-[10px] font-mono text-muted-foreground text-center leading-tight max-w-[60px] truncate">{tool.name}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* ═══ Visitor Counter ═══ */}
      {pageViews !== null && (
        <div className="fixed bottom-6 right-6 z-40">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 2 }}
            className="glass-panel rounded-full px-4 py-2 flex items-center gap-2 text-xs text-muted-foreground border border-border/30"
          >
            <Eye className="w-3.5 h-3.5 text-primary" />
            <span><span className="text-foreground font-medium">{pageViews.toLocaleString()}</span> views</span>
          </motion.div>
        </div>
      )}

      {/* ═══ Latest from Blog ═══ */}
      <Section muted>
        <div className="flex items-end justify-between mb-10">
          <SectionHeader label="Writing" title="Latest from the Blog" description="Thinking out loud about systems, data, and engineering decisions." />
          <Link to="/blog" className="hidden md:flex items-center gap-1 text-sm text-primary hover:underline font-medium">
            All posts <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {BLOG_POSTS.map((post, i) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Link
                to={`/blog/${post.slug}`}
                className="glass-panel rounded-xl p-6 group hover:border-primary/20 transition-all block h-full"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-primary/10 text-primary">{post.tag}</span>
                  <span className="text-[10px] text-muted-foreground/50">{post.date}</span>
                  <span className="text-[10px] text-muted-foreground/50">· {post.readTime}</span>
                </div>
                <h3 className="font-display text-base md:text-lg font-medium text-foreground mb-2 group-hover:text-primary transition-colors leading-snug">
                  {post.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {post.excerpt}
                </p>
                <div className="flex items-center gap-1 mt-4 text-xs text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                  Read more <ArrowRight className="w-3 h-3" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="md:hidden mt-6 text-center">
          <Link to="/blog" className="text-sm text-primary hover:underline font-medium inline-flex items-center gap-1">
            View all posts <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </Section>

      {/* ═══ Career Timeline ═══ */}
      <Section>
        <SectionHeader label="Journey" title="Career Velocity" description="From solo intern to leading a team in under 2 years." />
        <div className="relative">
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
              <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-primary border-2 border-background z-10" />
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

      {/* ═══ Philosophy ═══ */}
      <Section muted>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <SectionHeader label="Philosophy" title="Systems-first thinking" />
            <div className="space-y-4 text-muted-foreground">
              <p>I approach engineering as a systems problem. Tools change; principles persist. I prioritize end-to-end ownership, clear abstractions, and maintainability.</p>
              <p>Simple, boring, and correct beats clever but fragile. I think about how systems age, not just if they work today.</p>
            </div>
            <div className="mt-8">
              <ButtonLink to='/thesis' variant="outline" size="lg">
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

      {/* ═══ Contact CTA ═══ */}
      <Section className="text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} className="max-w-2xl mx-auto"
        >
          <h2 className="font-display text-3xl md:text-4xl text-foreground mb-4">Let's build something</h2>
          <p className="text-lg text-muted-foreground mb-2">
            Open to collaboration, consulting, and interesting problems.
          </p>
          <p className="text-sm text-muted-foreground/50 italic mb-8">
            (Or just say hi. I read every message.)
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
