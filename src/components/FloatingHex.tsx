import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';

/**
 * Floating wireframe hexagon that slowly rotates
 * and responds to scroll position with parallax + tilt.
 */
export const FloatingHex = () => {
  const scrollY = useMotionValue(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => scrollY.set(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrollY]);

  // Scroll-driven transforms
  const rotate = useTransform(scrollY, [0, 800], [0, 45]);
  const translateY = useTransform(scrollY, [0, 600], [0, 60]);
  const scale = useTransform(scrollY, [0, 400], [1, 0.85]);
  const opacity = useTransform(scrollY, [0, 500], [0.18, 0.04]);

  // Smooth spring wrappers
  const smoothRotate = useSpring(rotate, { stiffness: 30, damping: 20 });
  const smoothY = useSpring(translateY, { stiffness: 40, damping: 25 });
  const smoothScale = useSpring(scale, { stiffness: 50, damping: 20 });

  const hexPoints = (r: number) =>
    Array.from({ length: 6 }, (_, i) => {
      const a = (Math.PI / 3) * i - Math.PI / 6;
      return `${r * Math.cos(a)},${r * Math.sin(a)}`;
    }).join(' ');

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      {/* Main floating hex cluster — positioned right side */}
      <motion.div
        className="absolute"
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
          {/* Outer hex */}
          <motion.polygon
            points={hexPoints(120)}
            fill="none"
            stroke="hsl(var(--primary))"
            strokeWidth="0.8"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.5, ease: 'easeOut' }}
          />
          {/* Middle hex — counter-rotated feel via offset */}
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
          {/* Inner hex */}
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
          {/* Center dot */}
          <motion.circle
            cx={0} cy={0} r={3}
            fill="hsl(var(--primary))"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 0.3, scale: 1 }}
            transition={{ delay: 1.5, duration: 0.6 }}
          />
          {/* Radial spokes from center to outer vertices */}
          {Array.from({ length: 6 }, (_, i) => {
            const a = (Math.PI / 3) * i - Math.PI / 6;
            const x2 = 120 * Math.cos(a);
            const y2 = 120 * Math.sin(a);
            return (
              <motion.line
                key={i}
                x1={0} y1={0} x2={x2} y2={y2}
                stroke="hsl(var(--primary))"
                strokeWidth="0.3"
                strokeDasharray="2 6"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.15 }}
                transition={{ duration: 1.5, delay: 1 + i * 0.1, ease: 'easeOut' }}
              />
            );
          })}
        </svg>
      </motion.div>

      {/* Smaller secondary hex — bottom left, slower */}
      <motion.div
        className="absolute hidden lg:block"
        style={{
          left: '5%',
          bottom: '20%',
          rotateZ: useSpring(
            useTransform(scrollY, [0, 800], [0, -30]),
            { stiffness: 25, damping: 20 }
          ),
          y: useSpring(
            useTransform(scrollY, [0, 600], [0, -40]),
            { stiffness: 35, damping: 25 }
          ),
          opacity: useTransform(scrollY, [0, 400], [0.12, 0.02]),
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
