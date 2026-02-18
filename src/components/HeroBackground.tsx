import { useEffect, useRef, useState, useCallback } from 'react';

// Node positions as percentages [x%, y%]
const NODES: [number, number][] = [
  [12, 18], [28, 72], [18, 48],
  [45, 15], [52, 55], [40, 85],
  [72, 25], [85, 60], [68, 78],
  [90, 15], [60, 40], [32, 35],
];

// Edges as [fromIndex, toIndex]
const EDGES: [number, number][] = [
  [0, 2], [0, 3], [0, 11],
  [1, 2], [1, 4], [1, 5],
  [2, 11], [3, 6], [3, 10],
  [4, 10], [4, 7], [4, 8],
  [5, 8], [6, 9], [6, 10],
  [7, 9], [7, 8], [10, 11],
];

const NODE_RADIUS = 3;
const PROXIMITY_RADIUS = 150; // px distance for interaction
const DRIFT_AMOUNT = 1.5; // max px drift
const DRIFT_SPEED = 0.0003; // very slow

export const HeroBackground = () => {
  const svgRef = useRef<SVGSVGElement>(null);
  const mouseRef = useRef<{ x: number; y: number } | null>(null);
  const rafRef = useRef<number>(0);
  const driftOffsetsRef = useRef<{ x: number; y: number }[]>(
    NODES.map(() => ({ x: 0, y: 0 }))
  );
  const driftPhasesRef = useRef<{ px: number; py: number }[]>(
    NODES.map(() => ({ px: Math.random() * Math.PI * 2, py: Math.random() * Math.PI * 2 }))
  );
  const [isMobile, setIsMobile] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const proximityRef = useRef<Float32Array>(new Float32Array(NODES.length)); // 0-1 proximity values
  const flowOffsetsRef = useRef<Float32Array>(new Float32Array(EDGES.length));

  // Detect mobile & reduced motion
  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    setIsMobile(!mq.matches);
    const handleChange = (e: MediaQueryListEvent) => setIsMobile(!e.matches);
    mq.addEventListener('change', handleChange);

    const rmq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(rmq.matches);
    const handleRM = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    rmq.addEventListener('change', handleRM);

    return () => {
      mq.removeEventListener('change', handleChange);
      rmq.removeEventListener('change', handleRM);
    };
  }, []);

  // Mouse tracking (desktop only, damped)
  useEffect(() => {
    if (isMobile) return;
    const handleMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    const handleLeave = () => { mouseRef.current = null; };
    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [isMobile]);

  // Animation loop
  useEffect(() => {
    if (reducedMotion) return;
    const svg = svgRef.current;
    if (!svg) return;

    const nodeEls = svg.querySelectorAll<SVGCircleElement>('[data-node]');
    const nodeGlowEls = svg.querySelectorAll<SVGCircleElement>('[data-node-glow]');
    const edgeEls = svg.querySelectorAll<SVGLineElement>('[data-edge]');
    const flowEls = svg.querySelectorAll<SVGLineElement>('[data-flow]');

    let startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const rect = svg.getBoundingClientRect();

      // Compute drift offsets
      for (let i = 0; i < NODES.length; i++) {
        const phase = driftPhasesRef.current[i];
        driftOffsetsRef.current[i].x = Math.sin(elapsed * DRIFT_SPEED + phase.px) * DRIFT_AMOUNT;
        driftOffsetsRef.current[i].y = Math.cos(elapsed * DRIFT_SPEED * 0.7 + phase.py) * DRIFT_AMOUNT;
      }

      // Compute pixel positions of nodes
      const nodePositions: { x: number; y: number }[] = [];
      for (let i = 0; i < NODES.length; i++) {
        const [px, py] = NODES[i];
        const drift = driftOffsetsRef.current[i];
        const x = (px / 100) * rect.width + drift.x;
        const y = (py / 100) * rect.height + drift.y;
        nodePositions.push({ x, y });
      }

      // Mouse proximity
      const mouse = mouseRef.current;
      for (let i = 0; i < NODES.length; i++) {
        let target = 0;
        if (mouse && !isMobile) {
          const np = nodePositions[i];
          const svgX = mouse.x - rect.left;
          const svgY = mouse.y - rect.top;
          const dist = Math.hypot(np.x - svgX, np.y - svgY);
          target = Math.max(0, 1 - dist / PROXIMITY_RADIUS);
        }
        // Damped lerp
        proximityRef.current[i] += (target - proximityRef.current[i]) * 0.06;
      }

      // Update node elements
      for (let i = 0; i < NODES.length; i++) {
        const np = nodePositions[i];
        const prox = proximityRef.current[i];
        const el = nodeEls[i];
        const glowEl = nodeGlowEls[i];
        if (el) {
          el.setAttribute('cx', np.x.toFixed(1));
          el.setAttribute('cy', np.y.toFixed(1));
          el.setAttribute('opacity', (0.25 + prox * 0.75).toFixed(3));
        }
        if (glowEl) {
          glowEl.setAttribute('cx', np.x.toFixed(1));
          glowEl.setAttribute('cy', np.y.toFixed(1));
          glowEl.setAttribute('opacity', (prox * 0.4).toFixed(3));
        }
      }

      // Update edge elements
      for (let i = 0; i < EDGES.length; i++) {
        const [a, b] = EDGES[i];
        const pa = nodePositions[a];
        const pb = nodePositions[b];
        const edgeProx = Math.max(proximityRef.current[a], proximityRef.current[b]);

        const el = edgeEls[i];
        const flowEl = flowEls[i];
        if (el) {
          el.setAttribute('x1', pa.x.toFixed(1));
          el.setAttribute('y1', pa.y.toFixed(1));
          el.setAttribute('x2', pb.x.toFixed(1));
          el.setAttribute('y2', pb.y.toFixed(1));
          el.setAttribute('opacity', (0.06 + edgeProx * 0.2).toFixed(3));
        }

        // Animate flow dash offset
        if (flowEl) {
          flowEl.setAttribute('x1', pa.x.toFixed(1));
          flowEl.setAttribute('y1', pa.y.toFixed(1));
          flowEl.setAttribute('x2', pb.x.toFixed(1));
          flowEl.setAttribute('y2', pb.y.toFixed(1));
          flowEl.setAttribute('opacity', (edgeProx * 0.5).toFixed(3));
          flowOffsetsRef.current[i] -= 0.3;
          flowEl.setAttribute('stroke-dashoffset', flowOffsetsRef.current[i].toFixed(1));
        }
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [reducedMotion, isMobile]);

  // Static positions for initial render / reduced motion
  const getStaticPos = useCallback((i: number, containerW = 1200, containerH = 700) => {
    const [px, py] = NODES[i];
    return { x: (px / 100) * containerW, y: (py / 100) * containerH };
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Base gradient */}
      <div className="absolute inset-0 bg-hero-gradient" />

      {/* Mesh gradient for depth */}
      <div className="absolute inset-0 bg-mesh-gradient opacity-60" />

      {/* Subtle grid base layer */}
      <div className="absolute inset-0 opacity-[0.03] grid-pattern" />

      {/* SVG Systems Map */}
      <svg
        ref={svgRef}
        className="absolute inset-0 w-full h-full"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {/* Edge lines (base) */}
        {EDGES.map(([a, b], i) => {
          const pa = getStaticPos(a);
          const pb = getStaticPos(b);
          return (
            <line
              key={`edge-${i}`}
              data-edge
              x1={pa.x} y1={pa.y}
              x2={pb.x} y2={pb.y}
              stroke="hsl(218 30% 60%)"
              strokeWidth="0.5"
              opacity={reducedMotion ? "0.08" : "0.06"}
            />
          );
        })}

        {/* Flow lines (animated dash on edges) */}
        {!reducedMotion && EDGES.map(([a, b], i) => {
          const pa = getStaticPos(a);
          const pb = getStaticPos(b);
          return (
            <line
              key={`flow-${i}`}
              data-flow
              x1={pa.x} y1={pa.y}
              x2={pb.x} y2={pb.y}
              stroke="hsl(168 84% 63%)"
              strokeWidth="1"
              strokeDasharray="4 12"
              strokeDashoffset="0"
              opacity="0"
              strokeLinecap="round"
            />
          );
        })}

        {/* Node glow (larger, behind) */}
        {NODES.map((_, i) => {
          const pos = getStaticPos(i);
          return (
            <circle
              key={`glow-${i}`}
              data-node-glow
              cx={pos.x} cy={pos.y}
              r={12}
              fill="hsl(168 84% 63% / 0.15)"
              opacity="0"
            />
          );
        })}

        {/* Nodes */}
        {NODES.map((_, i) => {
          const pos = getStaticPos(i);
          return (
            <circle
              key={`node-${i}`}
              data-node
              cx={pos.x} cy={pos.y}
              r={NODE_RADIUS}
              fill="hsl(168 84% 63%)"
              opacity={reducedMotion ? "0.3" : "0.25"}
            />
          );
        })}
      </svg>

      {/* Noise texture */}
      <div className="absolute inset-0 noise-overlay" />

      {/* Gradient fade to bottom */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
    </div>
  );
};
