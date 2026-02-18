import { motion } from "framer-motion";
import { ArrowRight, Layers, Brain, Users, Database, Cloud, Terminal, Github, Linkedin, Mail } from "lucide-react";
import { SEOHead } from "@/components/SEOHead";
import { Section, SectionHeader, GlassSection } from "@/components/Section";
import { SignalCard, FeaturedCard } from "@/components/SignalCard";
import { ButtonLink } from "@/components/CustomButton";
import { HeroBackground } from "@/components/HeroBackground";
import { MicroTilt } from "@/components/MicroTilt";
import { useMouseParallax } from "@/hooks/use-mouse-parallax";

const HomePage = () => {
  const { containerRef, isActive } = useMouseParallax({ damping: 0.06 });

  return (
    <>
      <SEOHead
        title="Senior Data Engineer & AI Systems Builder"
        description="Senior Data Engineer at Inclined Plane, building orchestration platforms and production-grade data systems. Expanding into AI engineering and open-source tools."
        path="/"
      />

      {/* Hero Section */}
      <section ref={containerRef as React.RefObject<HTMLElement>} className="relative min-h-screen flex items-center pt-20">
        <HeroBackground isInteractive={isActive} />

        <div className="section-container relative z-10">
          <div className="max-w-4xl">
            {/* Role tag */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-panel text-xs font-medium text-primary mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Senior Data Engineer @ Inclined Plane
            </motion.div>

            {/* Main headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-foreground mb-6 leading-[1.1]"
            >
              I build <span className="text-gradient">data systems</span> and{" "}
              <span className="text-gradient-reverse">AI-enabled tools</span>
            </motion.h1>

            {/* Subtext */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-10"
            >
              Leading a team of ~5 engineers building an orchestration platform. Azure-centric, learning GCP, shipping
              open-source tools. Open to collaboration and freelancing.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <MicroTilt tiltDeg={4} liftPx={3}>
                <ButtonLink to="/systems" variant="hero" size="xl">
                  Featured Systems
                  <ArrowRight className="ml-2 h-4 w-4" />
                </ButtonLink>
              </MicroTilt>
              <MicroTilt tiltDeg={4} liftPx={3}>
                <ButtonLink to="/works" variant="heroOutline" size="xl">
                  Indie Works
                </ButtonLink>
              </MicroTilt>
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
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="w-6 h-10 rounded-full border border-primary/30 flex items-start justify-center p-2"
            >
              <div className="w-1 h-2 rounded-full bg-primary/60" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Proof Strip */}
      <Section>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: Users, label: "Team Lead", value: "Data Engineers" },
            { icon: Database, label: "Platform", value: "Orchestration" },
            { icon: Cloud, label: "Primary", value: "Azure + IaC" },
            { icon: Brain, label: "Direction", value: "AI Systems" },
          ].map((item, index) => (
            <MicroTilt key={item.label} tiltDeg={2} liftPx={3}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-panel rounded-xl p-4 md:p-6 text-center"
              >
                <item.icon className="w-5 h-5 text-primary mx-auto mb-2" />
                <div className="text-xs text-muted-foreground mb-1">{item.label}</div>
                <div className="font-display text-foreground font-medium">{item.value}</div>
              </motion.div>
            </MicroTilt>
          ))}
        </div>
      </Section>

      {/* Core Competencies */}
      <Section muted>
        <SectionHeader
          label="What I Do"
          title="Systems & Leadership"
          description="Deep technical work combined with team leadership and product thinking."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <SignalCard
            icon={<Layers className="w-7 h-7" />}
            title="Orchestration & Pipelines"
            description="Building metadata-driven data platforms with Azure Data Factory, Synapse, and Terraform. Dozens of metadata tables powering automated workflows."
            delay={0}
          />
          <SignalCard
            icon={<Brain className="w-7 h-7" />}
            title="AI Systems Integration"
            description="Production ML pipelines, NLP tools, and multimodal AI systems. Focused on reliability, monitoring, and lifecycle management."
            delay={0.1}
          />
          <SignalCard
            icon={<Terminal className="w-7 h-7" />}
            title="Open Source & Indie"
            description="Building developer tools and open-source projects. Learning by shipping, contributing back to the community."
            delay={0.2}
          />
        </div>
      </Section>

      {/* How I Think Preview */}
      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <SectionHeader label="Philosophy" title="Systems-first thinking" />
            <div className="space-y-4 text-muted-foreground">
              <p>
                I approach engineering as a systems problem. Tools change; principles persist. I prioritize end-to-end
                ownership, clear abstractions, and maintainability.
              </p>
              <p>
                Simple, boring, and correct beats clever but fragile. I think about how systems age—not just if they
                work today.
              </p>
            </div>
            <div className="mt-8">
              <ButtonLink to="/how-i-think" variant="outline" size="lg">
                How I Think
                <ArrowRight className="ml-2 h-4 w-4" />
              </ButtonLink>
            </div>
          </div>

          <GlassSection className="space-y-4">
            {[
              "End-to-end ownership over tasks",
              "Clear abstractions and boundaries",
              "Reliability and observability first",
              "Systems that age gracefully",
            ].map((principle, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-gradient-to-r from-primary to-secondary" />
                <span className="text-foreground">{principle}</span>
              </div>
            ))}
          </GlassSection>
        </div>
      </Section>

      {/* Contact CTA */}
      <Section muted className="text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <h2 className="font-display text-3xl md:text-4xl text-foreground mb-6">Let's build something</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Open to collaboration, freelancing, and contribution opportunities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <ButtonLink to="/about" variant="hero" size="xl">
              Get in Touch
              <Mail className="ml-2 h-4 w-4" />
            </ButtonLink>
          </div>
          <div className="flex justify-center gap-4 mt-8">
            <a
              href="https://github.com/mohangowdatdev"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Github className="w-6 h-6" />
            </a>
            <a
              href="https://www.linkedin.com/in/mohangowdat/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Linkedin className="w-6 h-6" />
            </a>
          </div>
        </motion.div>
      </Section>
    </>
  );
};

export default HomePage;
