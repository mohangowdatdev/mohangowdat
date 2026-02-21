import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface HeroIllustrationProps {
  activePhraseIndex: number;
}

const NODES = [
  { id: "ingest", label: "Ingest", x: 60, y: 140, tooltip: "Stream and batch data ingestion" },
  { id: "transform", label: "Transform", x: 190, y: 140, tooltip: "Clean, enrich, and reshape data" },
  { id: "model", label: "Model", x: 320, y: 140, tooltip: "ML models and feature pipelines" },
  { id: "serve", label: "Serve", x: 450, y: 140, tooltip: "APIs, dashboards, and consumers" },
  { id: "observe", label: "Observe", x: 255, y: 50, tooltip: "Metrics, logs, and lineage tracking" },
  { id: "automate", label: "Automate", x: 255, y: 230, tooltip: "Orchestration and self-healing" },
];

const CONNECTIONS = [
  { from: "ingest", to: "transform" },
  { from: "transform", to: "model" },
  { from: "model", to: "serve" },
  { from: "observe", to: "transform", vertical: true },
  { from: "observe", to: "model", vertical: true },
  { from: "automate", to: "transform", vertical: true },
  { from: "automate", to: "model", vertical: true },
];

const NODE_W = 100;
const NODE_H = 36;

// Map rotating phrase index to highlighted node(s)
const PHRASE_NODE_MAP: Record<number, string[]> = {
  3: ["observe"],         // observability-first systems
  1: ["transform"],       // orchestration platforms
  2: ["model"],           // AI-native pipelines
  6: ["automate"],        // intelligent tooling
  8: ["ingest", "transform", "model", "serve", "observe", "automate"], // teams that ship
};

const getCenter = (id: string) => {
  const n = NODES.find((n) => n.id === id)!;
  return { cx: n.x + NODE_W / 2, cy: n.y + NODE_H / 2 };
};

export const HeroIllustration = ({ activePhraseIndex }: HeroIllustrationProps) => {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);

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

  if (isMobile) return null;

  const isNodeHighlighted = (id: string) => highlightedNodes.includes(id);
  const isNodeHovered = (id: string) => hoveredNode === id;

  const isConnectionActive = (from: string, to: string) => {
    if (hoveredNode) return from === hoveredNode || to === hoveredNode;
    if (isFullGlow) return true;
    return highlightedNodes.includes(from) || highlightedNodes.includes(to);
  };

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <svg
        ref={svgRef}
        viewBox="0 0 560 290"
        className="w-full h-auto max-w-[560px]"
        aria-hidden="true"
        style={{ overflow: "visible" }}
      >
        <defs>
          {/* Gradient for pipeline sweep */}
          <linearGradient id="pipe-sweep" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.15" />
            <stop offset="50%" stopColor="hsl(var(--primary))" stopOpacity="0.4" />
            <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.15" />
            {!reducedMotion && (
              <animateTransform
                attributeName="gradientTransform"
                type="translate"
                values="-1 0;1 0;-1 0"
                dur="9s"
                repeatCount="indefinite"
              />
            )}
          </linearGradient>

          {/* Node glass fill */}
          <linearGradient id="node-glass" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="hsl(var(--foreground))" stopOpacity="0.06" />
            <stop offset="100%" stopColor="hsl(var(--foreground))" stopOpacity="0.02" />
          </linearGradient>

          <linearGradient id="node-glass-active" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.12" />
            <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.04" />
          </linearGradient>
        </defs>

        {/* Connections */}
        {CONNECTIONS.map(({ from, to }) => {
          const a = getCenter(from);
          const b = getCenter(to);
          const active = isConnectionActive(from, to);

          return (
            <line
              key={`${from}-${to}`}
              x1={a.cx}
              y1={a.cy}
              x2={b.cx}
              y2={b.cy}
              stroke={active ? "hsl(var(--primary))" : "hsl(218 20% 40%)"}
              strokeOpacity={active ? 0.5 : 0.15}
              strokeWidth={1}
              className="transition-all duration-700 ease-out"
            />
          );
        })}

        {/* Pipeline sweep overlay (horizontal connections only) */}
        {!reducedMotion && (
          <>
            <line x1={getCenter("ingest").cx} y1={140 + NODE_H / 2} x2={getCenter("serve").cx} y2={140 + NODE_H / 2} stroke="url(#pipe-sweep)" strokeWidth={1} />
          </>
        )}

        {/* Nodes */}
        {NODES.map((node) => {
          const highlighted = isNodeHighlighted(node.id);
          const hovered = isNodeHovered(node.id);
          const isCenter = node.id === "observe";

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
                rx={8}
                fill={highlighted || hovered ? "url(#node-glass-active)" : "url(#node-glass)"}
                stroke={highlighted || hovered ? "hsl(var(--primary))" : "hsl(218 20% 35%)"}
                strokeOpacity={highlighted || hovered ? 0.5 : 0.2}
                strokeWidth={1}
                className="transition-all duration-500 ease-out"
                animate={
                  !reducedMotion && isCenter && !hovered
                    ? { scale: [1, 1.01, 1] }
                    : hovered
                      ? { scale: 1.03 }
                      : { scale: 1 }
                }
                transition={
                  isCenter && !hovered
                    ? { duration: 4, repeat: Infinity, ease: "easeInOut" }
                    : { duration: 0.3, ease: "easeOut" }
                }
                style={{ transformOrigin: `${node.x + NODE_W / 2}px ${node.y + NODE_H / 2}px`, transformBox: "fill-box" }}
              />

              <text
                x={node.x + NODE_W / 2}
                y={node.y + NODE_H / 2 + 1}
                textAnchor="middle"
                dominantBaseline="central"
                className="font-body select-none pointer-events-none"
                fill={highlighted || hovered ? "hsl(var(--primary))" : "hsl(var(--muted-foreground))"}
                fontSize={12}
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
            const ty = node.y - 12;
            return (
              <motion.g
                key={hoveredNode}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              >
                <rect
                  x={tx - 90}
                  y={ty - 24}
                  width={180}
                  height={22}
                  rx={6}
                  fill="hsl(var(--popover))"
                  stroke="hsl(218 20% 30%)"
                  strokeOpacity={0.3}
                  strokeWidth={0.5}
                />
                <text
                  x={tx}
                  y={ty - 13}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill="hsl(var(--muted-foreground))"
                  fontSize={10}
                  className="font-body select-none pointer-events-none"
                >
                  {node.tooltip}
                </text>
              </motion.g>
            );
          })()}
        </AnimatePresence>

        {/* Full diagram accent glow for "teams that ship" */}
        {isFullGlow && !reducedMotion && (
          <motion.rect
            x={40}
            y={30}
            width={480}
            height={230}
            rx={16}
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
