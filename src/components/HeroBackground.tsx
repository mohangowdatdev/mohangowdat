import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export const HeroBackground = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Base gradient */}
      <div className="absolute inset-0 bg-hero-gradient" />
      
      {/* Animated mesh background */}
      <div className="absolute inset-0 bg-mesh-gradient opacity-60" />
      
      {/* Primary glow - teal */}
      <motion.div
        style={{ y: y1, opacity }}
        className="absolute -top-40 -left-40 w-[600px] h-[600px]"
      >
        <div 
          className="w-full h-full rounded-full animate-pulse-glow"
          style={{
            background: 'radial-gradient(circle at center, hsl(168 84% 63% / 0.15), transparent 60%)',
          }}
        />
      </motion.div>

      {/* Secondary glow - violet */}
      <motion.div
        style={{ y: y2, opacity }}
        className="absolute top-20 -right-20 w-[500px] h-[500px]"
      >
        <div 
          className="w-full h-full rounded-full animate-pulse-glow"
          style={{
            background: 'radial-gradient(circle at center, hsl(263 70% 60% / 0.1), transparent 60%)',
            animationDelay: '2s',
          }}
        />
      </motion.div>

      {/* Additional accent glow */}
      <motion.div
        style={{ y: y1, opacity }}
        className="absolute bottom-0 left-1/3 w-[400px] h-[400px]"
      >
        <div 
          className="w-full h-full rounded-full animate-pulse-glow"
          style={{
            background: 'radial-gradient(circle at center, hsl(168 84% 63% / 0.08), transparent 60%)',
            animationDelay: '1s',
          }}
        />
      </motion.div>

      {/* Subtle grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.02] grid-pattern"
      />

      {/* Noise texture */}
      <div className="absolute inset-0 noise-overlay" />

      {/* Gradient fade to bottom */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
    </div>
  );
};
