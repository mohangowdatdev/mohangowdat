import { motion } from 'framer-motion';
import { CyberBackground, PageHero } from '@/components/CyberBackground';
import { SEOHead } from '@/components/SEOHead';
import { Section, SectionHeader } from '@/components/Section';
import { ButtonLink } from '@/components/CustomButton';
import {
  ArrowRight, Target, Users, Compass, MessageSquare, GitMerge,
  Brain, Zap, Shield, Eye, Layers, Code2, Heart, Dumbbell,
  BookOpen, Coffee, Flame, Container, Activity, Database,
  Cloud, Server, Workflow, Lightbulb, Lock, RefreshCcw
} from 'lucide-react';
import {
  RadarChart, PolarGrid, PolarAngleAxis, Radar,
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Cell, Tooltip
} from 'recharts';

/* ═══════════════════════════════════════════════════
   THESIS — How I think, lead, and live.
   Infographic-first. Not a textbook.
   ═══════════════════════════════════════════════════ */

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.5 },
};

/* ─── Data ──────────────────────────────────────── */

const RADAR_DATA = [
  { axis: 'Architecture', value: 92 },
  { axis: 'Mentorship', value: 78 },
  { axis: 'Execution', value: 88 },
  { axis: 'Communication', value: 82 },
  { axis: 'Observability', value: 85 },
  { axis: 'Systems Design', value: 90 },
];

const TIME_SPLIT = [
  { name: 'Architecting', hours: 30, color: 'hsl(var(--primary))' },
  { name: 'Code Reviews', hours: 20, color: 'hsl(var(--secondary))' },
  { name: 'Mentoring', hours: 15, color: 'hsl(168, 84%, 45%)' },
  { name: 'Stakeholders', hours: 15, color: 'hsl(45, 90%, 55%)' },
  { name: 'Deep Coding', hours: 20, color: 'hsl(280, 60%, 55%)' },
];

const PRINCIPLES = [
  {
    icon: Layers,
    title: 'Systems Over Tools',
    short: 'Tools change. Principles persist. I think in systems, not stacks.',
    aside: 'I once spent 3 days choosing between orchestration tools. Then realized we didn\'t need orchestration at all.',
    belief: 'Technologies change. Principles persist.',
    domain: 'Engineering',
  },
  {
    icon: Shield,
    title: 'Simple, Boring, Correct',
    short: 'Every clever hack is a future incident. I build for 3 AM reliability, not demo-day impressions.',
    aside: 'My most reliable system has zero clever hacks. It\'s so boring nobody debugs it. That\'s the point.',
    belief: 'Clever breaks at 3am. Boring scales.',
    domain: 'Engineering',
  },
  {
    icon: Eye,
    title: 'End-to-End Ownership',
    short: 'I own outcomes, not deliverables. From pilot to 15+ opco rollout, ownership means everything.',
    aside: 'I\'ve deployed on a Sunday because a client needed Monday reporting. Ownership isn\'t 9-to-5.',
    belief: 'Own the outcome, not the task.',
    domain: 'Leadership',
  },
  {
    icon: Brain,
    title: 'AI is a Systems Problem',
    short: 'The model is 20% of the work. Integration, lifecycle, monitoring, reliability - that\'s the real job.',
    aside: 'Every AI demo works on stage. Every AI system I\'ve built taught me the model is the easy part.',
    belief: 'A model without a system is a demo.',
    domain: 'AI',
  },
  {
    icon: MessageSquare,
    title: 'Clarity as a Multiplier',
    short: 'If you can\'t explain it to business, you don\'t own it. I translate complexity without losing precision.',
    aside: 'Best compliment I\'ve received: "I finally understand what the data team does." Took months of effort.',
    belief: 'If you can\'t explain it, you don\'t own it.',
    domain: 'Communication',
  },
  {
    icon: Lock,
    title: 'Trust is Earned Daily',
    short: 'I became a lead not because I asked, but because I was already doing it. Trust compounds through craft.',
    aside: 'Nobody hands you leadership. You earn it one architectural decision, one late-night deploy at a time.',
    belief: 'Leadership is a verb, not a title.',
    domain: 'Leadership',
  },
];

const LEADERSHIP_AREAS = [
  {
    icon: Target,
    title: 'Technical Decisions',
    metric: '9',
    metricLabel: 'Env CI/CD Pipeline',
    content: 'I own platform reliability end-to-end: architecture, data modeling, orchestration, promotion gates, feedback loops, and cost-aware scaling.',
    example: 'Led all architectural decisions for a FTSE-listed conglomerate\'s EMEA data platform.',
  },
  {
    icon: Users,
    title: 'Team Growth',
    metric: '1→5',
    metricLabel: 'Engineers in 12mo',
    content: 'I lead 2 Senior DEs and 3 DEs as both technical anchor and Scrum Master. Engineers come to me for architectural clarity and ambiguous requirements.',
    example: 'Established code review culture, sprint cadence, and cross-team delivery with UK client engineering.',
  },
  {
    icon: Compass,
    title: 'Clarity in Chaos',
    metric: '15+',
    metricLabel: 'Opcos Onboarded',
    content: 'Most valuable work happens in ambiguous spaces. I break vague problems into actionable chunks and build momentum when the path isn\'t clear.',
    example: 'Sole engineer on the EDM pilot. Outcome triggered the full EMEA-wide programme rollout.',
  },
  {
    icon: MessageSquare,
    title: 'Cross-Team Delivery',
    metric: '60+',
    metricLabel: 'Technical Interviews',
    content: 'Primary liaison between internal engineering and UK client teams. I manage sprint planning, PR governance, and architecture proposals.',
    example: 'Led data maturity assessments for ~10 enterprise client engagements.',
  },
  {
    icon: GitMerge,
    title: 'Community Builder',
    metric: '4',
    metricLabel: 'Tech Clubs Founded',
    content: 'Co-founded STIC, the largest multi-institute tech club under VTU spanning robotics, 3D printing, aerodynamics, and CUDA.',
    example: 'IEEE Vice Chair. Built speaker networks. One Docker session ran twice in the same week due to demand.',
  },
];

const CROSSLINKS = [
  {
    from: 'Data Engineering',
    to: 'Leadership',
    icon: Database,
    insight: 'Building 30+ parameterized pipelines taught me that systems thinking IS leadership thinking. Good abstractions scale people, not just data.',
  },
  {
    from: 'AI / ML',
    to: 'Systems Design',
    icon: Brain,
    insight: 'Deploying multimodal AI into production proved that the hardest engineering isn\'t the model. It\'s the lifecycle: versioning, monitoring, graceful degradation.',
  },
  {
    from: 'DevOps',
    to: 'Team Culture',
    icon: Container,
    insight: '9-environment CI/CD isn\'t a DevOps win, it\'s a culture win. When deploys are safe, engineers take bigger bets. Confidence compounds.',
  },
  {
    from: 'Physical Discipline',
    to: 'Engineering Stamina',
    icon: Dumbbell,
    insight: 'Consistency in training mirrors consistency in craft. Both are about showing up when motivation is absent. Results come from habits, not inspiration.',
  },
  {
    from: 'Reading & Writing',
    to: 'Technical Clarity',
    icon: BookOpen,
    insight: 'Writing blog posts forces me to understand my own decisions. If I can\'t explain a tradeoff in 3 paragraphs, I probably don\'t understand it well enough.',
  },
  {
    from: 'Indie Building',
    to: 'Ownership Mindset',
    icon: Workflow,
    insight: 'Side projects sharpen end-to-end thinking. When you\'re the only engineer, designer, and ops person, you learn what actually matters fast.',
  },
];

// Rocket alias removed - using Workflow directly

const DECISION_STEPS = [
  { label: 'Define the Problem', icon: Target, detail: 'Not the symptom. The actual constraint or tradeoff.' },
  { label: 'Map Assumptions', icon: Eye, detail: 'Make every assumption explicit. Even uncomfortable ones.' },
  { label: 'Prefer Reversible', icon: RefreshCcw, detail: 'One-way doors need conviction. Two-way doors need speed.' },
  { label: 'Document the Why', icon: BookOpen, detail: 'Decisions without rationale are tech debt with interest.' },
  { label: 'Ship & Observe', icon: Activity, detail: 'Monitoring proves you right. Or teaches you faster.' },
];

const WAYS_OF_WORKING = [
  { label: 'Evidence over opinion', icon: BarChartIcon, detail: 'I bring data to architecture discussions, not preferences.' },
  { label: 'Explicit tradeoffs', icon: Layers, detail: 'Every proposal includes what we\'re giving up and why.' },
  { label: 'Async-first comms', icon: MessageSquare, detail: 'Written proposals over meetings. Meetings for alignment, not information.' },
  { label: 'Incremental delivery', icon: Zap, detail: 'Ship the boring version first. Iterate with real feedback.' },
];

function BarChartIcon(props: any) {
  return <Flame {...props} />;
}

/* ═══════════════════════════════════════════════════
   PAGE COMPONENT
   ═══════════════════════════════════════════════════ */

const ThesisPage = () => {
  return (
    <>
      <SEOHead
        title="Thesis - How I Think, Lead & Build"
        description="Engineering principles, leadership philosophy, decision frameworks, and the cross-domain connections that shape how I build systems and grow teams."
        path="/thesis"
      />

      {/* ═══ HERO ═══ */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
        <CyberBackground variant="hero" />
        <div className="section-container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl"
          >
            <span className="inline-block text-xs font-medium tracking-widest uppercase text-primary mb-6">
              Principles · Leadership · Ways of Working
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground mb-6 leading-[1.1]">
              My Thesis
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
              This isn't a manifesto. It's a working document, the operating system behind how I think about systems, lead teams, make decisions, and connect the dots across domains. It evolves. That's the point.
            </p>

            {/* Quick stats bar */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="mt-10 flex flex-wrap gap-6 md:gap-10"
            >
              {[
                { value: '6', label: 'Core Principles' },
                { value: '5', label: 'Leadership Pillars' },
                { value: '6', label: 'Cross-Domain Links' },
                { value: '5', label: 'Decision Steps' },
              ].map((s) => (
                <div key={s.label} className="flex items-baseline gap-2">
                  <span className="font-display text-2xl md:text-3xl text-primary font-medium">{s.value}</span>
                  <span className="text-xs text-muted-foreground uppercase tracking-wider">{s.label}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══ SECTION 1: OPERATING PRINCIPLES ═══ */}
      <Section>
        <SectionHeader
          label="Foundation"
          title="Operating Principles"
          description="These aren't aspirational. They're how I actually make decisions every day."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PRINCIPLES.map((p, i) => (
            <motion.div
              key={p.title}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: i * 0.07 }}
              className="group relative p-6 rounded-2xl border border-border/40 bg-card/50 hover:border-primary/30 transition-all duration-300"
            >
              {/* Domain tag */}
              <span className="absolute top-4 right-4 text-[10px] font-mono uppercase tracking-widest text-muted-foreground/50">
                {p.domain}
              </span>

              <div className="p-2.5 rounded-xl bg-primary/10 text-primary w-fit mb-4">
                <p.icon className="w-5 h-5" />
              </div>

              <h3 className="font-display text-lg text-foreground mb-2">{p.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">{p.short}</p>

              {/* Aside */}
              <p className="text-xs text-muted-foreground/50 italic border-l-2 border-border/40 pl-3 mb-4">
                {p.aside}
              </p>

              {/* Core belief pill */}
              <div className="px-3 py-1.5 rounded-full bg-primary/5 border border-primary/15 inline-block">
                <span className="text-[11px] font-medium text-primary">{p.belief}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* ═══ SECTION 2: LEADERSHIP DNA ═══ */}
      <Section muted>
        <SectionHeader
          label="Leadership"
          title="Leadership DNA"
          description="I became a lead not because I asked for it, but because I was already doing it. Earned through craft, not credentials."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Radar Chart */}
          <motion.div {...fadeUp} className="lg:col-span-5">
            <div className="p-6 rounded-2xl border border-border/40 bg-card/50">
              <h3 className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-4">Leadership Radar</h3>
              <ResponsiveContainer width="100%" height={300}>
                <RadarChart data={RADAR_DATA} cx="50%" cy="50%">
                  <PolarGrid stroke="hsl(var(--border))" strokeOpacity={0.5} />
                  <PolarAngleAxis
                    dataKey="axis"
                    tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11, fontFamily: 'var(--font-mono)' }}
                  />
                  <Radar
                    name="Strength"
                    dataKey="value"
                    stroke="hsl(var(--primary))"
                    fill="hsl(var(--primary))"
                    fillOpacity={0.15}
                    strokeWidth={2}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            {/* Time split bar chart */}
            <div className="mt-6 p-6 rounded-2xl border border-border/40 bg-card/50">
              <h3 className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-4">Typical Week (%)</h3>
              <ResponsiveContainer width="100%" height={180}>
                <BarChart data={TIME_SPLIT} layout="vertical" margin={{ left: 0, right: 16 }}>
                  <XAxis type="number" hide />
                  <YAxis
                    type="category"
                    dataKey="name"
                    width={100}
                    tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      background: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                      fontSize: '12px',
                    }}
                    formatter={(value: number) => [`${value}%`, 'Time']}
                  />
                  <Bar dataKey="hours" radius={[0, 6, 6, 0]} barSize={16}>
                    {TIME_SPLIT.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Leadership areas */}
          <div className="lg:col-span-7 space-y-5">
            {LEADERSHIP_AREAS.map((area, i) => (
              <motion.div
                key={area.title}
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: i * 0.08 }}
                className="flex gap-5 p-5 rounded-2xl border border-border/40 bg-card/50 hover:border-primary/20 transition-colors"
              >
                {/* Metric block */}
                <div className="flex-shrink-0 w-20 text-center">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary mx-auto w-fit mb-2">
                    <area.icon className="w-4 h-4" />
                  </div>
                  <span className="font-display text-xl text-primary font-bold block">{area.metric}</span>
                  <span className="text-[9px] text-muted-foreground uppercase tracking-wider leading-tight block">{area.metricLabel}</span>
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-display text-base text-foreground mb-1.5">{area.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-2">{area.content}</p>
                  <div className="px-3 py-1.5 bg-muted/40 rounded-lg inline-block">
                    <span className="text-[11px] text-foreground/70">
                      <span className="font-mono text-primary/70 mr-1.5">▸</span>
                      {area.example}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ═══ SECTION 3: DECISION FRAMEWORK ═══ */}
      <Section>
        <SectionHeader
          label="Framework"
          title="How I Make Decisions"
          description="Not a flowchart. More like a checklist I run in my head before committing to anything non-trivial."
        />

        {/* Pipeline visualization */}
        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 md:gap-0">
            {DECISION_STEPS.map((step, i) => (
              <motion.div
                key={step.label}
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: i * 0.1 }}
                className="relative flex flex-col items-center text-center"
              >
                {/* Connector line */}
                {i < DECISION_STEPS.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-px bg-gradient-to-r from-primary/30 to-primary/10 z-0" />
                )}

                <div className="relative z-10 p-3 rounded-2xl bg-primary/10 text-primary mb-3">
                  <step.icon className="w-5 h-5" />
                </div>
                <span className="font-mono text-[10px] text-primary/60 uppercase tracking-widest mb-1">
                  Step {i + 1}
                </span>
                <h4 className="font-display text-sm text-foreground font-medium mb-1">{step.label}</h4>
                <p className="text-xs text-muted-foreground leading-relaxed max-w-[180px]">{step.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Ways of working grid */}
        <div className="mt-16">
          <h3 className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-6">Ways of Working</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {WAYS_OF_WORKING.map((w, i) => (
              <motion.div
                key={w.label}
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: i * 0.06 }}
                className="p-5 rounded-xl border border-border/30 bg-card/30 hover:bg-card/60 transition-colors"
              >
                <div className="p-2 rounded-lg bg-secondary/10 text-secondary w-fit mb-3">
                  <w.icon className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-medium text-foreground mb-1">{w.label}</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">{w.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ═══ SECTION 4: CROSS-DOMAIN CONNECTIONS ═══ */}
      <Section muted>
        <SectionHeader
          label="Interconnections"
          title="Cross-Domain Wiring"
          description="The most interesting insights come from connecting things that don't obviously belong together."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {CROSSLINKS.map((link, i) => (
            <motion.div
              key={`${link.from}-${link.to}`}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: i * 0.08 }}
              className="p-6 rounded-2xl border border-border/40 bg-card/50 hover:border-secondary/30 transition-colors group"
            >
              {/* Connection header */}
              <div className="flex items-center gap-2 mb-4">
                <span className="text-[11px] font-mono text-primary bg-primary/10 px-2 py-0.5 rounded">{link.from}</span>
                <ArrowRight className="w-3 h-3 text-muted-foreground/40" />
                <span className="text-[11px] font-mono text-secondary bg-secondary/10 px-2 py-0.5 rounded">{link.to}</span>
              </div>

              <div className="p-2 rounded-lg bg-muted/30 text-muted-foreground w-fit mb-3 group-hover:text-primary transition-colors">
                <link.icon className="w-4 h-4" />
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed">{link.insight}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* ═══ SECTION 5: THE PERSONAL STACK ═══ */}
      <Section>
        <SectionHeader
          label="Personal"
          title="The Other Stack"
          description="Engineering is a discipline. So is everything else I invest in. They feed each other."
        />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: Dumbbell, label: 'Training', detail: '5x/week. Progressive overload. Consistency compounds.', color: 'primary' },
            { icon: BookOpen, label: 'Reading', detail: 'Systems, biography, philosophy. 2-3 books/month.', color: 'secondary' },
            { icon: Code2, label: 'Indie Building', detail: 'Side projects for learning and open-source contribution.', color: 'primary' },
            { icon: Coffee, label: 'Blogging', detail: 'Writing to clarify thinking. Publishing to share it.', color: 'secondary' },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: i * 0.08 }}
              className="p-5 rounded-2xl border border-border/40 bg-card/50 text-center hover:border-primary/20 transition-colors"
            >
              <div className={`p-3 rounded-xl bg-${item.color}/10 text-${item.color} w-fit mx-auto mb-3`}>
                <item.icon className="w-5 h-5" />
              </div>
              <h4 className="font-display text-sm font-medium text-foreground mb-1">{item.label}</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">{item.detail}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* ═══ SECTION 6: VISION ═══ */}
      <Section muted>
        <div className="max-w-4xl mx-auto">
          <motion.div {...fadeUp} className="text-center mb-12">
            <span className="inline-block text-xs font-medium tracking-widest uppercase text-primary mb-4">
              Direction
            </span>
            <h2 className="font-display text-3xl md:text-4xl text-foreground mb-4">Two Paths, One Foundation</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              I don't know which path I'll take. But I know both require the same thing: deep craft, earned trust, and the ability to hold complexity without losing clarity.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: 'Path A: Technical Leadership',
                description: 'Leading high-performing teams on high-stakes AI and data systems. Contributing to both technical outcomes and the growth of people.',
                tags: ['Staff/Principal Engineer', 'Engineering Manager', 'VP Engineering'],
                icon: Users,
              },
              {
                title: 'Path B: Founder',
                description: 'Building a company that delivers AI and data systems for serious clients while creating products in parallel. Independence with impact.',
                tags: ['AI/Data Consultancy', 'Product Studio', 'Open-Source First'],
                icon: Lightbulb,
              },
            ].map((path, i) => (
              <motion.div
                key={path.title}
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: i * 0.1 }}
                className="p-8 rounded-2xl border border-border/40 bg-card/50 hover:border-primary/20 transition-colors"
              >
                <div className="p-3 rounded-xl bg-primary/10 text-primary w-fit mb-4">
                  <path.icon className="w-6 h-6" />
                </div>
                <h3 className="font-display text-xl text-foreground mb-3">{path.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{path.description}</p>
                <div className="flex flex-wrap gap-2">
                  {path.tags.map((t) => (
                    <span key={t} className="px-2.5 py-1 text-[10px] font-mono rounded-full bg-muted/50 text-muted-foreground border border-border/30">
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.div {...fadeUp} className="text-center mt-12 space-y-4">
            <p className="text-sm text-muted-foreground">Want to see these principles in action?</p>
            <div className="flex justify-center gap-4 flex-wrap">
              <ButtonLink to="/works" variant="heroOutline" size="lg">
                See My Work <ArrowRight className="ml-2 h-4 w-4" />
              </ButtonLink>
              <ButtonLink to="/contact" variant="hero" size="lg">
                Start a Conversation <ArrowRight className="ml-2 h-4 w-4" />
              </ButtonLink>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* ═══ CLOSING QUOTE ═══ */}
      <Section className="text-center">
        <motion.blockquote
          {...fadeUp}
          className="max-w-3xl mx-auto"
        >
          <p className="font-display text-2xl md:text-3xl text-foreground leading-relaxed mb-4">
            "The best solutions come from understanding the problem deeply, not from having the best tools."
          </p>
          <cite className="text-muted-foreground not-italic font-mono text-sm">
            - A principle I return to often
          </cite>
        </motion.blockquote>
      </Section>
    </>
  );
};

export default ThesisPage;
