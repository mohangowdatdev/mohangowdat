import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface HeroIllustrationProps {
  activePhraseIndex: number;
}

const NODES = [
  { id: "ingest", label: "Ingest", x: 50, y: 130, tooltip: "Stream and batch data ingestion", impact: "Reliable source connectivity" },
  { id: "transform", label: "Transform", x: 190, y: 130, tooltip: "Clean, enrich, and reshape data", impact: "Quality-first processing" },
  { id: "model", label: "Model", x: 330, y: 130, tooltip: "ML models and feature pipelines", impact: "Intelligence at scale" },
  { id: "serve", label: "Serve", x: 470, y: 130, tooltip: "APIs, dashboards, and consumers", impact: "Production-grade delivery" },
  { id: "observe", label: "Observe", x: 260, y: 40, tooltip: "Metrics, logs, and lineage tracking", impact: "Full-stack observability" },
  { id: "automate", label: "Automate", x: 260, y: 220, tooltip: "Orchestration and self-healing", impact: "Zero-touch operations" },
];

const CONNECTIONS = [
  { from: "ingest", to: "transform" },
  { from: "transform", to: "model" },
  { from: "model", to: "serve" },
  { from: "observe", to: "transform" },
  { from: "observe", to: "model" },
  { from: "automate", to: "transform" },
  { from: "automate", to: "model" },
];

const NODE_W = 110;
const NODE_H = 42;

// Different route cycles the dot takes through the architecture
const ROUTES = [
  // Standard pipeline
  ["ingest", "transform", "model", "serve"],
  // Pipeline with observe detour
  ["ingest", "transform", "observe", "model", "serve"],
  // Pipeline with automate detour
  ["ingest", "transform", "automate", "model", "serve"],
  // Full architecture tour
  ["ingest", "transform", "observe", "model", "automate", "transform", "model", "serve"],
];

const PHRASE_NODE_MAP: Record<number, string[]> = {
  3: ["observe"],
  1: ["transform"],
  2: ["model"],
  6: ["automate"],
  8: ["ingest", "transform", "model", "serve", "observe", "automate"],
};

const getCenter = (id: string) => {
  const n = NODES.find((n) => n.id === id)!;
  return { cx: n.x + NODE_W / 2, cy: n.y + NODE_H / 2 };
};

const SEGMENT_DURATION = 1200; // ms per segment
const NODE_PAUSE = 600; // ms pause at each node

export const HeroIllustration = ({ activePhraseIndex }: HeroIllustrationProps) => {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Animation state
  const [currentNodeId, setCurrentNodeId] = useState<string | null>(null);
  const [dotPos, setDotPos] = useState<{ x: number; y: number } | null>(null);
  const [activeSegment, setActiveSegment] = useState<{ from: string; to: string } | null>(null);

  const animRef = useRef<number>(0);
  const routeIdxRef = useRef(0);
  const pausedRef = useRef(false);

  const highlightedNodes = PHRASE_NODE_MAP[activePhraseIndex] || [];
  const isFullGlow = highlightedNodes.length === 6;

  useEffect(() => {
    const rmq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(rmq.matches);
    const h1 = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    rmq.addEventListener("change", h1);

    const mq = window.matchMedia("(max-width: 1023px)");
    setIsMobile(mq.matches);
    const h2 = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", h2);

    return () => {
      rmq.removeEventListener("change", h1);
      mq.removeEventListener("change", h2);
    };
  }, []);

  // Pause animation on hover
  useEffect(() => {
    pausedRef.current = hoveredNode !== null;
  }, [hoveredNode]);

  // Main animation loop
  useEffect(() => {
    if (isMobile || reducedMotion) return;

    let cancelled = false;

    const runCycle = async () => {
      while (!cancelled) {
        const route = ROUTES[routeIdxRef.current % ROUTES.length];
        routeIdxRef.current++;

        for (let i = 0; i < route.length; i++) {
          if (cancelled) return;

          const nodeId = route[i];
          const center = getCenter(nodeId);

          // Arrive at node — highlight it
          setCurrentNodeId(nodeId);
          setDotPos({ x: center.cx, y: center.cy });
          setActiveSegment(null);

          // Pause at node
          await waitMs(NODE_PAUSE, () => pausedRef.current, () => cancelled);
          if (cancelled) return;

          // Travel to next node
          if (i < route.length - 1) {
            const nextId = route[i + 1];
            const from = getCenter(nodeId);
            const to = getCenter(nextId);

            setCurrentNodeId(null); // leaving current node
            setActiveSegment({ from: nodeId, to: nextId });

            const startTime = performance.now();
            await new Promise<void>((resolve) => {
              const tick = (now: number) => {
                if (cancelled) { resolve(); return; }
                if (pausedRef.current) {
                  animRef.current = requestAnimationFrame(tick);
                  return;
                }
                const elapsed = now - startTime;
                const t = Math.min(elapsed / SEGMENT_DURATION, 1);
                const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; // easeInOutQuad

                setDotPos({
                  x: from.cx + (to.cx - from.cx) * eased,
                  y: from.cy + (to.cy - from.cy) * eased,
                });

                if (t >= 1) { resolve(); return; }
                animRef.current = requestAnimationFrame(tick);
              };
              animRef.current = requestAnimationFrame(tick);
            });
          }
        }

        // Brief pause between cycles
        setCurrentNodeId(null);
        setDotPos(null);
        setActiveSegment(null);
        await waitMs(800, () => pausedRef.current, () => cancelled);
      }
    };

    runCycle();
    return () => { cancelled = true; cancelAnimationFrame(animRef.current); };
  }, [isMobile, reducedMotion]);

  if (isMobile) return null;

  const isNodeLit = (id: string) => {
    if (hoveredNode) return hoveredNode === id;
    if (currentNodeId === id) return true;
    // Only the dot and hover control node glow — no phrase-based highlighting
    if (activeSegment && (activeSegment.from === id || activeSegment.to === id)) return true;
    return false;
  };

  const isConnLit = (from: string, to: string) => {
    if (hoveredNode) return from === hoveredNode || to === hoveredNode;
    if (activeSegment) {
      return (activeSegment.from === from && activeSegment.to === to) ||
        (activeSegment.from === to && activeSegment.to === from);
    }
    if (isFullGlow) return true;
    return false;
  };

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <svg
        viewBox="0 0 600 300"
        className="w-full h-auto max-w-[600px]"
        aria-hidden="true"
        style={{ overflow: "visible" }}
      >
        <defs>
          <linearGradient id="node-fill" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="hsl(var(--foreground))" stopOpacity="0.07" />
            <stop offset="100%" stopColor="hsl(var(--foreground))" stopOpacity="0.02" />
          </linearGradient>
          <linearGradient id="node-fill-active" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.14" />
            <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.04" />
          </linearGradient>
          <filter id="node-shadow" x="-10%" y="-10%" width="120%" height="130%">
            <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="hsl(var(--primary))" floodOpacity="0.06" />
          </filter>
          <filter id="node-shadow-active" x="-10%" y="-10%" width="120%" height="130%">
            <feDropShadow dx="0" dy="3" stdDeviation="6" floodColor="hsl(var(--primary))" floodOpacity="0.15" />
          </filter>
          <radialGradient id="dot-glow">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.9" />
            <stop offset="60%" stopColor="hsl(var(--primary))" stopOpacity="0.3" />
            <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Connections */}
        {CONNECTIONS.map(({ from, to }) => {
          const a = getCenter(from);
          const b = getCenter(to);
          const lit = isConnLit(from, to);
          return (
            <line
              key={`${from}-${to}`}
              x1={a.cx} y1={a.cy} x2={b.cx} y2={b.cy}
              stroke={lit ? "hsl(var(--primary))" : "hsl(218 20% 42%)"}
              strokeOpacity={lit ? 0.5 : 0.15}
              strokeWidth={1}
              className="transition-all duration-500 ease-out"
            />
          );
        })}

        {/* Traveling dot */}
        {!reducedMotion && dotPos && !hoveredNode && (
          <g>
            <circle cx={dotPos.x} cy={dotPos.y} r={8} fill="url(#dot-glow)" />
            <circle cx={dotPos.x} cy={dotPos.y} r={3} fill="hsl(var(--primary))" opacity={0.9} />
          </g>
        )}

        {/* Nodes */}
        {NODES.map((node) => {
          const lit = isNodeLit(node.id);
          const hovered = hoveredNode === node.id;

          return (
            <g
              key={node.id}
              onMouseEnter={() => setHoveredNode(node.id)}
              onMouseLeave={() => setHoveredNode(null)}
              style={{ cursor: "default" }}
            >
              <motion.rect
                x={node.x} y={node.y}
                width={NODE_W} height={NODE_H}
                rx={10}
                fill={lit ? "url(#node-fill-active)" : "url(#node-fill)"}
                stroke={lit ? "hsl(var(--primary))" : "hsl(218 20% 36%)"}
                strokeOpacity={lit ? 0.55 : 0.2}
                strokeWidth={1}
                filter={lit ? "url(#node-shadow-active)" : "url(#node-shadow)"}
                animate={hovered ? { scale: 1.04 } : { scale: 1 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                style={{
                  transformOrigin: `${node.x + NODE_W / 2}px ${node.y + NODE_H / 2}px`,
                  transformBox: "fill-box",
                }}
              />

              {lit && (
                <rect
                  x={node.x + 3} y={node.y + 3}
                  width={NODE_W - 6} height={NODE_H - 6}
                  rx={7} fill="none"
                  stroke="hsl(var(--primary))" strokeOpacity={0.08} strokeWidth={0.5}
                />
              )}

              <text
                x={node.x + NODE_W / 2}
                y={node.y + NODE_H / 2 + 1}
                textAnchor="middle" dominantBaseline="central"
                className="font-body select-none pointer-events-none"
                fill={lit ? "hsl(var(--primary))" : "hsl(var(--muted-foreground))"}
                fontSize={12.5} fontWeight={500}
                style={{ transition: "fill 0.4s ease" }}
              >
                {node.label}
              </text>
            </g>
          );
        })}

        {/* Tooltip on hover */}
        <AnimatePresence>
          {hoveredNode && (() => {
            const node = NODES.find((n) => n.id === hoveredNode)!;
            const tx = node.x + NODE_W / 2;
            const ty = node.y - 8;
            return (
              <motion.g
                key={hoveredNode}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              >
                <rect
                  x={tx - 105} y={ty - 44}
                  width={210} height={38} rx={8}
                  fill="hsl(var(--popover))"
                  stroke="hsl(218 20% 30%)" strokeOpacity={0.25} strokeWidth={0.5}
                  filter="url(#node-shadow)"
                />
                <text
                  x={tx} y={ty - 31}
                  textAnchor="middle" dominantBaseline="central"
                  fill="hsl(var(--foreground))"
                  fontSize={10.5} fontWeight={600}
                  className="font-body select-none pointer-events-none"
                >
                  {node.tooltip}
                </text>
                <text
                  x={tx} y={ty - 17}
                  textAnchor="middle" dominantBaseline="central"
                  fill="hsl(var(--muted-foreground))"
                  fontSize={9.5}
                  className="font-body select-none pointer-events-none"
                >
                  {node.impact}
                </text>
              </motion.g>
            );
          })()}
        </AnimatePresence>

        {/* Full glow for "teams that ship" */}
        {isFullGlow && !reducedMotion && (
          <motion.rect
            x={30} y={20} width={540} height={260} rx={16}
            fill="none" stroke="hsl(var(--primary))"
            strokeOpacity={0.08} strokeWidth={1}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
        )}
      </svg>
    </div>
  );
};

// Utility: wait with pause/cancel support
function waitMs(
  ms: number,
  isPaused: () => boolean,
  isCancelled: () => boolean
): Promise<void> {
  return new Promise((resolve) => {
    const start = performance.now();
    let elapsed = 0;
    const check = () => {
      if (isCancelled()) { resolve(); return; }
      if (isPaused()) { requestAnimationFrame(check); return; }
      elapsed += performance.now() - start;
      if (elapsed >= ms) { resolve(); return; }
      requestAnimationFrame(check);
    };
    requestAnimationFrame(check);
  });
}
