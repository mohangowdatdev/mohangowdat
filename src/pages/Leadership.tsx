import { motion } from 'framer-motion';
import { Users, MessageSquare, Target, Compass, GitMerge } from 'lucide-react';
import { SEOHead } from '@/components/SEOHead';
import { Section, SectionHeader } from '@/components/Section';

const leadershipAreas = [
  {
    icon: Target,
    title: 'Ownership & Decision-Making',
    content: `I take full ownership of outcomes, not just deliverables. This means understanding the "why" behind every project, proactively identifying risks, and making decisions even with incomplete information. I believe leaders are defined by the decisions they make when things are uncertain.`,
    example: 'Led architecture decisions for a critical migration with incomplete requirements, documenting assumptions and creating contingency plans that saved weeks when constraints changed.',
  },
  {
    icon: Users,
    title: 'Mentorship & Team Development',
    content: `Growing others is a force multiplier. I invest in helping team members develop both technical skills and professional judgment. This includes code reviews focused on teaching, 1:1s structured around growth, and creating environments where it's safe to make mistakes.`,
    example: 'Mentored three junior engineers over two years, two of whom are now leading their own projects with high autonomy.',
  },
  {
    icon: Compass,
    title: 'Driving Clarity in Ambiguity',
    content: `Most valuable work happens in ambiguous spaces. I excel at breaking down vague problems into actionable chunks, defining success criteria, and creating momentum even when the path isn't clear. I ask the questions others aren't asking.`,
    example: 'Took an undefined "improve data quality" initiative and turned it into a concrete roadmap with measurable outcomes, prioritized by business impact.',
  },
  {
    icon: MessageSquare,
    title: 'Stakeholder Communication',
    content: `Technical excellence means nothing without clear communication. I translate complex technical topics for business stakeholders, manage expectations proactively, and ensure alignment between what we're building and what the business needs.`,
    example: 'Regularly present technical roadmaps to executive stakeholders, balancing technical accuracy with business relevance.',
  },
  {
    icon: GitMerge,
    title: 'Leading Through Influence',
    content: `Not all leadership requires formal authority. I build trust through competence, collaborate across team boundaries, and drive alignment through shared understanding rather than mandates. I believe in leading by example.`,
    example: 'Drove adoption of new testing practices across three teams by demonstrating value and building internal champions, without any formal authority over those teams.',
  },
];

const LeadershipPage = () => {
  return (
    <>
      <SEOHead
        title="Leadership & Management"
        description="My approach to leadership, team development, and driving outcomes. Building the skills to lead teams and organizations effectively."
        path="/leadership"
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
              Leadership Path
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
              Leadership & Management
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              Technical expertise is the foundation. Leadership is the amplifier. 
              I'm deliberately building the skills to lead teams, shape strategy, 
              and drive organizational outcomes.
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
              {/* Icon and title */}
              <div className="lg:col-span-4">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary">
                    <area.icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-medium tracking-widest uppercase text-muted-foreground">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <h2 className="font-display text-2xl md:text-3xl text-foreground">
                  {area.title}
                </h2>
              </div>

              {/* Content */}
              <div className="lg:col-span-8 space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  {area.content}
                </p>
                <div className="p-4 bg-muted/30 border-l-2 border-amber rounded-r-lg">
                  <span className="text-xs font-medium uppercase tracking-wider text-amber block mb-1">
                    In Practice
                  </span>
                  <p className="text-sm text-foreground">
                    {area.example}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </Section>

      {/* Vision */}
      <Section muted>
        <div className="max-w-3xl mx-auto text-center">
          <SectionHeader
            centered
            label="Vision"
            title="The Leader I'm Becoming"
          />
          <div className="space-y-6 text-muted-foreground">
            <p>
              I believe the best technical leaders maintain deep hands-on experience 
              while developing the skills to scale their impact through others. 
              They create environments where teams thrive, decisions are made 
              close to the work, and outcomes matter more than output.
            </p>
            <p>
              I'm building toward roles where I can shape not just systems, 
              but the teams and organizations that build them.
            </p>
          </div>
        </div>
      </Section>
    </>
  );
};

export default LeadershipPage;
