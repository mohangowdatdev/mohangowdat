import { motion } from 'framer-motion';

/* ═══════════════════════════════════════════════════
   CYBER BACKGROUND — Tron-style geometric shapes,
   gradient radials, and dotted texture overlay
   Reusable across all page hero sections
   ═══════════════════════════════════════════════════ */

const HexShape = ({ x, y, size, rotation = 0, delay = 0, opacity = 0.08 }: {
  x: string; y: string; size: number; rotation?: number; delay?: number; opacity?: number;
}) => {
  const points = Array.from({ length: 6 }, (_, i) => {
    const angle = (Math.PI / 3) * i - Math.PI / 6;
    return `${size * Math.cos(angle)},${size * Math.sin(angle)}`;
  }).join(' ');

  return (
    <motion.g
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity, scale: 1 }}
      transition={{ duration: 1.5, delay, ease: 'easeOut' }}
      style={{ transformOrigin: `${x} ${y}` }}
    >
      <polygon
        points={points}
        transform={`translate(${x}, ${y}) rotate(${rotation})`}
        fill="none"
        stroke="hsl(var(--primary))"
        strokeWidth="0.5"
        opacity={opacity}
      />
    </motion.g>
  );
};

const PentShape = ({ x, y, size, rotation = 0, delay = 0, opacity = 0.06 }: {
  x: string; y: string; size: number; rotation?: number; delay?: number; opacity?: number;
}) => {
  const points = Array.from({ length: 5 }, (_, i) => {
    const angle = (2 * Math.PI / 5) * i - Math.PI / 2;
    return `${size * Math.cos(angle)},${size * Math.sin(angle)}`;
  }).join(' ');

  return (
    <motion.g
      initial={{ opacity: 0 }}
      animate={{ opacity }}
      transition={{ duration: 2, delay, ease: 'easeOut' }}
    >
      <polygon
        points={points}
        transform={`translate(${x}, ${y}) rotate(${rotation})`}
        fill="none"
        stroke="hsl(var(--secondary))"
        strokeWidth="0.5"
        opacity={opacity}
      />
    </motion.g>
  );
};

const DiamondShape = ({ x, y, size, delay = 0, opacity = 0.05 }: {
  x: string; y: string; size: number; delay?: number; opacity?: number;
}) => (
  <motion.rect
    x={parseFloat(x) - size / 2}
    y={parseFloat(y) - size / 2}
    width={size}
    height={size}
    transform={`rotate(45, ${x}, ${y})`}
    fill="none"
    stroke="hsl(var(--primary))"
    strokeWidth="0.5"
    initial={{ opacity: 0, scale: 0.5 }}
    animate={{ opacity, scale: 1 }}
    transition={{ duration: 1.8, delay, ease: 'easeOut' }}
    style={{ transformOrigin: `${x}px ${y}px` }}
  />
);

/* ─── Cyber Line ────────────────────────────────── */
const CyberLine = ({ x1, y1, x2, y2, delay = 0 }: {
  x1: string; y1: string; x2: string; y2: string; delay?: number;
}) => (
  <motion.line
    x1={x1} y1={y1} x2={x2} y2={y2}
    stroke="hsl(var(--primary))"
    strokeWidth="0.4"
    initial={{ pathLength: 0, opacity: 0 }}
    animate={{ pathLength: 1, opacity: 0.15 }}
    transition={{ duration: 2, delay, ease: 'easeOut' }}
  />
);

interface CyberBackgroundProps {
  variant?: 'hero' | 'section' | 'subtle';
  className?: string;
}

export const CyberBackground = ({ variant = 'hero', className = '' }: CyberBackgroundProps) => {
  const isHero = variant === 'hero';
  const isSubtle = variant === 'subtle';

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {/* Gradient radials from corners */}
      <div className="absolute inset-0">
        {/* Top-right corner radial — primary anchor glow */}
        <div
          className="absolute -top-[20%] -right-[10%] w-[60%] h-[60%]"
          style={{
            background: `radial-gradient(ellipse at center, hsl(var(--primary) / ${isHero ? 0.12 : 0.04}), transparent 70%)`,
          }}
        />
        {/* Bottom-left corner radial */}
        <div
          className="absolute -bottom-[15%] -left-[10%] w-[50%] h-[50%]"
          style={{
            background: `radial-gradient(ellipse at center, hsl(var(--secondary) / ${isHero ? 0.08 : 0.03}), transparent 70%)`,
          }}
        />
        {/* Dim gradient wash across top — hero differentiator */}
        <div
          className="absolute inset-x-0 top-0 h-[60%]"
          style={{
            background: `linear-gradient(135deg, transparent 30%, hsl(var(--primary) / ${isHero ? 0.06 : 0.025}) 60%, hsl(var(--secondary) / ${isHero ? 0.04 : 0.015}) 100%)`,
          }}
        />
        {isHero && (
          <>
            {/* Center glow */}
            <div
              className="absolute top-[20%] left-[30%] w-[40%] h-[40%]"
              style={{
                background: 'radial-gradient(ellipse at center, hsl(var(--primary) / 0.04), transparent 60%)',
              }}
            />
          </>
        )}
      </div>

      {/* Geometric shapes SVG overlay */}
      {!isSubtle && (
        <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 1200 800">
          {/* Hexagons scattered */}
          <HexShape x="1050" y="120" size={80} rotation={15} delay={0.2} opacity={isHero ? 0.18 : 0.10} />
          <HexShape x="150" y="600" size={60} rotation={30} delay={0.5} opacity={isHero ? 0.14 : 0.08} />
          <HexShape x="900" y="500" size={45} rotation={0} delay={0.8} opacity={isHero ? 0.10 : 0.06} />
          <HexShape x="300" y="150" size={35} rotation={10} delay={1} opacity={isHero ? 0.08 : 0.05} />

          {/* Pentagons */}
          <PentShape x="1100" y="400" size={50} rotation={20} delay={0.4} opacity={isHero ? 0.12 : 0.07} />
          <PentShape x="80" y="300" size={40} rotation={-15} delay={0.7} opacity={isHero ? 0.10 : 0.06} />

          {/* Diamonds */}
          <DiamondShape x="950" y="250" size={30} delay={0.6} opacity={isHero ? 0.14 : 0.08} />
          <DiamondShape x="200" y="450" size={20} delay={0.9} opacity={isHero ? 0.08 : 0.05} />
          <DiamondShape x="700" y="100" size={25} delay={1.1} opacity={isHero ? 0.10 : 0.06} />

          {/* Cyber connection lines */}
          <CyberLine x1="1050" y1="120" x2="950" y2="250" delay={1.2} />
          <CyberLine x1="950" y1="250" x2="1100" y2="400" delay={1.4} />
          <CyberLine x1="150" y1="600" x2="200" y2="450" delay={1.6} />
          <CyberLine x1="200" y1="450" x2="80" y2="300" delay={1.8} />
          <CyberLine x1="300" y1="150" x2="700" y2="100" delay={2} />

          {/* Dotted circles radiating from top-right */}
          {isHero && (
            <>
              <motion.circle
                cx="1100" cy="80" r="120"
                fill="none" stroke="hsl(var(--primary))" strokeWidth="0.6"
                strokeDasharray="2 6"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 0.14, scale: 1 }}
                transition={{ duration: 2, delay: 0.3 }}
                style={{ transformOrigin: '1100px 80px' }}
              />
              <motion.circle
                cx="1100" cy="80" r="220"
                fill="none" stroke="hsl(var(--primary))" strokeWidth="0.3"
                strokeDasharray="1.5 8"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 0.08, scale: 1 }}
                transition={{ duration: 2.5, delay: 0.6 }}
                style={{ transformOrigin: '1100px 80px' }}
              />
              <motion.circle
                cx="1100" cy="80" r="350"
                fill="none" stroke="hsl(var(--primary))" strokeWidth="0.3"
                strokeDasharray="1 12"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 0.05, scale: 1 }}
                transition={{ duration: 3, delay: 0.9 }}
                style={{ transformOrigin: '1100px 80px' }}
              />
            </>
          )}
        </svg>
      )}

      {/* Salty dots / rough paper texture — denser on hero */}
      <div
        className="absolute inset-0"
        style={{
          opacity: isHero ? 0.12 : isSubtle ? 0.05 : 0.08,
          backgroundImage: `radial-gradient(circle, hsl(var(--foreground) / 0.4) 0.5px, transparent 0.5px)`,
          backgroundSize: '6px 6px',
        }}
      />

      {/* Secondary finer dots layer for paper texture */}
      <div
        className="absolute inset-0"
        style={{
          opacity: isHero ? 0.06 : 0.03,
          backgroundImage: `radial-gradient(circle, hsl(var(--foreground) / 0.2) 0.3px, transparent 0.3px)`,
          backgroundSize: '3px 3px',
          backgroundPosition: '1.5px 1.5px',
        }}
      />

      {/* Bottom fade */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
    </div>
  );
};

/* ─── Page Hero Wrapper ──────────────────────────── */

interface PageHeroProps {
  children: React.ReactNode;
  className?: string;
}

export const PageHero = ({ children, className = '' }: PageHeroProps) => (
  <section className={`relative pt-32 pb-16 md:pb-20 overflow-hidden ${className}`}>
    <CyberBackground variant="hero" />
    <div className="section-container relative z-10">
      {children}
    </div>
  </section>
);
