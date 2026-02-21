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

    // Animated grid
    const tick = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;

      // Smooth mouse interpolation
      const raw = mouseRef.current;
      if (raw) {
        if (!smoothMouseRef.current) {
          smoothMouseRef.current = { ...raw };
        } else {
          smoothMouseRef.current.x += (raw.x - smoothMouseRef.current.x) * LERP_FACTOR;
          smoothMouseRef.current.y += (raw.y - smoothMouseRef.current.y) * LERP_FACTOR;
        }
      } else {
        smoothMouseRef.current = null;
      }

      ctx.clearRect(0, 0, w, h);
      const mouse = smoothMouseRef.current;
      const rSq = PROXIMITY_RADIUS * PROXIMITY_RADIUS;

      // Draw vertical lines
      for (let x = 0; x <= w; x += GRID_SIZE) {
        if (!mouse) {
          ctx.strokeStyle = `hsla(218, 30%, 60%, ${BASE_OPACITY})`;
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, h);
          ctx.stroke();
          continue;
        }

        // Draw line in segments for proximity effect
        for (let y = 0; y < h; y += GRID_SIZE) {
          const segEnd = Math.min(y + GRID_SIZE, h);
          const midY = (y + segEnd) / 2;
          const dx = x - mouse.x;
          const dy = midY - mouse.y;
          const distSq = dx * dx + dy * dy;

          let opacity = BASE_OPACITY;
          let hue = 218;
          let sat = 30;
          let light = 60;

          if (distSq < rSq) {
            const t = 1 - Math.sqrt(distSq) / PROXIMITY_RADIUS;
            const smooth = t * t * (3 - 2 * t); // smoothstep
            opacity = BASE_OPACITY + (MAX_OPACITY - BASE_OPACITY) * smooth;
            // Shift toward teal accent near cursor
            hue = 218 + (168 - 218) * smooth * 0.7;
            sat = 30 + (84 - 30) * smooth * 0.5;
            light = 60 + (63 - 60) * smooth;
          }

          ctx.strokeStyle = `hsla(${hue}, ${sat}%, ${light}%, ${opacity})`;
          ctx.lineWidth = distSq < rSq ? 0.5 + 1 * (1 - Math.sqrt(distSq) / PROXIMITY_RADIUS) : 0.5;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x, segEnd);
          ctx.stroke();
        }
      }

      // Draw horizontal lines
      for (let y = 0; y <= h; y += GRID_SIZE) {
        if (!mouse) {
          ctx.strokeStyle = `hsla(218, 30%, 60%, ${BASE_OPACITY})`;
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(w, y);
          ctx.stroke();
          continue;
        }

        for (let x = 0; x < w; x += GRID_SIZE) {
          const segEnd = Math.min(x + GRID_SIZE, w);
          const midX = (x + segEnd) / 2;
          const dx = midX - mouse.x;
          const dy = y - mouse.y;
          const distSq = dx * dx + dy * dy;

          let opacity = BASE_OPACITY;
          let hue = 218;
          let sat = 30;
          let light = 60;

          if (distSq < rSq) {
            const t = 1 - Math.sqrt(distSq) / PROXIMITY_RADIUS;
            const smooth = t * t * (3 - 2 * t);
            opacity = BASE_OPACITY + (MAX_OPACITY - BASE_OPACITY) * smooth;
            hue = 218 + (168 - 218) * smooth * 0.7;
            sat = 30 + (84 - 30) * smooth * 0.5;
            light = 60 + (63 - 60) * smooth;
          }

          ctx.strokeStyle = `hsla(${hue}, ${sat}%, ${light}%, ${opacity})`;
          ctx.lineWidth = distSq < rSq ? 0.5 + 1 * (1 - Math.sqrt(distSq) / PROXIMITY_RADIUS) : 0.5;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(segEnd, y);
          ctx.stroke();
        }
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafRef.current);
      resizeObserver.disconnect();
    };
  }, [reducedMotion, isMobile]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Base gradient */}
      <div className="absolute inset-0 bg-hero-gradient" />

      {/* Mesh gradient for depth */}
      <div className="absolute inset-0 bg-mesh-gradient opacity-60" />

      {/* Reactive grid canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        aria-hidden="true"
        style={{ pointerEvents: isMobile ? 'none' : 'auto' }}
      />

      {/* Noise texture */}
      <div className="absolute inset-0 noise-overlay" />

      {/* Gradient fade to bottom */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
    </div>
  );
};
