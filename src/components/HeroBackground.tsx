import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export const HeroBackground = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
      
      {/* Abstract shapes with parallax */}
      <motion.div
        style={{ y: y1, opacity }}
        className="absolute top-1/4 -left-20 w-96 h-96 rounded-full bg-primary/[0.03] blur-3xl"
      />
      <motion.div
        style={{ y: y2, opacity }}
        className="absolute top-1/3 right-0 w-[500px] h-[500px] rounded-full bg-amber/[0.02] blur-3xl"
      />
      <motion.div
        style={{ y: y1, opacity }}
        className="absolute bottom-1/4 left-1/3 w-72 h-72 rounded-full bg-primary/[0.02] blur-3xl"
      />

      {/* Subtle grain texture */}
      <div className="absolute inset-0 grain-overlay" />

      {/* Grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `
            linear-gradient(to right, currentColor 1px, transparent 1px),
            linear-gradient(to bottom, currentColor 1px, transparent 1px)
          `,
          backgroundSize: '64px 64px',
        }}
      />
    </div>
  );
};
