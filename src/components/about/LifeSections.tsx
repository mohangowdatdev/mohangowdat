import { motion } from 'framer-motion';
import { Target, Plane, Flame, Battery, MapPin, Instagram } from 'lucide-react';
import { Section, SectionHeader } from '@/components/Section';

/* ─── Running & Fitness ─────────────────────────── */

const runningStats = [
  { label: 'Current 5K PR', value: '28:47', note: 'Yes, I know. We\'re working on it.' },
  { label: 'Longest run', value: '10K', note: 'Survived. Barely.' },
  { label: 'Weekly gym sessions', value: '5', note: 'Non-negotiable.' },
  { label: 'Times I\'ve said "I\'ll start marathon training Monday"', value: '~37', note: 'This time it\'s real.' },
];

const fitnessGoals = [
  { icon: '🏃', title: 'Full Marathon', status: 'Training (mentally)', note: 'The legs will follow. Eventually.' },
  { icon: '🏋️', title: 'Hyrox', status: 'Obsessing over YouTube videos', note: 'Looks painful. I\'m in.' },
  { icon: '🏊', title: 'Ironman', status: 'A beautiful, delusional dream', note: 'Swim, bike, run, cry. In that order.' },
];

/* ─── Bucket List ─────────────────────────────── */

const bucketList = [
  'Watch the Northern Lights from Iceland',
  'Drive the Great Ocean Road in Australia',
  'Eat ramen at 2am in a Tokyo alley',
  'Build something that outlives me',
  'Speak at a conference without my voice shaking',
  'Pet a capybara',
  'Learn to surf and not drown',
  'Write a book nobody reads but I\'m proud of',
  'Run a marathon without stopping to question my life choices',
  'Ride a motorcycle through Ladakh',
];

/* ─── Future Plans (sarcastic) ────────────────── */

const futurePlans = [
  { plan: 'Start a podcast', reality: 'Buy a mic, record one episode, abandon it for 8 months, repeat.' },
  { plan: 'Content creation', reality: 'Post consistently for 2 weeks. Disappear for 3 months. Come back with "I\'m back, for real this time."' },
  { plan: 'Learn to cook properly', reality: 'Currently at the "follows recipe exactly and it still tastes wrong" stage.' },
  { plan: 'Read 50 books a year', reality: 'Buy 50 books. Read 7. Display the rest on a shelf for aesthetic purposes.' },
  { plan: 'Work-life balance', reality: 'An urban legend, like Big Foot or a data pipeline that never breaks.' },
  { plan: 'Travel the world', reality: 'Google flights at 2am, add to wishlist, close tab, repeat.' },
];

export const RunningSection = () => (
  <Section muted>
    <SectionHeader label="Sweat & Suffering" title="The fitness arc nobody asked for" />
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {runningStats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
            className="p-4 rounded-xl border border-border bg-card/50 text-center"
          >
            <p className="font-display text-2xl text-primary mb-1">{stat.value}</p>
            <p className="text-xs text-muted-foreground font-medium mb-1">{stat.label}</p>
            <p className="text-xs text-muted-foreground/50 italic">{stat.note}</p>
          </motion.div>
        ))}
      </div>

      {/* Goals */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {fitnessGoals.map((goal, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="p-5 rounded-xl border border-border bg-card/30 hover:border-primary/20 transition-all"
          >
            <span className="text-2xl mb-2 block">{goal.icon}</span>
            <h4 className="font-display text-foreground mb-1">{goal.title}</h4>
            <p className="text-xs text-primary/70 font-mono mb-2">{goal.status}</p>
            <p className="text-xs text-muted-foreground italic">{goal.note}</p>
          </motion.div>
        ))}
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center text-sm text-muted-foreground"
      >
        Follow the journey (or lack thereof) on{' '}
        <a
          href="https://instagram.com/mohangowda_t"
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:text-primary/80 transition-colors inline-flex items-center gap-1"
        >
          <Instagram className="w-3.5 h-3.5" />
          Instagram
        </a>
        . Content creation arc loading.
      </motion.p>
    </div>
  </Section>
);

export const BucketListSection = () => (
  <Section>
    <SectionHeader label="Before I Expire" title="The bucket list" />
    <div className="max-w-3xl mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {bucketList.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.04 }}
            className="flex items-start gap-3 p-3 rounded-lg border border-border/50 bg-card/20 hover:bg-card/40 transition-colors group"
          >
            <span className="text-primary/30 group-hover:text-primary/60 transition-colors mt-0.5">
              <Target className="w-4 h-4" />
            </span>
            <span className="text-sm text-muted-foreground">{item}</span>
          </motion.div>
        ))}
      </div>
    </div>
  </Section>
);

export const FuturePlansSection = () => (
  <Section muted>
    <SectionHeader
      label="Delusions"
      title="Future plans (very realistic)"
      description="Things I've told myself I'll do. The universe has other plans."
    />
    <div className="max-w-3xl mx-auto space-y-4">
      {futurePlans.map((item, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.06 }}
          className="p-4 rounded-xl border border-border bg-card/30"
        >
          <div className="flex items-start gap-3">
            <span className="font-mono text-xs text-primary/40 mt-1 shrink-0">
              {String(i + 1).padStart(2, '0')}
            </span>
            <div>
              <h4 className="font-display text-foreground text-sm mb-1">{item.plan}</h4>
              <p className="text-xs text-muted-foreground italic">{item.reality}</p>
            </div>
          </div>
        </motion.div>
      ))}

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center pt-4"
      >
        <p className="text-xs text-muted-foreground/50">
          If any of these actually happen, I'll document it on{' '}
          <a href="https://instagram.com/mohangowda_t" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary/80 transition-colors">
            @mohangowda_t
          </a>
          . Don't hold your breath.
        </p>
      </motion.div>
    </div>
  </Section>
);

export const BurnoutNote = () => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="p-5 rounded-xl border border-border bg-card/30"
  >
    <div className="flex items-center gap-2 mb-2">
      <Battery className="w-4 h-4 text-destructive/60" />
      <span className="text-sm font-display text-foreground">On burnout</span>
    </div>
    <p className="text-sm text-muted-foreground leading-relaxed">
      I burn out. More than I'd like to admit. I go through cycles where I ship at an absurd pace and then hit a wall where I can barely open VS Code. I've learned to stop romanticising the grind and start respecting the recharge. The best code I've ever written came after the longest break I ever took. Procrastination isn't always laziness; sometimes it's your brain forcing a save point.
    </p>
  </motion.div>
);
