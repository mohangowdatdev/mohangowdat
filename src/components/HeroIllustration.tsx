import { useState, useEffect, useRef, useCallback } from "react";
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

const PIPELINE_PATH = ["ingest", "transform", "model", "serve"];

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

// Dot traveling along connections
interface FlowDot {
  id: number;
  fromId: string;
  toId: string;
  progress: number; // 0-1
  stage: number; // pipeline stage index
}

const CYCLE_DURATION = 7000; // 7s full cycle
const DOT_TRAVEL_TIME = 1200; // ms per connection
const DOT_SPAWN_STAGGER = 1800; // ms between dots
const MAX_DOTS = 4;

export const HeroIllustration = ({ activePhraseIndex }: HeroIllustrationProps) => {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [flowDots, setFlowDots] = useState<FlowDot[]>([]);
  const [activeNodes, setActiveNodes] = useState<Set<string>>(new Set());
  const dotIdRef = useRef(0);
  const animFrameRef = useRef<number>(0);
  const lastSpawnRef = useRef(0);
  const dotsRef = useRef<FlowDot[]>([]);
  const activeNodesRef = useRef<Set<string>>(new Set());
  const speedMultRef = useRef(1);

  const highlightedNodes = PHRASE_NODE_MAP[activePhraseIndex] || [];
  const isFullGlow = highlightedNodes.length === 6;

  // Speed boost for "teams that ship"
  useEffect(() => {
    if (isFullGlow) {
      speedMultRef.current = 1.6;
      const timer = setTimeout(() => { speedMultRef.current = 1; }, 2000);
      return () => clearTimeout(timer);
    }
  }, [isFullGlow]);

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

  // Flow dot animation loop
  useEffect(() => {
    if (isMobile || reducedMotion) return;

    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = now - lastTime;
      lastTime = now;
      const speed = speedMultRef.current;

      // Spawn new dots
      if (now - lastSpawnRef.current > DOT_SPAWN_STAGGER / speed && dotsRef.current.length < MAX_DOTS) {
        lastSpawnRef.current = now;
        const newDot: FlowDot = {
          id: dotIdRef.current++,
          fromId: PIPELINE_PATH[0],
          toId: PIPELINE_PATH[1],
          progress: 0,
          stage: 0,
        };
        dotsRef.current = [...dotsRef.current, newDot];
      }

      // Update dots
      let changed = false;
      const nextActive = new Set<string>();
      const updatedDots: FlowDot[] = [];

      for (const dot of dotsRef.current) {
        const newProgress = dot.progress + (dt / DOT_TRAVEL_TIME) * speed;

        if (newProgress >= 1) {
          // Dot reached destination - highlight node
          nextActive.add(dot.toId);

          // Move to next stage
          const nextStage = dot.stage + 1;
          if (nextStage < PIPELINE_PATH.length - 1) {
            updatedDots.push({
              ...dot,
              fromId: PIPELINE_PATH[nextStage],
              toId: PIPELINE_PATH[nextStage + 1],
              progress: 0,
              stage: nextStage,
            });
          }
          // else dot completes and is removed
          changed = true;
        } else {
          // Near arrival highlight
          if (newProgress > 0.85) nextActive.add(dot.toId);
          if (newProgress < 0.15) nextActive.add(dot.fromId);
          updatedDots.push({ ...dot, progress: newProgress });
        }
      }

      dotsRef.current = updatedDots;

      // Batch state updates ~30fps
      if (changed || Math.random() < 0.5) {
        setFlowDots([...dotsRef.current]);
      }

      if (nextActive.size !== activeNodesRef.current.size ||
        [...nextActive].some((n) => !activeNodesRef.current.has(n))) {
        activeNodesRef.current = nextActive;
        setActiveNodes(new Set(nextActive));
      }

      animFrameRef.current = requestAnimationFrame(tick);
    };

    animFrameRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animFrameRef.current);
  }, [isMobile, reducedMotion]);

  if (isMobile) return null;

  const isNodeHighlighted = (id: string) => highlightedNodes.includes(id);
  const isNodeActive = (id: string) => activeNodes.has(id);
  const isNodeHovered = (id: string) => hoveredNode === id;

  const isConnectionActive = (from: string, to: string) => {
    if (hoveredNode) return from === hoveredNode || to === hoveredNode;
    if (isFullGlow) return true;
    return highlightedNodes.includes(from) || highlightedNodes.includes(to);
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
          <linearGradient id="pipe-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.08" />
            <stop offset="50%" stopColor="hsl(var(--primary))" stopOpacity="0.25" />
            <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.08" />
          </linearGradient>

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
            <feDropShadow dx="0" dy="2" stdDeviation="5" floodColor="hsl(var(--primary))" floodOpacity="0.12" />
          </filter>

          <radialGradient id="dot-glow">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.9" />
            <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Connection lines */}
        {CONNECTIONS.map(({ from, to }) => {
          const a = getCenter(from);
          const b = getCenter(to);
          const active = isConnectionActive(from, to);

          return (
            <line
              key={`${from}-${to}`}
              x1={a.cx} y1={a.cy} x2={b.cx} y2={b.cy}
              stroke={active ? "hsl(var(--primary))" : "hsl(218 20% 42%)"}
              strokeOpacity={active ? 0.45 : 0.18}
              strokeWidth={1}
              className="transition-all duration-700 ease-out"
            />
          );
        })}

        {/* Gradient overlay on horizontal pipeline */}
        {!reducedMotion && (
          <line
            x1={getCenter("ingest").cx} y1={getCenter("ingest").cy}
            x2={getCenter("serve").cx} y2={getCenter("serve").cy}
            stroke="url(#pipe-grad)" strokeWidth={1.5}
          />
        )}

        {/* Flow dots */}
        {!reducedMotion && flowDots.map((dot) => {
          const a = getCenter(dot.fromId);
          const b = getCenter(dot.toId);
          const x = a.cx + (b.cx - a.cx) * dot.progress;
          const y = a.cy + (b.cy - a.cy) * dot.progress;

          return (
            <g key={dot.id}>
              <circle cx={x} cy={y} r={6} fill="url(#dot-glow)" opacity={0.5} />
              <circle cx={x} cy={y} r={2.5} fill="hsl(var(--primary))" opacity={0.85} />
            </g>
          );
        })}

        {/* Nodes */}
        {NODES.map((node) => {
          const highlighted = isNodeHighlighted(node.id);
          const hovered = isNodeHovered(node.id);
          const flowActive = isNodeActive(node.id);
          const lit = highlighted || hovered || flowActive;

          return (
            <g
              key={node.id}
              onMouseEnter={() => setHoveredNode(node.id)}
              onMouseLeave={() => setHoveredNode(null)}
              style={{ cursor: "default" }}
            >
              <motion.rect
                x={node.x}
                y={node.y}
                width={NODE_W}
                height={NODE_H}
                rx={10}
                fill={lit ? "url(#node-fill-active)" : "url(#node-fill)"}
                stroke={lit ? "hsl(var(--primary))" : "hsl(218 20% 36%)"}
                strokeOpacity={lit ? 0.55 : 0.2}
                strokeWidth={1}
                filter={lit ? "url(#node-shadow-active)" : "url(#node-shadow)"}
                animate={
                  hovered
                    ? { scale: 1.04 }
                    : !reducedMotion && node.id === "observe" && !flowActive
                      ? { scale: [1, 1.01, 1] }
                      : { scale: 1 }
                }
                transition={
                  node.id === "observe" && !hovered
                    ? { duration: 4, repeat: Infinity, ease: "easeInOut" }
                    : { duration: 0.3, ease: "easeOut" }
                }
                style={{
                  transformOrigin: `${node.x + NODE_W / 2}px ${node.y + NODE_H / 2}px`,
                  transformBox: "fill-box",
                }}
              />

              {/* Inner highlight line */}
              {lit && (
                <rect
                  x={node.x + 3}
                  y={node.y + 3}
                  width={NODE_W - 6}
                  height={NODE_H - 6}
                  rx={7}
                  fill="none"
                  stroke="hsl(var(--primary))"
                  strokeOpacity={0.08}
                  strokeWidth={0.5}
                />
              )}

              <text
                x={node.x + NODE_W / 2}
                y={node.y + NODE_H / 2 + 1}
                textAnchor="middle"
                dominantBaseline="central"
                className="font-body select-none pointer-events-none"
                fill={lit ? "hsl(var(--primary))" : "hsl(var(--muted-foreground))"}
                fontSize={12.5}
                fontWeight={500}
                style={{ transition: "fill 0.5s ease" }}
              >
                {node.label}
              </text>
            </g>
          );
        })}

        {/* Tooltips */}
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
                  x={tx - 100} y={ty - 42}
                  width={200} height={36}
                  rx={8}
                  fill="hsl(var(--popover))"
                  stroke="hsl(218 20% 30%)"
                  strokeOpacity={0.25}
                  strokeWidth={0.5}
                  filter="url(#node-shadow)"
                />
                <text
                  x={tx} y={ty - 30}
                  textAnchor="middle" dominantBaseline="central"
                  fill="hsl(var(--foreground))"
                  fontSize={10.5} fontWeight={600}
                  className="font-body select-none pointer-events-none"
                >
                  {node.tooltip}
                </text>
                <text
                  x={tx} y={ty - 16}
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
            fill="none"
            stroke="hsl(var(--primary))"
            strokeOpacity={0.08}
            strokeWidth={1}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
        )}
      </svg>
    </div>
  );
};
