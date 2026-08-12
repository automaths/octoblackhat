import { useEffect, useMemo, useRef, useState } from "react";
import { select } from "d3-selection";
import { zoom as d3zoom, zoomIdentity, type ZoomTransform } from "d3-zoom";
import type { NodeCategory, NodeStatus, RadarNode } from "../radarTypes";

type Props = {
  nodes: RadarNode[];
  selectedId: string | null;
  onSelect: (id: string | null) => void;
};

const RING_RADII = [167, 333, 500, 667, 833] as const;
const CANVAS_CX = 3000;
const CANVAS_CY = 3000;
const RING_0_OFFSET = 60;

const STATUS_OPACITY: Record<NodeStatus, number> = {
  done: 1,
  in_progress: 1,
  available: 1,
  missed: 0.55,
};

type Palette = { fill: string; stroke: string; text: string };

// Palette par statut. Texte toujours blanc.
// - available : fill gris foncé, stroke gris-bleu — pas démarré
// - in_progress : teal vif (même que les anneaux) — c'est lancé
// - done : teal vif + halo glow permanent (rendu plus loin)
// - missed : même look qu'available mais avec opacity réduite (cf STATUS_OPACITY)
const NODE_TEXT = "#ffffff";

const TRAVAIL_PALETTE: Record<NodeStatus, Palette> = {
  done: { fill: "#1ee7e7", stroke: "#1ee7e7", text: NODE_TEXT },
  in_progress: { fill: "#1ee7e7", stroke: "#1ee7e7", text: NODE_TEXT },
  available: { fill: "#3a4456", stroke: "#52617a", text: NODE_TEXT },
  missed: { fill: "#3a4456", stroke: "#52617a", text: NODE_TEXT },
};

function paletteFor(node: RadarNode): Palette {
  return TRAVAIL_PALETTE[node.weekly_state.status];
}

function nodePosition(node: RadarNode): { x: number; y: number } {
  // Le nœud "sante" est unique au centre absolu, ignore position_angle
  if (node.category === "sante") {
    return { x: CANVAS_CX, y: CANVAS_CY };
  }
  const rad = (node.position_angle * Math.PI) / 180;
  if (node.ring === 0) {
    return {
      x: CANVAS_CX + RING_0_OFFSET * Math.cos(rad),
      y: CANVAS_CY + RING_0_OFFSET * Math.sin(rad),
    };
  }
  const r = RING_RADII[node.ring - 1];
  return {
    x: CANVAS_CX + r * Math.cos(rad),
    y: CANVAS_CY + r * Math.sin(rad),
  };
}

function nodeRadius(_category: NodeCategory): number {
  return 50;
}

export function RadarGraph({ nodes, selectedId, onSelect }: Props) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [transform, setTransform] = useState<ZoomTransform>(zoomIdentity);

  const positioned = useMemo(
    () => nodes.map((n) => ({ node: n, ...nodePosition(n) })),
    [nodes],
  );

  useEffect(() => {
    if (!svgRef.current) return;
    const svg = select(svgRef.current);
    const zb = d3zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.1, 5])
      .on("zoom", (event) => setTransform(event.transform));
    svg.call(zb);

    const w = svgRef.current.clientWidth;
    const h = svgRef.current.clientHeight;
    const VIRTUAL_SIZE = 2400;
    const pad = 40;
    // Sur mobile (≤768px de large), le panneau est en bottom-sheet et couvre
    // la moitié basse → on ajuste la zone visible effective et on remonte le
    // centre du radar dans la portion visible (haut).
    const isMobile = w <= 768;
    const visibleH = isMobile ? h * 0.45 : h;
    const visibleCenterY = isMobile ? h * 0.225 : h / 2;
    const scale = Math.min(
      (w - 2 * pad) / VIRTUAL_SIZE,
      (visibleH - 2 * pad) / VIRTUAL_SIZE,
    );
    const tx = w / 2 - scale * CANVAS_CX;
    const ty = visibleCenterY - scale * CANVAS_CY;
    svg.call(zb.transform, zoomIdentity.translate(tx, ty).scale(scale));
  }, []);

  const k = transform.k || 1;

  return (
    <svg
      ref={svgRef}
      className="graph"
      role="img"
      aria-label={`Radar de priorisation hebdo : ${nodes.length} nœuds. Utilise la vue Liste pour une navigation clavier complète.`}
      onClick={(e) => {
        if (e.target === svgRef.current) onSelect(null);
      }}
    >
      <title>Radar OctoForty</title>
      <defs>
        <filter id="radar-halo" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter
          id="radar-node-glow"
          x="-100%"
          y="-100%"
          width="300%"
          height="300%"
        >
          <feGaussianBlur stdDeviation="4" />
        </filter>
        <radialGradient id="radar-core-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#1ee7e7" stopOpacity="0.25" />
          <stop offset="40%" stopColor="#00d4d4" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#00d4d4" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g transform={`translate(${transform.x},${transform.y}) scale(${k})`}>
        <RadarRings />
        <g className="radar-nodes">
          {positioned.map(({ node, x, y }) => (
            <RadarNodePill
              key={node.id}
              node={node}
              x={x}
              y={y}
              selected={node.id === selectedId}
              onClick={() => onSelect(node.id)}
            />
          ))}
        </g>
      </g>
    </svg>
  );
}

function RadarRings() {
  const glowRadius = RING_RADII[Math.min(3, RING_RADII.length - 1)];
  return (
    <g className="rings" pointerEvents="none">
      <circle cx={CANVAS_CX} cy={CANVAS_CY} r={glowRadius} fill="url(#radar-core-glow)" />
      {RING_RADII.map((r, i) => (
        <circle
          key={i}
          cx={CANVAS_CX}
          cy={CANVAS_CY}
          r={r}
          fill="none"
          stroke="#1ee7e7"
          strokeWidth={1.5}
          opacity={0.55}
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </g>
  );
}

function RadarNodePill({
  node,
  x,
  y,
  selected,
  onClick,
}: {
  node: RadarNode;
  x: number;
  y: number;
  selected: boolean;
  onClick: () => void;
}) {
  const r = nodeRadius(node.category);
  const palette = paletteFor(node);
  const status = node.weekly_state.status;
  const opacity = STATUS_OPACITY[status];

  const interiorW = r * 2 - 14;
  const baseFont = 22;
  const charW = baseFont * 0.55;
  const textW = node.name.length * charW;
  const fontSize = textW > interiorW ? baseFont * (interiorW / textW) : baseFont;

  return (
    <g
      className="radar-node-pill"
      transform={`translate(${x},${y})`}
      style={{ cursor: "pointer", opacity }}
      role="button"
      tabIndex={0}
      aria-label={`${node.name}, ${status === "available" ? "disponible" : status === "in_progress" ? "en cours" : status === "done" ? "terminé" : "manqué"}, ${node.weekly_state.pomodoros_consumed} Pomodoros consommés`}
      aria-pressed={selected}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
    >
      <circle
        className="radar-node-focus-ring"
        r={r + 8}
        fill="none"
        stroke="#1ee7e7"
        strokeWidth={2.5}
        strokeDasharray="4 3"
        pointerEvents="none"
        vectorEffect="non-scaling-stroke"
      />
      {status === "done" && (
        <circle
          r={r + 4}
          fill="none"
          stroke="#5fd97a"
          strokeWidth={2}
          pointerEvents="none"
          vectorEffect="non-scaling-stroke"
        />
      )}
      {selected && (
        <circle
          r={r + 6}
          fill="none"
          stroke={palette.stroke}
          strokeWidth={2.5}
          opacity={0.9}
          filter="url(#radar-halo)"
          pointerEvents="none"
          vectorEffect="non-scaling-stroke"
        />
      )}
      <circle
        r={r}
        fill={palette.fill}
        stroke={palette.stroke}
        strokeWidth={1.6}
        vectorEffect="non-scaling-stroke"
      />
      <text
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={fontSize}
        fill={palette.text}
        fontWeight={600}
        pointerEvents="none"
        style={{ userSelect: "none" }}
      >
        {node.name}
      </text>
    </g>
  );
}
