import { motion } from 'framer-motion';
import { ArrowRight, Layers, Brain, Users } from 'lucide-react';
import { SEOHead } from '@/components/SEOHead';
import { Section, SectionHeader } from '@/components/Section';
import { SignalCard } from '@/components/SignalCard';
import { ButtonLink } from '@/components/CustomButton';
import { HeroBackground } from '@/components/HeroBackground';

const HomePage = () => {
  return (
    <>
      <SEOHead
        title="Home"
        description="Data engineer with deep AI systems expertise, transitioning into leadership, management, and independent product development. Building systems that scale."
        path="/"
      />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20">
        <HeroBackground />
        
        <div className="section-container relative z-10">
          <div className="max-w-4xl">
            {/* Overline */}
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-block text-xs font-medium tracking-widest uppercase text-primary mb-6"
            >
              Data Engineer & AI Systems Leader
            </motion.span>

            {/* Main headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-foreground mb-6 leading-[1.1]"
            >
              Engineering systems that{' '}
              <span className="relative">
                scale
                <svg className="absolute -bottom-2 left-0 w-full h-3 text-primary/30" viewBox="0 0 100 12" preserveAspectRatio="none">
                  <path d="M0,8 Q25,0 50,8 T100,8" stroke="currentColor" strokeWidth="2" fill="none" />
                </svg>
              </span>
              ,<br />
              leading with clarity.
            </motion.h1>

            {/* Subtext */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-10"
            >
              Experienced data engineer with deep AI systems expertise, intentionally evolving 
              into leadership, management, and building independent products that solve real problems.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <ButtonLink to="/systems" variant="hero" size="xl">
                View My Work
                <ArrowRight className="ml-2 h-4 w-4" />
              </ButtonLink>
              <ButtonLink to="/how-i-think" variant="heroOutline" size="xl">
                How I Think
              </ButtonLink>
            </motion.div>
          </div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="absolute bottom-12 left-1/2 -translate-x-1/2 hidden md:block"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="w-6 h-10 rounded-full border-2 border-foreground/20 flex items-start justify-center p-2"
            >
              <div className="w-1 h-2 rounded-full bg-foreground/40" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Signal Blocks Section */}
      <Section muted>
        <SectionHeader
          label="Core Competencies"
          title="What I Bring"
          description="Deep technical expertise combined with the mindset and skills to lead teams and ship meaningful products."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <SignalCard
            icon={<Layers className="w-8 h-8" />}
            title="Systems Thinking"
            description="Designing architectures that balance performance, reliability, and maintainability. Understanding how components interact at scale."
            delay={0}
          />
          <SignalCard
            icon={<Brain className="w-8 h-8" />}
            title="AI & Data Engineering"
            description="Production-grade ML pipelines, data infrastructure, and AI systems that operate reliably under real-world constraints."
            delay={0.1}
          />
          <SignalCard
            icon={<Users className="w-8 h-8" />}
            title="Leadership & Ownership"
            description="Driving clarity in ambiguity, mentoring teams, and taking full ownership of outcomes from conception to production."
            delay={0.2}
          />
        </div>
      </Section>

      {/* Brief About Section */}
      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <SectionHeader
              label="About"
              title="Built to lead, ready to build"
            />
            <div className="space-y-4 text-muted-foreground">
              <p>
                I've spent years building and scaling data and AI systems—not just writing code, 
                but owning outcomes. Understanding constraints, making architectural decisions that 
                last, and shipping solutions that work in production.
              </p>
              <p>
                Now I'm channeling that experience into leadership roles and independent product 
                development. I believe the best technical leaders have deep hands-on experience, 
                and I'm ready to bring that depth to teams and products.
              </p>
            </div>
            <div className="mt-8">
              <ButtonLink to="/about" variant="outline" size="lg">
                More About Me
                <ArrowRight className="ml-2 h-4 w-4" />
              </ButtonLink>
            </div>
          </div>

          {/* Stats/Quick facts */}
          <div className="grid grid-cols-2 gap-6">
            {[
              { value: '7+', label: 'Years of Experience' },
              { value: '15+', label: 'Systems Shipped' },
              { value: '5+', label: 'Teams Mentored' },
              { value: '∞', label: 'Lessons Learned' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-lg border border-border bg-card/30"
              >
                <div className="font-display text-3xl md:text-4xl text-foreground mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* CTA Section */}
      <Section muted className="text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <h2 className="font-display text-3xl md:text-4xl text-foreground mb-6">
            Let's build something meaningful
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Open to leadership opportunities, technical collaborations, 
            and conversations about AI systems at scale.
          </p>
          <ButtonLink to="/about" variant="hero" size="xl">
            Get in Touch
            <ArrowRight className="ml-2 h-4 w-4" />
          </ButtonLink>
        </motion.div>
      </Section>
    </>
  );
};

export default HomePage;
