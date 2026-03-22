import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Mail, Linkedin, Github, Twitter, MapPin, Coffee, Dumbbell, BookOpen, Gamepad2, Heart, Zap, Music, Utensils, Moon, Brain, Battery, Instagram } from 'lucide-react';
import { SEOHead } from '@/components/SEOHead';
import { Section, SectionHeader } from '@/components/Section';
import { FocusGlassStory } from '@/components/about/FocusGlassStory';
import { RunningSection, BucketListSection, FuturePlansSection, BurnoutNote } from '@/components/about/LifeSections';
import { TicTacToe } from '@/components/about/TicTacToe';
import { MemoryGame, ReactionGame } from '@/components/about/MiniGames';

/* ─── Typing Game ──────────────────────────────────── */

const TYPING_WORDS = ['metadata', 'pipeline', 'terraform', 'medallion', 'orchestrate', 'lakehouse', 'incremental', 'idempotent'];

const TypingGame = () => {
  const [currentWord, setCurrentWord] = useState('');
  const [input, setInput] = useState('');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [bestScore, setBestScore] = useState(0);

  const startGame = () => {
    setScore(0);
    setTimeLeft(15);
    setIsPlaying(true);
    setInput('');
    setCurrentWord(TYPING_WORDS[Math.floor(Math.random() * TYPING_WORDS.length)]);
  };

  useEffect(() => {
    if (!isPlaying || timeLeft <= 0) {
      if (isPlaying && timeLeft <= 0) {
        setIsPlaying(false);
        if (score > bestScore) setBestScore(score);
      }
      return;
    }
    const t = setTimeout(() => setTimeLeft((p) => p - 1), 1000);
    return () => clearTimeout(t);
  }, [isPlaying, timeLeft, score, bestScore]);

  useEffect(() => {
    if (isPlaying && input.toLowerCase() === currentWord) {
      setScore((p) => p + 1);
      setInput('');
      setCurrentWord(TYPING_WORDS[Math.floor(Math.random() * TYPING_WORDS.length)]);
    }
  }, [input, currentWord, isPlaying]);

  return (
    <div className="p-5 rounded-xl border border-border bg-card/50 text-center">
      <h3 className="font-display text-sm text-foreground mb-1">⌨️ Data Engineering Typing Race</h3>
      <p className="text-xs text-muted-foreground/60 mb-4">How fast can you type data engineering terms?</p>

      {!isPlaying && timeLeft === 0 && score > 0 ? (
        <div className="space-y-3">
          <p className="font-display text-3xl text-primary">{score}</p>
          <p className="text-sm text-muted-foreground">words in 15 seconds {score >= 6 ? '🔥' : score >= 4 ? '👏' : '💪'}</p>
          {bestScore > 0 && <p className="text-xs text-muted-foreground/50">Best: {bestScore}</p>}
          <button onClick={startGame} className="px-4 py-2 text-sm bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-colors">
            Play Again
          </button>
        </div>
      ) : !isPlaying ? (
        <button onClick={startGame} className="px-5 py-2.5 text-sm bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium">
          Start (15s)
        </button>
      ) : (
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Score: {score}</span>
            <span className={`font-mono ${timeLeft <= 5 ? 'text-destructive' : ''}`}>{timeLeft}s</span>
          </div>
          <p className="font-mono text-xl text-primary tracking-widest">{currentWord}</p>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            autoFocus
            className="w-full bg-muted/50 border border-border rounded-lg px-4 py-2 text-center font-mono text-foreground outline-none focus:border-primary/50 transition-colors"
            placeholder="type here..."
          />
        </div>
      )}
    </div>
  );
};

/* ─── Click Counter Easter Egg ─────────────────────── */

const ClickCounter = () => {
  const [clicks, setClicks] = useState(0);
  const messages = [
    '', '', '', '', '',
    'You found a secret!',
    'Keep going...',
    '👀',
    'Are you testing my button?',
    'I admire the persistence.',
    'Okay you can stop now.',
    'Or not.',
    'Fine. Have a cookie 🍪',
    'Last one, I promise.',
    '...okay I lied. But for real, go explore the site!',
  ];

  return (
    <div className="text-center">
      <button
        onClick={() => setClicks((c) => Math.min(c + 1, messages.length - 1))}
        className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 border border-border hover:border-primary/40 flex items-center justify-center text-2xl transition-all hover:scale-105 active:scale-95 mx-auto"
      >
        {clicks >= 12 ? '🍪' : clicks >= 5 ? '👀' : '✦'}
      </button>
      <p className="text-xs text-muted-foreground/60 mt-2 h-4">
        {messages[clicks]}
      </p>
    </div>
  );
};

/* ─── Fun Facts ────────────────────────────────────── */

const funFacts = [
  { icon: Coffee, text: 'Filter coffee enthusiast. The South Indian kind, not the hipster kind.' },
  { icon: Moon, text: 'Most of my best ideas happen between 11pm and 2am. My worst code happens then too.' },
  { icon: Dumbbell, text: 'Gym at 6am, 5 days a week. Non-negotiable. The discipline leaks into everything else.' },
  { icon: Music, text: 'Code soundtrack: lo-fi for focus, metal for debugging, silence for architecture.' },
  { icon: Utensils, text: 'Will argue passionately about biryani. Don\'t test me on this.' },
  { icon: Gamepad2, text: 'Grew up on Need for Speed and Age of Empires. The strategic thinking stuck.' },
  { icon: BookOpen, text: 'Currently reading about systems thinking and occasionally philosophy I barely understand.' },
  { icon: Heart, text: 'Dog person. Would adopt every stray if my landlord allowed. One day.' },
  { icon: Brain, text: 'ADHD brain. Opens laptop for "one thing", ends up reading about sourdough history.' },
  { icon: Battery, text: 'Cycles between shipping at absurd speed and not opening VS Code for a week. No in-between.' },
  { icon: Instagram, text: 'Planning a content creation arc. It\'ll either be great or abandoned in 2 weeks.' },
  { icon: MapPin, text: 'Dream of riding a motorcycle through Ladakh. Have not started planning. Classic.' },
];

/* ─── Story Arc ────────────────────────────────────── */

const storyChapters = [
  {
    title: 'The Kid Who Broke Things',
    content: 'I was the kid who took apart every gadget in the house to see how it worked. TV remotes, alarm clocks, my dad\'s old radio - nothing was safe. I rarely put them back together correctly, but I learned something every time. That curiosity never went away. It just graduated from hardware to systems.',
  },
  {
    title: 'The Accidental Engineer',
    content: 'I didn\'t start with a grand plan to be a data engineer. I started by being curious, saying yes to hard problems, and being too stubborn to give up. My first internship threw me into Azure Data Factory with zero context. I stayed up for three nights straight reading docs. By week two, I was building pipelines. By month four, I was the only engineer on an enterprise pilot.',
  },
  {
    title: 'The Builder\'s Itch',
    content: 'There\'s this feeling that happens when you see a problem and think "I could build something for that." It\'s annoying, honestly. It doesn\'t care about your schedule or your sleep. PipelineIQ started at 1am after a bad on-call shift. QueryMind started during a meeting where I watched someone struggle with SQL. I build because problems bug me, and building is how I process the world.',
  },
  {
    title: 'The Present',
    content: 'Today, I lead a team, architect enterprise systems, and build indie tools on weekends. I\'m still the kid who takes things apart - I just put them back together better now. I don\'t have a 10-year plan. I have a direction: build things that matter, lead teams that ship, and keep learning until the curiosity runs out. (It won\'t.)',
  },
];

/* ─── Page ─────────────────────────────────────────── */

const AboutPage = () => {
  return (
    <>
      <SEOHead
        title="About Me"
        description="The person behind the systems. My story, interests, ADHD, fitness goals, and what drives me beyond the terminal."
        path="/about"
      />

      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7"
            >
              <span className="inline-block text-xs font-medium tracking-widest uppercase text-primary mb-6">
                The Human Version
              </span>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground mb-8">
                Not a resume.<br />
                <span className="text-muted-foreground">A real person.</span>
              </h1>

              <div className="space-y-5 text-muted-foreground">
                <p>
                  I'm Mohan. I live in Bangalore, build data systems for a living, and can't stop building things on weekends. If you're here, you've probably already seen the professional stuff. This page is the rest of the story.
                </p>
                <p>
                  I'm the kind of person who reads architecture docs for fun, debates biryani recipes with the same intensity as system design, and genuinely believes that good engineering and good taste are the same skill expressed differently.
                </p>
                <p>
                  I also have ADHD, hit burnout more often than I'd like, dream of finishing an Ironman, and once spent three hours researching sourdough bread instead of writing a migration script. This page exists because resumes don't capture any of that.
                </p>
              </div>

              <div className="flex items-center gap-2 mt-6 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 text-primary/70" />
                <span>Bangalore, India - usually within 2m of filter coffee</span>
              </div>
            </motion.div>

            {/* Sidebar with mini-game */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-5 space-y-6"
            >
              <div className="sticky top-32 space-y-6">
                <TypingGame />
                <ReactionGame />
                <ClickCounter />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Story Arc */}
      <Section muted>
        <SectionHeader label="Origin Story" title="How I got here" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {storyChapters.map((chapter, i) => (
            <motion.div
              key={chapter.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="p-6 rounded-xl border border-border bg-card/50"
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="font-mono text-xs text-primary/50">ch.{String(i + 1).padStart(2, '0')}</span>
                <h3 className="font-display text-lg text-foreground">{chapter.title}</h3>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">{chapter.content}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Fun Facts */}
      <Section>
        <SectionHeader label="Off The Record" title="Things that don't fit on a resume" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {funFacts.map((fact, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="p-5 rounded-xl border border-border bg-card/30 hover:bg-card/60 hover:border-primary/20 transition-all group"
            >
              <fact.icon className="w-5 h-5 text-primary/50 group-hover:text-primary transition-colors mb-3" />
              <p className="text-sm text-muted-foreground leading-relaxed">{fact.text}</p>
            </motion.div>
          ))}
        </div>

        {/* Burnout note */}
        <div className="max-w-3xl mx-auto mt-8">
          <BurnoutNote />
        </div>
      </Section>

      {/* Running & Fitness */}
      <RunningSection />

      {/* Bucket List */}
      <BucketListSection />

      {/* Values */}
      <Section muted>
        <div className="max-w-3xl mx-auto">
          <SectionHeader label="Beliefs" title="What I care about" />
          <div className="space-y-6">
            {[
              { title: 'Craft over credentials', text: 'I\'d rather show you what I built than tell you where I went to school. The work speaks.' },
              { title: 'Depth over breadth', text: 'I\'d rather know 5 things deeply than 50 things loosely. T-shaped, not pancake-shaped.' },
              { title: 'Honesty is underrated', text: 'I\'ll tell you what I don\'t know. I\'ll tell you when something is harder than expected. That\'s not weakness; that\'s how trust is built.' },
              { title: 'Show up consistently', text: 'Talent gets you noticed. Consistency gets you trusted. I show up every day, especially the days I don\'t feel like it.' },
              { title: 'Have strong opinions, loosely held', text: 'I\'ll argue for what I believe in. But show me evidence and I\'ll change my mind mid-sentence. Ego is expensive.' },
            ].map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="flex gap-4"
              >
                <span className="font-display text-3xl text-primary/15 font-semibold shrink-0 w-8">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="font-display text-foreground mb-1">{v.title}</h3>
                  <p className="text-sm text-muted-foreground">{v.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* Future Plans (sarcastic) */}
      <FuturePlansSection />

      {/* Quote */}
      <Section>
        <motion.blockquote
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center"
        >
          <p className="font-display text-2xl md:text-3xl text-foreground leading-relaxed mb-4">
            "I think the best engineers are the ones who remember what it felt like to <span className="text-gradient">not understand something</span>."
          </p>
          <p className="text-sm text-muted-foreground/60">That empathy, for the confused, the stuck, the overwhelmed, is what makes leadership actually work.</p>
        </motion.blockquote>
      </Section>

      {/* Games Section */}
      <Section muted>
        <SectionHeader
          centered
          label="Arcade"
          title="You've scrolled this far. Earn your stay."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          <MemoryGame />
          <TicTacToe />
        </div>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-xs text-muted-foreground/50 mt-6"
        >
          If you enjoyed this, you'd probably enjoy my content too.{' '}
          <a href="https://instagram.com/mohangowda_t" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary/80 transition-colors">
            @mohangowda_t
          </a>{' '}
          on Instagram, Threads, and{' '}
          <a href="https://x.com/mohangowda_t" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary/80 transition-colors">
            X
          </a>.
        </motion.p>
      </Section>

      {/* ADHD & FocusGlass - before you go */}
      <FocusGlassStory />

      {/* Contact */}
      <Section>
        <div className="max-w-3xl mx-auto text-center">
          <SectionHeader
            centered
            label="Say Hi"
            title="Let's talk."
            description="Whether it's a role, a project, an open-source idea, or just to say something I wrote resonated. I'd genuinely love to hear from you."
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <a
              href="mailto:hello@mohangowdat.com"
              className="inline-flex items-center gap-3 px-8 py-4 bg-foreground text-background rounded-lg hover:bg-foreground/90 transition-colors shadow-medium hover:shadow-lift"
            >
              <Mail className="w-5 h-5" />
              <span className="font-medium">hello@mohangowdat.com</span>
            </a>

            <div className="flex justify-center gap-5 flex-wrap">
              {[
                { href: 'https://www.linkedin.com/in/mohangowdat/', icon: Linkedin, label: 'LinkedIn' },
                { href: 'https://github.com/mohangowdatdev', icon: Github, label: 'GitHub' },
                { href: 'https://x.com/mohangowda_t', icon: Twitter, label: 'X / Twitter' },
                { href: 'https://instagram.com/mohangowda_t', icon: Instagram, label: 'Instagram' },
                { href: 'https://threads.net/@mohangowda_t', icon: Instagram, label: 'Threads' },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors text-sm"
                >
                  <s.icon className="w-4 h-4" />
                  <span>{s.label}</span>
                </a>
              ))}
            </div>

            <p className="text-xs text-muted-foreground/40 italic">
              P.S. - If you played either game, we're already friends.
            </p>
          </motion.div>
        </div>
      </Section>
    </>
  );
};

export default AboutPage;
