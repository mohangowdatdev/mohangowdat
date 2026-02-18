import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const PHRASES = [
  { text: 'data ecosystems', accent: false },
  { text: 'orchestration platforms', accent: false },
  { text: 'AI-native pipelines', accent: false },
  { text: 'observability-first systems', accent: false },
  { text: 'production ML workflows', accent: false },
  { text: 'scalable data platforms', accent: false },
  { text: 'intelligent tooling', accent: false },
  { text: 'high-leverage systems', accent: false },
  { text: 'teams that ship', accent: true },
];

const INTERVAL = 2800;
const ACCENT_INTERVAL = 4000;

export const RotatingHeadline = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const current = PHRASES[index];
    const delay = current.accent ? ACCENT_INTERVAL : INTERVAL;
    const timer = setTimeout(() => {
      setIndex((prev) => (prev + 1) % PHRASES.length);
    }, delay);
    return () => clearTimeout(timer);
  }, [index]);

  const current = PHRASES[index];

  return (
    <span className="inline-block relative">
      <AnimatePresence mode="wait">
        <motion.span
          key={current.text}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          className={`inline-block ${
            current.accent
              ? 'text-primary tracking-[0.01em]'
              : 'text-gradient'
          }`}
          style={current.accent ? {
            textDecorationLine: 'underline',
            textDecorationColor: 'hsl(var(--primary) / 0.35)',
            textUnderlineOffset: '6px',
            textDecorationThickness: '2px',
          } : undefined}
        >
          {current.text}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};
