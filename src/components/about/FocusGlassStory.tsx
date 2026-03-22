import { motion } from 'framer-motion';
import { Brain, Timer, ExternalLink, Heart } from 'lucide-react';
import { Section, SectionHeader } from '@/components/Section';

export const FocusGlassStory = () => {
  return (
    <Section muted>
      <SectionHeader label="Before You Go" title="Something I built because my brain needed it" />
      <div className="max-w-3xl mx-auto space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-5 text-muted-foreground"
        >
          <p>
            I have ADHD. The kind where you open your laptop to "quickly check one thing" and three hours later you've reorganised your Spotify playlists, read about the history of sourdough bread, and completely forgotten why you opened the laptop in the first place.
          </p>
          <p>
            For years I relied on a combo of timers and music to trick my brain into focusing. The Pomodoro Technique became my cheat code: break work into chunks, add some lo-fi beats, and suddenly the chaos in my head gets a little quieter. It doesn't fix everything, but it buys me enough clarity to ship real work.
          </p>
          <p>
            But every focus app I tried was either too bloated, too ugly, or tried to sell me a subscription just to set a 25-minute timer. So one weekend, fuelled by coffee and mild frustration, I decided to build my own.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="p-6 rounded-xl border border-primary/20 bg-primary/5"
        >
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-lg bg-primary/10 shrink-0">
              <Timer className="w-6 h-6 text-primary" />
            </div>
            <div className="space-y-3">
              <div>
                <h3 className="font-display text-lg text-foreground">FocusGlass</h3>
                <p className="text-sm text-muted-foreground">
                  A minimal, glass-aesthetic focus timer built for people like me who need a beautiful, distraction-free space to actually get things done. Spotify integration, ambient sounds, task tracking, and exactly zero features I don't need.
                </p>
              </div>
              <a
                href="https://focus.mohangowdat.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors group"
              >
                <span>focus.mohangowdat.com</span>
                <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="p-5 rounded-xl border border-border bg-card/30"
        >
          <div className="flex items-center gap-2 mb-3">
            <Heart className="w-4 h-4 text-primary/60" />
            <span className="text-sm font-display text-foreground">The promise</span>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            I'm not putting this under "Projects" or "Works" because it's not a product to me. It's my way of giving back. ADHD made me struggle for years, and I believe tools that help people focus should never sit behind a paywall. FocusGlass is free, and it will stay free. I'm building more tools like it, and I promise to keep every single one of them free, forever. That's the mission.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-3"
        >
          {[
            { stat: '23 min', label: 'Average time to refocus after one interruption (UC Irvine, 2004)' },
            { stat: '40%', label: 'Productivity loss from multitasking (APA, 2006)' },
            { stat: '25 min', label: 'The Pomodoro sweet spot that somehow saves my entire day' },
          ].map((item, i) => (
            <div key={i} className="p-4 rounded-lg border border-border bg-card/20 text-center">
              <p className="font-display text-2xl text-primary mb-1">{item.stat}</p>
              <p className="text-xs text-muted-foreground leading-relaxed">{item.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </Section>
  );
};
