import { motion } from 'framer-motion';
import { CyberBackground } from '@/components/CyberBackground';
import { Users, MessageSquare, Target, Compass, GitMerge, ArrowRight } from 'lucide-react';
import { SEOHead } from '@/components/SEOHead';
import { Section, SectionHeader } from '@/components/Section';
import { ButtonLink } from '@/components/CustomButton';

const leadershipAreas = [
  {
    icon: Target,
    title: 'Technical Decision-Making',
    content: 'I serve as the technical decision-maker across architecture, data modeling, orchestration, and platform design. I own platform reliability end-to-end: CI/CD across 9 environments with full promotion gates, feedback loops, and cost-aware scaling.',
    aside: 'The hardest part isn\'t making the decision. It\'s making it with 60% of the information and being comfortable saying "here\'s what we don\'t know yet."',
    example: 'Led all architectural decisions for a FTSE-listed conglomerate\'s EMEA data platform, from schema-agnostic ERP ingestion patterns to 9-environment CI/CD promotion strategy.',
  },
  {
    icon: Users,
    title: 'Team Leadership & Mentorship',
    content: 'I lead a team of 5 engineers (2 Senior DEs, 3 DEs), serving as both technical anchor and Scrum Master. Engineers come to me for architectural clarity, help untangling complex problems, and guidance when requirements are ambiguous.',
    aside: 'I learned early that the best way to grow someone isn\'t to give them answers - it\'s to ask them the right questions until they find it themselves. Takes longer. Works better.',
    example: 'Team grew from a solo pilot to 5 engineers over 12 months. Established code review culture, sprint planning rhythm, and cross-team delivery with UK client engineering.',
  },
  {
    icon: Compass,
    title: 'Driving Clarity in Ambiguity',
    content: 'Most valuable work happens in ambiguous spaces. I break vague problems into actionable chunks, define success criteria, and build momentum when the path isn\'t clear. The VMS programme itself started as an undefined pilot that I shaped into a structured, multi-opco rollout.',
    aside: 'My favourite projects are the ones where the first meeting ends with "so... what exactly are we building?" Those are the ones that teach you the most.',
    example: 'Sole engineer on the EDM pilot. Delivered across ingestion fidelity, transformation accuracy, and pipeline stability. Outcome directly triggered the full EMEA-wide programme rollout.',
  },
  {
    icon: MessageSquare,
    title: 'Stakeholder Communication',
    content: 'I serve as primary liaison between our internal engineering team and the UK client engineering team, managing sprint planning, PR approvals, codebase governance, and cross-team delivery.',
    aside: 'I\'ve learned that most "miscommunication" between business and engineering isn\'t about vocabulary - it\'s about assumptions. I make assumptions explicit. Even the uncomfortable ones.',
    example: 'Conducted ~60 technical interviews as final-round evaluator for DE candidates. Led architecture proposals and data maturity assessments for ~10 enterprise client engagements.',
  },
  {
    icon: GitMerge,
    title: 'Community & Influence',
    content: 'Leadership extends beyond the workplace. I co-founded 4 technical clubs in college including STIC, which grew into the largest multi-institute technical club under VTU spanning robotics, 3D printing, aerodynamics, and CUDA.',
    aside: 'One Docker-focused speaker session drew such demand it had to run twice in the same week. That\'s when I realized: people don\'t lack interest, they lack accessible entry points.',
    example: 'Vice Chairperson of IEEE Student Chapter. Built an industry speaker network from the Bangalore tech community. Active VTU Alumni Association member mentoring current students.',
  },
];

const LeadershipPage = () => {
  return (
    <>
      <SEOHead
        title="Leadership & Management"
        description="Leading teams, driving architecture decisions, and building high-performing engineering cultures. Technical leadership grounded in craft."
        path="/leadership"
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
              Leadership Path
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
              Leading by doing,<br />
              <span className="text-muted-foreground">not by title.</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              I became a lead not because I asked for it, but because I was already doing it. My leadership is earned through craft, not credentials. I stay close to the code because that's where trust is built.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Leadership Areas */}
      <Section>
        <div className="space-y-12 md:space-y-16">
          {leadershipAreas.map((area, index) => (
            <motion.article
              key={area.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12"
            >
              <div className="lg:col-span-4">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary">
                    <area.icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-mono tracking-widest uppercase text-muted-foreground">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <h2 className="font-display text-2xl md:text-3xl text-foreground">{area.title}</h2>
              </div>

              <div className="lg:col-span-8 space-y-4">
                <p className="text-muted-foreground leading-relaxed">{area.content}</p>
                {/* Personal aside */}
                <p className="text-sm text-muted-foreground/60 italic border-l-2 border-border pl-4">
                  {area.aside}
                </p>
                <div className="p-4 bg-primary/5 border-l-2 border-primary/30 rounded-r-lg">
                  <span className="text-xs font-mono font-medium uppercase tracking-wider text-primary block mb-1">
                    In Practice
                  </span>
                  <p className="text-sm text-foreground/80">{area.example}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </Section>

      {/* Vision */}
      <Section muted>
        <div className="max-w-3xl mx-auto text-center">
          <SectionHeader centered label="Vision" title="The Leader I'm Becoming" />
          <div className="space-y-5 text-muted-foreground">
            <p>
              I see two paths that share the same foundation. One is leading high-performing teams on high-stakes AI and data systems. The other is founding my own company, building products and delivering systems for serious clients.
            </p>
            <p>
              Both paths rely on the same things: deep craft, earned trust, and the ability to hold complexity without losing clarity. I don't know which path I'll take. But I know I'll be ready for either.
            </p>
          </div>
          <div className="mt-8">
            <ButtonLink to="/about" variant="heroOutline" size="lg">
              More about me
              <ArrowRight className="ml-2 h-4 w-4" />
            </ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
};

export default LeadershipPage;
