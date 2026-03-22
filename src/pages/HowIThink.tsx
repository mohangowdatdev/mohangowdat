import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { CyberBackground } from '@/components/CyberBackground';
import { SEOHead } from '@/components/SEOHead';
import { Section } from '@/components/Section';
import { ButtonLink } from '@/components/CustomButton';

const principles = [
  {
    title: 'Systems Over Tools',
    content: 'I approach engineering primarily as a systems problem rather than a collection of tools or features. Tools change; principles persist. I think about how systems will age over time and how easily other engineers can understand, operate, and extend them.',
    aside: 'I once spent 3 days choosing between two orchestration tools. Then realized the real question was whether we needed orchestration at all. We didn\'t.',
    insight: 'Technologies change. Principles persist.',
  },
  {
    title: 'Simple, Boring, and Correct',
    content: 'I prefer simple, boring, and correct systems over clever but fragile ones. Every technical decision involves tradeoffs. I document decisions and their rationale, prefer reversible choices, and think beyond whether something works today.',
    aside: 'My most reliable production system has zero clever hacks. It\'s so boring that nobody ever needs to debug it. That\'s the point.',
    insight: 'Clever breaks at 3am. Boring scales.',
  },
  {
    title: 'End-to-End Ownership',
    content: 'I take full ownership of outcomes, not just deliverables. This means understanding the business context, owning architecture decisions, and staying accountable beyond the handoff. When I led VMS, ownership meant everything from solo piloting a single opco to scaling across 15+.',
    aside: 'I\'ve deployed my own code to production on a Sunday because waiting until Monday meant a client couldn\'t run their Monday reporting. Ownership isn\'t a 9-to-5 concept.',
    insight: 'Own the outcome, not the task.',
  },
  {
    title: 'AI is a Systems Problem',
    content: 'My work in AI is grounded in real systems, not demos. I think about AI in terms of integration, lifecycle management, monitoring, and reliability. PipelineIQ and QueryMind exist because I believe AI should ship as production infrastructure with observability, not polished notebooks.',
    aside: 'Every AI demo I\'ve seen works perfectly on stage. Every AI system I\'ve built has taught me that the model is 20% of the problem.',
    insight: 'A model without a system is a demo.',
  },
  {
    title: 'Clarity as a Force Multiplier',
    content: 'Technical excellence means nothing without clear communication. I invest in documentation, well-structured proposals, and transparent status updates. I translate complexity for business stakeholders while maintaining precision for technical audiences.',
    aside: 'The best compliment I\'ve received: "I finally understand what the data team actually does." That took months of deliberate communication.',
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
              Philosophy
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
              How I Think
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              I've spent a lot of time thinking about how I think. Not in a navel-gazing way - but because the patterns behind decisions matter more than any individual decision. Here's what I've figured out so far.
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

              <div className="lg:col-span-7 space-y-4">
                <h2 className="font-display text-2xl md:text-3xl text-foreground">
                  {principle.title}
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  {principle.content}
                </p>
                {/* Personal aside */}
                <p className="text-sm text-muted-foreground/60 italic border-l-2 border-border pl-4">
                  {principle.aside}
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
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto space-y-8"
        >
          <blockquote>
            <p className="font-display text-2xl md:text-3xl text-foreground mb-6 leading-relaxed">
              "The best solutions come from understanding the problem deeply, not from having the best tools."
            </p>
            <cite className="text-muted-foreground not-italic font-mono text-sm">
              - A principle I return to often
            </cite>
          </blockquote>

          <div className="pt-4">
            <p className="text-sm text-muted-foreground mb-4">Curious how these principles show up in real systems?</p>
            <ButtonLink to="/works" variant="heroOutline" size="lg">
              See it in practice
              <ArrowRight className="ml-2 h-4 w-4" />
            </ButtonLink>
          </div>
        </motion.div>
      </Section>
    </>
  );
};

export default HowIThinkPage;
