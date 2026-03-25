import { useEffect, useRef, useMemo } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';

export const FloatingHex = () => {
  const scrollY = useMotionValue(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => scrollY.set(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrollY]);

  // Primary hex transforms
  const rotate = useTransform(scrollY, [0, 800], [0, 45]);
  const translateY = useTransform(scrollY, [0, 600], [0, 60]);
  const scale = useTransform(scrollY, [0, 400], [1, 0.85]);
  const opacity = useTransform(scrollY, [0, 500], [0.18, 0.04]);

  const smoothRotate = useSpring(rotate, { stiffness: 30, damping: 20 });
  const smoothY = useSpring(translateY, { stiffness: 40, damping: 25 });
  const smoothScale = useSpring(scale, { stiffness: 50, damping: 20 });

  // Secondary hex transforms — declared at top level
  const secondaryRotate = useTransform(scrollY, [0, 800], [0, -30]);
  const secondaryY = useTransform(scrollY, [0, 600], [0, -40]);
  const secondaryOpacity = useTransform(scrollY, [0, 400], [0.12, 0.02]);
  const smoothSecondaryRotate = useSpring(secondaryRotate, { stiffness: 25, damping: 20 });
  const smoothSecondaryY = useSpring(secondaryY, { stiffness: 35, damping: 25 });

  const hexPoints = useMemo(() => (r: number) =>
    Array.from({ length: 6 }, (_, i) => {
      const a = (Math.PI / 3) * i - Math.PI / 6;
      return `${r * Math.cos(a)},${r * Math.sin(a)}`;
    }).join(' '), []);

  const spokes = useMemo(() =>
    Array.from({ length: 6 }, (_, i) => {
      const a = (Math.PI / 3) * i - Math.PI / 6;
      return { x2: 120 * Math.cos(a), y2: 120 * Math.sin(a) };
    }), []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      <motion.div
        className="absolute will-change-transform"
        style={{
          right: '8%',
          top: '15%',
          rotateZ: smoothRotate,
          y: smoothY,
          scale: smoothScale,
          opacity,
        }}
      >
        <svg width="280" height="280" viewBox="-140 -140 280 280">
          <motion.polygon
            points={hexPoints(120)}
            fill="none"
            stroke="hsl(var(--primary))"
            strokeWidth="0.8"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.5, ease: 'easeOut' }}
          />
          <g transform="rotate(15)">
            <motion.polygon
              points={hexPoints(85)}
              fill="none"
              stroke="hsl(var(--primary))"
              strokeWidth="0.6"
              strokeDasharray="4 8"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, delay: 0.4, ease: 'easeOut' }}
              opacity={0.6}
            />
          </g>
          <g transform="rotate(30)">
            <motion.polygon
              points={hexPoints(50)}
              fill="none"
              stroke="hsl(var(--secondary))"
              strokeWidth="0.5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.8, delay: 0.8, ease: 'easeOut' }}
              opacity={0.4}
            />
          </g>
          <motion.circle
            cx={0} cy={0} r={3}
            fill="hsl(var(--primary))"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 0.3, scale: 1 }}
            transition={{ delay: 1.5, duration: 0.6 }}
          />
          {spokes.map((s, i) => (
            <motion.line
              key={i}
              x1={0} y1={0} x2={s.x2} y2={s.y2}
              stroke="hsl(var(--primary))"
              strokeWidth="0.3"
              strokeDasharray="2 6"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.15 }}
              transition={{ duration: 1.5, delay: 1 + i * 0.1, ease: 'easeOut' }}
            />
          ))}
        </svg>
      </motion.div>

      <motion.div
        className="absolute hidden lg:block will-change-transform"
        style={{
          left: '5%',
          bottom: '20%',
          rotateZ: smoothSecondaryRotate,
          y: smoothSecondaryY,
          opacity: secondaryOpacity,
        }}
      >
        <svg width="140" height="140" viewBox="-70 -70 140 140">
          <motion.polygon
            points={hexPoints(55)}
            fill="none"
            stroke="hsl(var(--secondary))"
            strokeWidth="0.6"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, delay: 0.6, ease: 'easeOut' }}
          />
          <g transform="rotate(30)">
            <motion.polygon
              points={hexPoints(35)}
              fill="none"
              stroke="hsl(var(--primary))"
              strokeWidth="0.4"
              strokeDasharray="2 5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, delay: 1, ease: 'easeOut' }}
              opacity={0.5}
            />
          </g>
        </svg>
      </motion.div>
    </div>
  );
};
