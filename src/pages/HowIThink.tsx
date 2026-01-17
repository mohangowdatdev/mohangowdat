import { motion } from 'framer-motion';
import { SEOHead } from '@/components/SEOHead';
import { Section, SectionHeader } from '@/components/Section';

const principles = [
  {
    title: 'Decomposing Ambiguity',
    content: `When faced with unclear requirements or complex problems, I don't wait for perfect information. I break problems into smaller, testable hypotheses. I identify the highest-risk assumptions first and validate them before committing to architecture. This approach reduces costly late-stage pivots and builds confidence incrementally.`,
    insight: 'Clarity is often found through action, not analysis.',
  },
  {
    title: 'Architectural Tradeoffs',
    content: `Every technical decision involves tradeoffs. I think in terms of constraints—time, budget, team capabilities, scale requirements, maintainability. I document decisions and their rationale, making it easier to revisit them as constraints evolve. I prefer reversible decisions over perfect ones.`,
    insight: 'The best architecture is one that can evolve.',
  },
  {
    title: 'Balancing Speed, Quality, and Scale',
    content: `Shipping fast doesn't mean shipping carelessly. I understand when to take shortcuts and when to invest in foundations. Early-stage products need velocity; scaling systems need reliability. I calibrate my approach based on the stage, stakes, and sustainability requirements of each project.`,
    insight: 'Know what to optimize for at each stage.',
  },
  {
    title: 'Ownership & Accountability',
    content: `I take end-to-end ownership of outcomes, not just tasks. This means understanding the business context, communicating proactively with stakeholders, and staying accountable beyond the handoff. If something breaks in production, I'm there to fix it and prevent recurrence.`,
    insight: 'Ownership extends beyond code to outcomes.',
  },
  {
    title: 'Communication as a Tool',
    content: `Technical excellence means nothing if it can't be communicated. I invest in clear documentation, well-structured proposals, and transparent status updates. I translate complexity into actionable insights for non-technical stakeholders while maintaining precision for technical audiences.`,
    insight: 'Communication is force multiplier for impact.',
  },
];

const HowIThinkPage = () => {
  return (
    <>
      <SEOHead
        title="How I Think"
        description="My approach to problem-solving, architectural decisions, and delivering outcomes. Principles that guide my work as a data engineer and emerging leader."
        path="/how-i-think"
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
              Philosophy
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
              How I Think
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              Beyond technical skills, how someone approaches problems defines their impact. 
              These principles guide my decisions, from architecture to leadership.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Principles */}
      <Section>
        <div className="space-y-16 md:space-y-24">
          {principles.map((principle, index) => (
            <motion.article
              key={principle.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12"
            >
              {/* Number */}
              <div className="lg:col-span-2">
                <span className="font-display text-5xl md:text-6xl text-primary/20">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>

              {/* Content */}
              <div className="lg:col-span-7">
                <h2 className="font-display text-2xl md:text-3xl text-foreground mb-4">
                  {principle.title}
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  {principle.content}
                </p>
              </div>

              {/* Insight */}
              <div className="lg:col-span-3">
                <div className="p-4 border-l-2 border-primary/30 bg-muted/30 rounded-r-lg">
                  <span className="text-xs font-medium uppercase tracking-wider text-primary mb-2 block">
                    Key Insight
                  </span>
                  <p className="text-sm text-foreground italic">
                    {principle.insight}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </Section>

      {/* Quote Section */}
      <Section muted className="text-center">
        <motion.blockquote
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto"
        >
          <p className="font-display text-2xl md:text-3xl text-foreground mb-6 leading-relaxed">
            "The best solutions come from understanding the problem deeply, 
            not from having the best tools."
          </p>
          <cite className="text-muted-foreground not-italic">
            — A principle I return to often
          </cite>
        </motion.blockquote>
      </Section>
    </>
  );
};

export default HowIThinkPage;
