import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState, useCallback, useEffect } from 'react';

const GRID_COLS = 20;
const GRID_ROWS = 12;

const InteractiveGrid = () => {
  const gridRef = useRef<HTMLDivElement>(null);
  const [glowPos, setGlowPos] = useState<{ x: number; y: number } | null>(null);
  const rafRef = useRef<number>();

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const rect = gridRef.current?.getBoundingClientRect();
      if (!rect) return;
      setGlowPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setGlowPos(null);
  }, []);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div
      ref={gridRef}
      className="absolute inset-0 pointer-events-auto"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Grid lines */}
      <div className="absolute inset-0 grid-pattern opacity-[0.04]" />

      {/* Cursor glow on grid */}
      {glowPos && (
        <div
          className="absolute pointer-events-none transition-opacity duration-500"
          style={{
            left: glowPos.x - 150,
            top: glowPos.y - 150,
            width: 300,
            height: 300,
            background: 'radial-gradient(circle, hsl(168 84% 63% / 0.12) 0%, hsl(168 84% 63% / 0.04) 40%, transparent 70%)',
            filter: 'blur(4px)',
          }}
        />
      )}

      {/* Grid cell highlights on hover */}
      {glowPos && (
        <div
          className="absolute pointer-events-none"
          style={{
            left: glowPos.x - 200,
            top: glowPos.y - 200,
            width: 400,
            height: 400,
          }}
        >
          <svg width="400" height="400" className="opacity-30">
            <defs>
              <radialGradient id="gridGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="hsl(168 84% 63%)" stopOpacity="0.25" />
                <stop offset="50%" stopColor="hsl(168 84% 63%)" stopOpacity="0.06" />
                <stop offset="100%" stopColor="hsl(168 84% 63%)" stopOpacity="0" />
              </radialGradient>
            </defs>
            {/* Horizontal lines */}
            {Array.from({ length: 9 }).map((_, i) => (
              <line
                key={`h-${i}`}
                x1="0" y1={i * 48 + 8} x2="400" y2={i * 48 + 8}
                stroke="url(#gridGlow)" strokeWidth="0.5"
              />
            ))}
            {/* Vertical lines */}
            {Array.from({ length: 9 }).map((_, i) => (
              <line
                key={`v-${i}`}
                x1={i * 48 + 8} y1="0" x2={i * 48 + 8} y2="400"
                stroke="url(#gridGlow)" strokeWidth="0.5"
              />
            ))}
          </svg>
        </div>
      )}
    </div>
  );
};

// Flowing neon orb paths
const flowingOrbs = [
  {
    color: 'hsl(168 84% 63% / 0.14)',
    size: 600,
    duration: 25,
    path: {
      x: ['-10%', '15%', '5%', '-15%', '-10%'],
      y: ['-5%', '10%', '25%', '15%', '-5%'],
    },
  },
  {
    color: 'hsl(263 70% 60% / 0.10)',
    size: 500,
    duration: 30,
    path: {
      x: ['60%', '75%', '65%', '50%', '60%'],
      y: ['5%', '-5%', '15%', '25%', '5%'],
    },
  },
  {
    color: 'hsl(168 84% 63% / 0.07)',
    size: 400,
    duration: 20,
    path: {
      x: ['25%', '40%', '30%', '15%', '25%'],
      y: ['50%', '40%', '55%', '60%', '50%'],
    },
  },
  {
    color: 'hsl(263 70% 60% / 0.06)',
    size: 350,
    duration: 35,
    path: {
      x: ['70%', '55%', '80%', '65%', '70%'],
      y: ['45%', '55%', '60%', '40%', '45%'],
    },
  },
];

export const HeroBackground = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Base gradient */}
      <div className="absolute inset-0 bg-hero-gradient" />

      {/* Animated mesh background */}
      <div className="absolute inset-0 bg-mesh-gradient opacity-60" />

      {/* Flowing neon orbs */}
      {flowingOrbs.map((orb, i) => (
        <motion.div
          key={i}
          style={{ opacity }}
          className="absolute"
          initial={false}
        >
          <motion.div
            animate={{
              left: orb.path.x,
              top: orb.path.y,
            }}
            transition={{
              duration: orb.duration,
              repeat: Infinity,
              ease: 'easeInOut',
              repeatType: 'loop',
            }}
            className="absolute"
            style={{ width: orb.size, height: orb.size }}
          >
            <div
              className="w-full h-full rounded-full"
              style={{
                background: `radial-gradient(circle at center, ${orb.color}, transparent 60%)`,
                filter: 'blur(40px)',
              }}
            />
          </motion.div>
        </motion.div>
      ))}

      {/* Interactive grid overlay */}
      <InteractiveGrid />

      {/* Noise texture */}
      <div className="absolute inset-0 noise-overlay" />

      {/* Gradient fade to bottom */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
    </div>
  );
};
