import { useEffect, useRef, useState } from 'react';

const GRID_SIZE = 48;
const PROXIMITY_RADIUS = 160;
const BASE_OPACITY = 0.06;
const MAX_OPACITY = 0.4;
const LERP_FACTOR = 0.08;

export const HeroBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef<{ x: number; y: number } | null>(null);
  const smoothMouseRef = useRef<{ x: number; y: number } | null>(null);
  const rafRef = useRef<number>(0);
  const [isMobile, setIsMobile] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Detect capabilities
  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    setIsMobile(!mq.matches);
    const handle = (e: MediaQueryListEvent) => setIsMobile(!e.matches);
    mq.addEventListener('change', handle);

    const rmq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(rmq.matches);
    const handleRM = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    rmq.addEventListener('change', handleRM);

    return () => {
      mq.removeEventListener('change', handle);
      rmq.removeEventListener('change', handleRM);
    };
  }, []);

  // Mouse tracking (desktop only)
  useEffect(() => {
    if (isMobile) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const handleMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    const handleLeave = () => { mouseRef.current = null; };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [isMobile]);

  // Canvas rendering
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    if (reducedMotion || isMobile) {
      // Static grid — single draw
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = `hsla(218, 30%, 60%, ${BASE_OPACITY})`;
      ctx.lineWidth = 0.5;
      ctx.beginPath();
      for (let x = 0; x <= w; x += GRID_SIZE) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
      }
      for (let y = 0; y <= h; y += GRID_SIZE) {
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
      }
      ctx.stroke();
      return () => resizeObserver.disconnect();
    }

    // Animated grid — only runs RAF when mouse is present
    let isActive = false;

    const drawStatic = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = `hsla(218, 30%, 60%, ${BASE_OPACITY})`;
      ctx.lineWidth = 0.5;
      ctx.beginPath();
      for (let x = 0; x <= w; x += GRID_SIZE) { ctx.moveTo(x, 0); ctx.lineTo(x, h); }
      for (let y = 0; y <= h; y += GRID_SIZE) { ctx.moveTo(0, y); ctx.lineTo(w, y); }
      ctx.stroke();
    };

    drawStatic();

    const tick = () => {
      if (!mouseRef.current) {
        smoothMouseRef.current = null;
        drawStatic();
        isActive = false;
        return;
      }

      isActive = true;
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      const raw = mouseRef.current;

      if (!smoothMouseRef.current) {
        smoothMouseRef.current = { ...raw };
      } else {
        smoothMouseRef.current.x += (raw.x - smoothMouseRef.current.x) * LERP_FACTOR;
        smoothMouseRef.current.y += (raw.y - smoothMouseRef.current.y) * LERP_FACTOR;
      }

      ctx.clearRect(0, 0, w, h);
      const mouse = smoothMouseRef.current;
      const rSq = PROXIMITY_RADIUS * PROXIMITY_RADIUS;

      for (let x = 0; x <= w; x += GRID_SIZE) {
        for (let y = 0; y < h; y += GRID_SIZE) {
          const segEnd = Math.min(y + GRID_SIZE, h);
          const midY = (y + segEnd) / 2;
          const dx = x - mouse.x;
          const dy = midY - mouse.y;
          const distSq = dx * dx + dy * dy;

          let opacity = BASE_OPACITY;
          let hue = 218, sat = 30, light = 60;

          if (distSq < rSq) {
            const t = 1 - Math.sqrt(distSq) / PROXIMITY_RADIUS;
            const smooth = t * t * (3 - 2 * t);
            opacity = BASE_OPACITY + (MAX_OPACITY - BASE_OPACITY) * smooth;
            hue = 218 + (168 - 218) * smooth * 0.7;
            sat = 30 + (84 - 30) * smooth * 0.5;
            light = 60 + (63 - 60) * smooth;
          }

          ctx.strokeStyle = `hsla(${hue}, ${sat}%, ${light}%, ${opacity})`;
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x, segEnd);
          ctx.stroke();
        }
      }

      for (let y = 0; y <= h; y += GRID_SIZE) {
        for (let x = 0; x < w; x += GRID_SIZE) {
          const segEnd = Math.min(x + GRID_SIZE, w);
          const midX = (x + segEnd) / 2;
          const dx = midX - mouse.x;
          const dy = y - mouse.y;
          const distSq = dx * dx + dy * dy;

          let opacity = BASE_OPACITY;
          let hue = 218, sat = 30, light = 60;

          if (distSq < rSq) {
            const t = 1 - Math.sqrt(distSq) / PROXIMITY_RADIUS;
            const smooth = t * t * (3 - 2 * t);
            opacity = BASE_OPACITY + (MAX_OPACITY - BASE_OPACITY) * smooth;
            hue = 218 + (168 - 218) * smooth * 0.7;
            sat = 30 + (84 - 30) * smooth * 0.5;
            light = 60 + (63 - 60) * smooth;
          }

          ctx.strokeStyle = `hsla(${hue}, ${sat}%, ${light}%, ${opacity})`;
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(segEnd, y);
          ctx.stroke();
        }
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    // Start animation loop when mouse enters, stop when it leaves
    const startLoop = () => {
      if (!isActive) {
        isActive = true;
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    const stopLoop = () => {
      mouseRef.current = null;
      // Let the next tick draw static and stop
      if (!isActive) {
        drawStatic();
      }
    };

    window.addEventListener('mousemove', () => startLoop(), { passive: true });
    document.addEventListener('mouseleave', stopLoop);
    return () => {
      cancelAnimationFrame(rafRef.current);
      resizeObserver.disconnect();
    };
  }, [reducedMotion, isMobile]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Base gradient — pulled back */}
      <div className="absolute inset-0 bg-hero-gradient opacity-50" />

      {/* Mesh gradient for depth */}
      <div className="absolute inset-0 bg-mesh-gradient opacity-40" />

      {/* Gradient radials from corners — subtler */}
      <div
        className="absolute -top-[15%] -right-[5%] w-[55%] h-[55%]"
        style={{ background: 'radial-gradient(ellipse at center, hsl(var(--primary) / 0.05), transparent 70%)' }}
      />
      <div
        className="absolute -bottom-[10%] -left-[8%] w-[45%] h-[45%]"
        style={{ background: 'radial-gradient(ellipse at center, hsl(var(--secondary) / 0.04), transparent 70%)' }}
      />

      {/* Geometric cyber shapes */}
      <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 1200 800">
        {/* Hex outlines */}
        {[
          { cx: 1080, cy: 100, r: 70, rot: 15 },
          { cx: 120, cy: 620, r: 55, rot: 30 },
          { cx: 950, cy: 550, r: 40, rot: 0 },
          { cx: 350, cy: 130, r: 30, rot: 10 },
          { cx: 750, cy: 700, r: 50, rot: 25 },
        ].map((h, i) => {
          const pts = Array.from({ length: 6 }, (_, j) => {
            const a = (Math.PI / 3) * j - Math.PI / 6;
            return `${h.r * Math.cos(a)},${h.r * Math.sin(a)}`;
          }).join(' ');
          return (
            <polygon
              key={`hex-${i}`}
              points={pts}
              transform={`translate(${h.cx}, ${h.cy}) rotate(${h.rot})`}
              fill="none"
              stroke="hsl(var(--primary))"
              strokeWidth="0.7"
              opacity={0.16 - i * 0.02}
            />
          );
        })}

        {/* Pentagon outlines */}
        {[
          { cx: 1120, cy: 380, r: 45, rot: 20 },
          { cx: 60, cy: 280, r: 35, rot: -15 },
        ].map((p, i) => {
          const pts = Array.from({ length: 5 }, (_, j) => {
            const a = (2 * Math.PI / 5) * j - Math.PI / 2;
            return `${p.r * Math.cos(a)},${p.r * Math.sin(a)}`;
          }).join(' ');
          return (
            <polygon
              key={`pent-${i}`}
              points={pts}
              transform={`translate(${p.cx}, ${p.cy}) rotate(${p.rot})`}
              fill="none"
              stroke="hsl(var(--secondary))"
              strokeWidth="0.7"
              opacity={0.12}
            />
          );
        })}

        {/* Diamond shapes */}
        <rect x="935" y="235" width="28" height="28" transform="rotate(45, 949, 249)" fill="none" stroke="hsl(var(--primary))" strokeWidth="0.7" opacity="0.14" />
        <rect x="688" y="88" width="22" height="22" transform="rotate(45, 699, 99)" fill="none" stroke="hsl(var(--primary))" strokeWidth="0.7" opacity="0.12" />

        {/* Cyber connection lines */}
        <line x1="1080" y1="100" x2="949" y2="249" stroke="hsl(var(--primary))" strokeWidth="0.4" opacity="0.15" />
        <line x1="949" y1="249" x2="1120" y2="380" stroke="hsl(var(--primary))" strokeWidth="0.4" opacity="0.12" />
        <line x1="120" y1="620" x2="60" y2="280" stroke="hsl(var(--secondary))" strokeWidth="0.4" opacity="0.10" />
        <line x1="350" y1="130" x2="699" y2="99" stroke="hsl(var(--primary))" strokeWidth="0.4" opacity="0.08" />

        {/* Dotted concentric circles from top-right */}
        <circle cx="1150" cy="50" r="100" fill="none" stroke="hsl(var(--primary))" strokeWidth="0.6" strokeDasharray="2 6" opacity="0.14" />
        <circle cx="1150" cy="50" r="200" fill="none" stroke="hsl(var(--primary))" strokeWidth="0.4" strokeDasharray="1.5 8" opacity="0.08" />
        <circle cx="1150" cy="50" r="340" fill="none" stroke="hsl(var(--primary))" strokeWidth="0.3" strokeDasharray="1 12" opacity="0.05" />

        {/* Dotted arc from bottom-left */}
        <circle cx="50" cy="750" r="150" fill="none" stroke="hsl(var(--secondary))" strokeWidth="0.3" strokeDasharray="2 8" opacity="0.04" />
      </svg>

      {/* Reactive grid canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        aria-hidden="true"
        style={{ pointerEvents: isMobile ? 'none' : 'auto' }}
      />

      {/* Subtle dot texture — single layer */}
      <div
        className="absolute inset-0"
        style={{
          opacity: 0.1,
          backgroundImage: 'radial-gradient(circle, hsl(var(--foreground) / 0.3) 0.5px, transparent 0.5px)',
          backgroundSize: '5px 5px',
        }}
      />

      {/* Gradient fade to bottom */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
    </div>
  );
};
