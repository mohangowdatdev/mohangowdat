import { motion } from 'framer-motion';
import { SEOHead } from '@/components/SEOHead';
import { Section } from '@/components/Section';

const principles = [
  {
    title: 'Systems Over Tools',
    content: 'I approach engineering primarily as a systems problem rather than a collection of tools or features. Tools change; principles persist. I think about how systems will age over time and how easily other engineers can understand, operate, and extend them. This mindset has shaped everything from metadata-driven pipeline design to 9-environment CI/CD architectures.',
    insight: 'Technologies change. Principles persist.',
  },
  {
    title: 'Simple, Boring, and Correct',
    content: 'I prefer simple, boring, and correct systems over clever but fragile ones. Every technical decision involves tradeoffs. I document decisions and their rationale, prefer reversible choices, and consistently think beyond whether something works to how it behaves under scale, failure, and changing requirements.',
    insight: 'Clever breaks at 3am. Boring scales.',
  },
  {
    title: 'End-to-End Ownership',
    content: 'I take full ownership of outcomes, not just deliverables. This means understanding the business context, owning architecture decisions, and staying accountable beyond the handoff. When I led the VMS programme, ownership meant everything from solo piloting a single opco to scaling the platform across 15+ operating companies with a team of 5.',
    insight: 'Own the outcome, not the task.',
  },
  {
    title: 'AI is a Systems Problem',
    content: 'My work in AI is grounded in real systems, not demos. I think about AI primarily in terms of integration, lifecycle management, monitoring, and reliability. PipelineIQ and QueryMind exist because I believe AI should be shipped as production infrastructure with observability, not as polished notebooks.',
    insight: 'A model without a system is a demo.',
  },
  {
    title: 'Clarity as a Force Multiplier',
    content: 'Technical excellence means nothing without clear communication. I invest in clear documentation, well-structured proposals, and transparent status updates. As the primary liaison between our internal team and a UK client engineering team, I translate complexity for business stakeholders while maintaining precision for technical audiences.',
    insight: 'If you can\'t explain it, you don\'t own it.',
  },
];

const HowIThinkPage = () => {
  return (
    <>
      <SEOHead
        title="How I Think"
        description="Systems-first thinking, end-to-end ownership, and engineering principles that guide my work as a data engineer and technical leader."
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
              Beyond technical skills, how someone approaches problems defines their impact. These are the principles I've built through shipping enterprise systems, leading teams, and making hard decisions under real constraints.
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
              <div className="lg:col-span-2">
                <span className="font-display text-5xl md:text-6xl text-primary/20">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>

              <div className="lg:col-span-7">
                <h2 className="font-display text-2xl md:text-3xl text-foreground mb-4">
                  {principle.title}
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  {principle.content}
                </p>
              </div>

              <div className="lg:col-span-3">
                <div className="p-4 border-l-2 border-primary/30 bg-muted/30 rounded-r-lg">
                  <span className="text-xs font-mono font-medium uppercase tracking-wider text-primary mb-2 block">
                    Core Belief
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

      {/* Quote */}
      <Section muted className="text-center">
        <motion.blockquote
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto"
        >
          <p className="font-display text-2xl md:text-3xl text-foreground mb-6 leading-relaxed">
            "The best solutions come from understanding the problem deeply, not from having the best tools."
          </p>
          <cite className="text-muted-foreground not-italic font-mono text-sm">
            — A principle I return to often
          </cite>
        </motion.blockquote>
      </Section>
    </>
  );
};

export default HowIThinkPage;
