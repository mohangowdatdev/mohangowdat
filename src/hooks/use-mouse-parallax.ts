import { useEffect, useRef, useCallback, useState } from 'react';

interface MousePosition {
  x: number; // -1 to 1 normalized
  y: number; // -1 to 1 normalized
  clientX: number;
  clientY: number;
}

interface UseMouseParallaxOptions {
  damping?: number; // 0-1, lower = more lag
  disabled?: boolean;
}

export function useMouseParallax({ damping = 0.08, disabled = false }: UseMouseParallaxOptions = {}) {
  const [isMobile, setIsMobile] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const targetRef = useRef<HTMLElement | null>(null);
  const mouseRef = useRef<MousePosition>({ x: 0, y: 0, clientX: 0, clientY: 0 });
  const smoothRef = useRef<MousePosition>({ x: 0, y: 0, clientX: 0, clientY: 0 });
  const rafRef = useRef<number>(0);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    setIsMobile(!mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsMobile(!e.matches);
    mq.addEventListener('change', onChange);

    const rmq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(rmq.matches);
    const onRmChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    rmq.addEventListener('change', onRmChange);

    return () => {
      mq.removeEventListener('change', onChange);
      rmq.removeEventListener('change', onRmChange);
    };
  }, []);

  const isActive = !isMobile && !prefersReducedMotion && !disabled;

  const handlePointerMove = useCallback((e: PointerEvent) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    // Normalize to -1..1 within container
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    mouseRef.current = { x, y, clientX: e.clientX, clientY: e.clientY };
  }, []);

  useEffect(() => {
    if (!isActive) return;
    const container = containerRef.current;
    if (!container) return;

    container.addEventListener('pointermove', handlePointerMove, { passive: true });

    const tick = () => {
      const s = smoothRef.current;
      const t = mouseRef.current;
      s.x += (t.x - s.x) * damping;
      s.y += (t.y - s.y) * damping;
      s.clientX += (t.clientX - s.clientX) * damping;
      s.clientY += (t.clientY - s.clientY) * damping;

      if (container) {
        container.style.setProperty('--mx', s.x.toFixed(4));
        container.style.setProperty('--my', s.y.toFixed(4));
        container.style.setProperty('--mcx', `${s.clientX.toFixed(1)}px`);
        container.style.setProperty('--mcy', `${s.clientY.toFixed(1)}px`);
      }

      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      container.removeEventListener('pointermove', handlePointerMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, [isActive, damping, handlePointerMove]);

  return { containerRef, isActive, smoothRef };
}
