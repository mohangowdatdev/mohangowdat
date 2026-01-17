import { motion } from 'framer-motion';
import { Sparkles, BookOpen, Rocket, Brain } from 'lucide-react';
import { SEOHead } from '@/components/SEOHead';
import { Section, SectionHeader } from '@/components/Section';

const explorations = [
  {
    icon: Sparkles,
    category: 'AI & LLMs',
    title: 'Next-Generation AI Applications',
    items: [
      {
        topic: 'Agentic Systems',
        description: 'Exploring architectures where LLMs can reason, plan, and execute multi-step tasks autonomously.',
        status: 'Active research',
      },
      {
        topic: 'RAG at Scale',
        description: 'Advanced retrieval patterns, hybrid search, and knowledge graph integration for enterprise contexts.',
        status: 'Building prototypes',
      },
      {
        topic: 'Efficient Fine-tuning',
        description: 'LoRA, QLoRA, and domain adaptation techniques for specialized use cases.',
        status: 'Experimenting',
      },
    ],
  },
  {
    icon: Brain,
    category: 'Technical Leadership',
    title: 'Growing as a Leader',
    items: [
      {
        topic: 'Engineering Management',
        description: 'Studying frameworks for team health, performance management, and creating high-trust environments.',
        status: 'Ongoing study',
      },
      {
        topic: 'Strategic Thinking',
        description: 'Developing skills in roadmap planning, prioritization frameworks, and stakeholder alignment.',
        status: 'Practicing',
      },
      {
        topic: 'Organizational Design',
        description: 'Understanding how team structures impact delivery, learning from team topologies and inverse Conway maneuver.',
        status: 'Reading',
      },
    ],
  },
  {
    icon: Rocket,
    category: 'Product & Business',
    title: 'Building Products',
    items: [
      {
        topic: 'Developer Tools',
        description: 'Understanding what makes developer tools successful—from adoption to retention.',
        status: 'Applying learnings',
      },
      {
        topic: 'Go-to-Market for Technical Products',
        description: 'Learning how technical products find their audiences and achieve sustainable growth.',
        status: 'Studying',
      },
      {
        topic: 'Community Building',
        description: 'Building engaged communities around technical products and open source.',
        status: 'Early experiments',
      },
    ],
  },
  {
    icon: BookOpen,
    category: 'Continuous Learning',
    title: 'Always Learning',
    items: [
      {
        topic: 'Systems Design Patterns',
        description: 'Deepening knowledge of distributed systems patterns beyond what I\'ve directly implemented.',
        status: 'Ongoing',
      },
      {
        topic: 'Adjacent Technologies',
        description: 'Keeping pulse on Rust, WebAssembly, and other technologies reshaping the data space.',
        status: 'Exploring',
      },
      {
        topic: 'Writing & Communication',
        description: 'Investing in becoming a better technical writer and communicator.',
        status: 'Daily practice',
      },
    ],
  },
];

const ExploringPage = () => {
  return (
    <>
      <SEOHead
        title="What I'm Exploring"
        description="Current areas of exploration and learning. AI, leadership, product development—where I'm investing my attention."
        path="/exploring"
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
              Current Focus
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
              What I'm Exploring
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              Intentional growth across technical depth, leadership skills, and product thinking. 
              Not scattered curiosity—focused exploration aligned with where I'm heading.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Explorations */}
      <Section>
        <div className="space-y-16 md:space-y-20">
          {explorations.map((section, sectionIndex) => (
            <motion.div
              key={section.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5 }}
            >
              {/* Section header */}
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                  <section.icon className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-medium tracking-widest uppercase text-muted-foreground block">
                    {section.category}
                  </span>
                  <h2 className="font-display text-2xl text-foreground">
                    {section.title}
                  </h2>
                </div>
              </div>

              {/* Items grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {section.items.map((item, itemIndex) => (
                  <motion.div
                    key={item.topic}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: itemIndex * 0.1 }}
                    className="p-6 rounded-lg border border-border bg-card/30 hover:bg-card/60 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-medium text-foreground">{item.topic}</h3>
                      <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
                        {item.status}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {item.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Philosophy */}
      <Section muted className="text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <h2 className="font-display text-2xl md:text-3xl text-foreground mb-6">
            Learning With Intention
          </h2>
          <p className="text-muted-foreground">
            I don't chase every new trend. I choose areas of exploration that compound—
            skills and knowledge that will matter in 5 years, not just next quarter. 
            The goal isn't to know everything, but to develop deep, transferable capabilities.
          </p>
        </motion.div>
      </Section>
    </>
  );
};

export default ExploringPage;
