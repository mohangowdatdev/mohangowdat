import { motion } from 'framer-motion';
import { ArrowRight, Mail, Linkedin, Github } from 'lucide-react';
import { SEOHead } from '@/components/SEOHead';
import { Section, SectionHeader } from '@/components/Section';
import { ButtonLink } from '@/components/CustomButton';

const AboutPage = () => {
  return (
    <>
      <SEOHead
        title="About & Contact"
        description="Learn more about my background, values, and how to get in touch. Open to leadership roles, collaborations, and meaningful conversations."
        path="/about"
      />

      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
            {/* Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7"
            >
              <span className="inline-block text-xs font-medium tracking-widest uppercase text-primary mb-6">
                About Me
              </span>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground mb-8">
                Building with<br />purpose and clarity
              </h1>
              
              <div className="space-y-6 text-muted-foreground text-lg">
                <p>
                  I'm a data engineer with deep experience in AI systems, transitioning 
                  deliberately into leadership and independent product development. 
                  I've spent years not just writing code, but owning outcomes—understanding 
                  constraints, making tradeoffs, and shipping solutions that work in production.
                </p>
                <p>
                  What drives me isn't the technology itself, but the impact it enables. 
                  The best systems are the ones people can rely on. The best leaders are 
                  the ones who make their teams better. I'm working to be both.
                </p>
                <p>
                  I believe in depth over breadth, in shipping over perfecting, and in 
                  building things that last. Whether it's a data pipeline, an indie product, 
                  or a team culture—I approach each with the same care and ownership.
                </p>
              </div>
            </motion.div>

            {/* Values */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-5"
            >
              <div className="sticky top-32 p-8 rounded-xl border border-border bg-card/50">
                <h2 className="font-display text-xl text-foreground mb-6">
                  Values That Guide Me
                </h2>
                <ul className="space-y-4">
                  {[
                    { title: 'Ownership', desc: 'I take responsibility for outcomes, not just tasks.' },
                    { title: 'Clarity', desc: 'I value clear thinking and clear communication.' },
                    { title: 'Depth', desc: 'I prefer deep expertise over surface-level familiarity.' },
                    { title: 'Growth', desc: 'I invest in becoming better, continuously.' },
                    { title: 'Impact', desc: 'I focus on what matters, not what\'s trendy.' },
                  ].map((value) => (
                    <li key={value.title} className="flex items-start gap-3">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      <div>
                        <span className="font-medium text-foreground">{value.title}</span>
                        <span className="text-muted-foreground"> — {value.desc}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <Section muted>
        <div className="max-w-3xl mx-auto text-center">
          <SectionHeader
            centered
            label="Get in Touch"
            title="Let's Connect"
            description="Open to leadership opportunities, technical collaborations, and meaningful conversations about data, AI, and building products."
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Primary CTA */}
            <a
              href="mailto:hello@mohangowdat.com"
              className="inline-flex items-center gap-3 px-8 py-4 bg-foreground text-background rounded-lg hover:bg-foreground/90 transition-colors shadow-medium hover:shadow-lift"
            >
              <Mail className="w-5 h-5" />
              <span className="font-medium">hello@mohangowdat.com</span>
            </a>

            {/* Social links */}
            <div className="flex justify-center gap-6">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
              >
                <Linkedin className="w-5 h-5" />
                <span>LinkedIn</span>
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
              >
                <Github className="w-5 h-5" />
                <span>GitHub</span>
              </a>
            </div>

            {/* Context */}
            <p className="text-sm text-muted-foreground max-w-lg mx-auto">
              I read every message. If you're working on something interesting in the 
              data/AI space, or looking for someone to lead technical initiatives, 
              I'd love to hear from you.
            </p>
          </motion.div>
        </div>
      </Section>

      {/* Final note */}
      <Section>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto text-center"
        >
          <blockquote className="font-display text-2xl md:text-3xl text-foreground leading-relaxed">
            "The future belongs to those who build it—<br />
            with care, with clarity, with conviction."
          </blockquote>
        </motion.div>
      </Section>
    </>
  );
};

export default AboutPage;
