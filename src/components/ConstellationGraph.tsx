import { useEffect, useRef, useCallback, useState } from 'react';
import { motion } from 'framer-motion';

interface Node {
  id: string;
  label: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetX: number;
  targetY: number;
  radius: number;
  glow: number;
  pulsePhase: number;
  color: string;
  connections: number[];
}

interface Packet {
  fromNode: number;
  toNode: number;
  progress: number;
  speed: number;
  color: string;
}

const NODE_DEFS = [
  { label: 'Data\nEngineering', color: 'hsl(168, 84%, 63%)', connections: [1, 2, 4] },
  { label: 'Orchestration', color: 'hsl(168, 84%, 63%)', connections: [0, 2, 3] },
  { label: 'AI / ML', color: 'hsl(263, 70%, 60%)', connections: [0, 1, 5] },
  { label: 'Cloud\nInfra', color: 'hsl(200, 70%, 55%)', connections: [1, 4, 5] },
  { label: 'DevOps\n& IaC', color: 'hsl(200, 70%, 55%)', connections: [0, 3, 6] },
  { label: 'Open\nSource', color: 'hsl(263, 70%, 60%)', connections: [2, 3, 6] },
  { label: 'Leadership', color: 'hsl(45, 80%, 60%)', connections: [4, 5] },
];

// Stable orbital positions (normalized 0-1)
const POSITIONS = [
  { x: 0.22, y: 0.20 },
  { x: 0.75, y: 0.15 },
  { x: 0.50, y: 0.45 },
  { x: 0.82, y: 0.50 },
  { x: 0.18, y: 0.65 },
  { x: 0.60, y: 0.78 },
  { x: 0.35, y: 0.88 },
];

const MOUSE_RADIUS = 140;
const MOUSE_REPEL = 0.015;
const RETURN_FORCE = 0.02;
const DAMPING = 0.92;
const DRIFT_AMOUNT = 8;

export const ConstellationGraph = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const nodesRef = useRef<Node[]>([]);
  const packetsRef = useRef<Packet[]>([]);
  const mouseRef = useRef<{ x: number; y: number } | null>(null);
  const rafRef = useRef(0);
  const timeRef = useRef(0);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  const initNodes = useCallback((w: number, h: number) => {
    nodesRef.current = NODE_DEFS.map((def, i) => ({
      id: def.label.replace('\n', ' '),
      label: def.label,
      x: POSITIONS[i].x * w,
      y: POSITIONS[i].y * h,
      vx: 0,
      vy: 0,
      targetX: POSITIONS[i].x * w,
      targetY: POSITIONS[i].y * h,
      radius: i === 2 ? 32 : i === 6 ? 26 : 28,
      glow: 0,
      pulsePhase: Math.random() * Math.PI * 2,
      color: def.color,
      connections: def.connections,
    }));
  }, []);

  const spawnPacket = useCallback(() => {
    const nodes = nodesRef.current;
    if (nodes.length === 0) return;
    const fromIdx = Math.floor(Math.random() * nodes.length);
    const conns = NODE_DEFS[fromIdx].connections;
    const toIdx = conns[Math.floor(Math.random() * conns.length)];
    packetsRef.current.push({
      fromNode: fromIdx,
      toNode: toIdx,
      progress: 0,
      speed: 0.004 + Math.random() * 0.003,
      color: nodes[fromIdx].color,
    });
  }, []);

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
      
      const w = rect.width;
      const h = rect.height;
      if (nodesRef.current.length === 0) {
        initNodes(w, h);
      } else {
        // Update target positions on resize
        nodesRef.current.forEach((node, i) => {
          node.targetX = POSITIONS[i].x * w;
          node.targetY = POSITIONS[i].y * h;
        });
      }
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    // Mouse handling
    const handleMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
      
      // Check hover
      const nodes = nodesRef.current;
      let found: string | null = null;
      for (const node of nodes) {
        const dx = mouseRef.current.x - node.x;
        const dy = mouseRef.current.y - node.y;
        if (Math.sqrt(dx * dx + dy * dy) < node.radius + 10) {
          found = node.id;
          break;
        }
      }
      setHoveredNode(found);
    };
    const handleLeave = () => {
      mouseRef.current = null;
      setHoveredNode(null);
    };

    canvas.addEventListener('mousemove', handleMove, { passive: true });
    canvas.addEventListener('mouseleave', handleLeave);

    // Packet spawner
    const packetInterval = setInterval(spawnPacket, 800);

    // Render loop
    const tick = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      const nodes = nodesRef.current;
      const mouse = mouseRef.current;
      timeRef.current += 0.016;
      const t = timeRef.current;

      ctx.clearRect(0, 0, w, h);

      // Update node physics
      nodes.forEach((node, i) => {
        // Gentle drift
        const driftX = Math.sin(t * 0.3 + node.pulsePhase) * DRIFT_AMOUNT;
        const driftY = Math.cos(t * 0.25 + node.pulsePhase * 1.3) * DRIFT_AMOUNT;
        const goalX = node.targetX + driftX;
        const goalY = node.targetY + driftY;

        // Spring back to target
        node.vx += (goalX - node.x) * RETURN_FORCE;
        node.vy += (goalY - node.y) * RETURN_FORCE;

        // Mouse repulsion
        if (mouse) {
          const dx = node.x - mouse.x;
          const dy = node.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < MOUSE_RADIUS && dist > 0) {
            const force = (1 - dist / MOUSE_RADIUS) * MOUSE_REPEL;
            node.vx += (dx / dist) * force * MOUSE_RADIUS;
            node.vy += (dy / dist) * force * MOUSE_RADIUS;
            node.glow = Math.min(1, node.glow + 0.08);
          } else {
            node.glow = Math.max(0, node.glow - 0.03);
          }
        } else {
          node.glow = Math.max(0, node.glow - 0.03);
        }

        node.vx *= DAMPING;
        node.vy *= DAMPING;
        node.x += node.vx;
        node.y += node.vy;

        // Keep in bounds
        const margin = node.radius + 10;
        node.x = Math.max(margin, Math.min(w - margin, node.x));
        node.y = Math.max(margin, Math.min(h - margin, node.y));
      });

      // Draw connections
      nodes.forEach((node) => {
        node.connections.forEach((connIdx) => {
          if (connIdx <= nodes.indexOf(node)) return; // avoid dupes
          const target = nodes[connIdx];
          const dx = target.x - node.x;
          const dy = target.y - node.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          const maxGlow = Math.max(node.glow, target.glow);
          const baseAlpha = 0.08 + maxGlow * 0.15;

          // Draw connection line
          const gradient = ctx.createLinearGradient(node.x, node.y, target.x, target.y);
          gradient.addColorStop(0, node.color.replace(')', `, ${baseAlpha})`).replace('hsl(', 'hsla('));
          gradient.addColorStop(1, target.color.replace(')', `, ${baseAlpha})`).replace('hsl(', 'hsla('));

          ctx.beginPath();
          ctx.strokeStyle = gradient;
          ctx.lineWidth = 1.5 + maxGlow * 1.5;
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(target.x, target.y);
          ctx.stroke();
        });
      });

      // Draw & update packets
      packetsRef.current = packetsRef.current.filter((pkt) => {
        pkt.progress += pkt.speed;
        if (pkt.progress >= 1) return false;

        const from = nodes[pkt.fromNode];
        const to = nodes[pkt.toNode];
        const px = from.x + (to.x - from.x) * pkt.progress;
        const py = from.y + (to.y - from.y) * pkt.progress;

        // Glow
        const glowRadius = 12;
        const glowGrad = ctx.createRadialGradient(px, py, 0, px, py, glowRadius);
        glowGrad.addColorStop(0, pkt.color.replace(')', ', 0.6)').replace('hsl(', 'hsla('));
        glowGrad.addColorStop(1, pkt.color.replace(')', ', 0)').replace('hsl(', 'hsla('));
        ctx.beginPath();
        ctx.fillStyle = glowGrad;
        ctx.arc(px, py, glowRadius, 0, Math.PI * 2);
        ctx.fill();

        // Core dot
        ctx.beginPath();
        ctx.fillStyle = pkt.color;
        ctx.arc(px, py, 2.5, 0, Math.PI * 2);
        ctx.fill();

        return true;
      });

      // Draw nodes
      nodes.forEach((node) => {
        const pulse = Math.sin(t * 2 + node.pulsePhase) * 0.15 + 0.85;
        const effectiveRadius = node.radius * (1 + node.glow * 0.15) * pulse;

        // Outer glow
        const outerGlow = ctx.createRadialGradient(
          node.x, node.y, effectiveRadius * 0.5,
          node.x, node.y, effectiveRadius * 2.5
        );
        const glowAlpha = 0.06 + node.glow * 0.18;
        outerGlow.addColorStop(0, node.color.replace(')', `, ${glowAlpha})`).replace('hsl(', 'hsla('));
        outerGlow.addColorStop(1, node.color.replace(')', ', 0)').replace('hsl(', 'hsla('));
        ctx.beginPath();
        ctx.fillStyle = outerGlow;
        ctx.arc(node.x, node.y, effectiveRadius * 2.5, 0, Math.PI * 2);
        ctx.fill();

        // Glass circle bg
        ctx.beginPath();
        ctx.fillStyle = `hsla(222, 35%, 8%, ${0.6 + node.glow * 0.2})`;
        ctx.arc(node.x, node.y, effectiveRadius, 0, Math.PI * 2);
        ctx.fill();

        // Border ring
        ctx.beginPath();
        ctx.strokeStyle = node.color.replace(')', `, ${0.3 + node.glow * 0.5})`).replace('hsl(', 'hsla(');
        ctx.lineWidth = 1.5 + node.glow;
        ctx.arc(node.x, node.y, effectiveRadius, 0, Math.PI * 2);
        ctx.stroke();

        // Label
        const lines = node.label.split('\n');
        ctx.fillStyle = `hsla(216, 12%, 92%, ${0.7 + node.glow * 0.3})`;
        ctx.font = `500 ${10 + node.glow * 2}px "Inter", system-ui, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const lineHeight = 13;
        const startY = node.y - ((lines.length - 1) * lineHeight) / 2;
        lines.forEach((line, li) => {
          ctx.fillText(line, node.x, startY + li * lineHeight);
        });
      });

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafRef.current);
      clearInterval(packetInterval);
      ro.disconnect();
      canvas.removeEventListener('mousemove', handleMove);
      canvas.removeEventListener('mouseleave', handleLeave);
    };
  }, [initNodes, spawnPacket]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, delay: 0.4, ease: 'easeOut' }}
      className="relative w-full h-full min-h-[400px]"
    >
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        style={{ minHeight: '400px' }}
      />

      {/* Subtle caption */}
      <p className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[10px] tracking-widest uppercase text-muted-foreground/40 font-body whitespace-nowrap">
        Systems · Craft · Leadership
      </p>
    </motion.div>
  );
};
