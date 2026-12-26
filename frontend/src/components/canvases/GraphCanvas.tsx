import React, { useMemo } from "react";
import type { GraphEdgeData, GraphNodeData, NodeId } from "../../types/ds";
import type { CanvasProps } from "./types";

export interface GraphCanvasData {
  nodes: GraphNodeData[];
  edges: GraphEdgeData[];
  directed?: boolean;
  frontier?: NodeId[];
  frontierLabel?: "Queue" | "Stack" | "Frontier";
}

const VIEW_WIDTH = 800;
const VIEW_HEIGHT = 460;
const PADDING = 60;
const NODE_RADIUS = 24;

function normalizeCoord(val: number, maxSpan: number, padding: number): number {
  if (val >= 0 && val <= 1) {
    return padding + val * (maxSpan - padding * 2);
  }
  if (val > 1 && val <= 100) {
    return padding + (val / 100) * (maxSpan - padding * 2);
  }
  return val;
}

function getGraphBadgeLabel(action?: string): string {
  switch (action) {
    case "visit":
      return "Active: Visiting Node";
    case "enqueue":
      return "Active: Enqueued";
    case "push":
      return "Active: Pushed to Stack";
    default:
      return "Active: Current Node";
  }
}

function undirectedEdgeKey(a: NodeId, b: NodeId): string {
  const s1 = String(a);
  const s2 = String(b);
  return s1 < s2 ? `${s1}--${s2}` : `${s2}--${s1}`;
}

export const GraphCanvas: React.FC<CanvasProps<GraphCanvasData>> = ({
  data,
  activeIds = [],
  visitedIds = [],
  pathNodeIds = [],
  highlightEdges = [],
  activeEdge = null,
  frameKey,
  wrongId = null,
  activeAction,
  variant = "light",
  onNodeClick,
}) => {
  const isLight = variant === "light";
  const nodes = data?.nodes ?? [];
  const edges = data?.edges ?? [];
  const defaultDirected = data?.directed ?? false;
  const frontier = data?.frontier ?? [];
  const frontierLabel = data?.frontierLabel ?? "Frontier";

  const positionedNodes = useMemo(
    () =>
      nodes.map((node) => ({
        ...node,
        cx: normalizeCoord(node.x, VIEW_WIDTH - 140, PADDING),
        cy: normalizeCoord(node.y, VIEW_HEIGHT, PADDING),
      })),
    [nodes],
  );

  const nodeMap = useMemo(() => {
    const map = new Map<NodeId, (typeof positionedNodes)[number]>();
    for (const n of positionedNodes) {
      map.set(n.id, n);
    }
    return map;
  }, [positionedNodes]);

  const activeSet = useMemo(() => new Set(activeIds), [activeIds]);
  const visitedSet = useMemo(() => new Set(visitedIds), [visitedIds]);
  const pathNodeSet = useMemo(() => new Set(pathNodeIds), [pathNodeIds]);
  const badgeText = getGraphBadgeLabel(activeAction);

  const highlightEdgeSet = useMemo(() => {
    const set = new Set<string>();
    for (const [u, v] of highlightEdges) {
      set.add(
        defaultDirected
          ? `${String(u)}->${String(v)}`
          : undirectedEdgeKey(u, v),
      );
    }
    return set;
  }, [highlightEdges, defaultDirected]);

  const activeEdgeKey = useMemo(() => {
    if (!activeEdge) return null;
    return defaultDirected
      ? `${String(activeEdge[0])}->${String(activeEdge[1])}`
      : undirectedEdgeKey(activeEdge[0], activeEdge[1]);
  }, [activeEdge, defaultDirected]);

  return (
    <div
      className={
        isLight
          ? "relative w-full"
          : "relative w-full rounded-xl border border-slate-700/60 bg-slate-900/80 p-3 shadow-inner"
      }
    >
      <svg
        viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
        className="h-auto w-full select-none"
        role="img"
        aria-label="Graph Canvas"
      >
        <defs>
          <marker
            id="graph-arrow"
            viewBox="0 0 10 10"
            refX="22"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b" />
          </marker>
          <marker
            id="graph-arrow-active"
            viewBox="0 0 10 10"
            refX="22"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399" />
          </marker>
          <marker
            id="graph-arrow-path"
            viewBox="0 0 10 10"
            refX="22"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#06b6d4" />
          </marker>
          <filter
            id="graph-active-glow"
            x="-50%"
            y="-50%"
            width="200%"
            height="200%"
          >
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter
            id="graph-dot-glow"
            x="-120%"
            y="-120%"
            width="340%"
            height="340%"
          >
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter
            id="graph-pill-shadow"
            x="-15%"
            y="-30%"
            width="130%"
            height="180%"
          >
            <feDropShadow
              dx="0"
              dy="2"
              stdDeviation="3"
              floodColor="#0f172a"
              floodOpacity="0.08"
            />
          </filter>
        </defs>

        {/* Pass 1: Edges */}
        <g className="graph-edges">
          {edges.map((edge, idx) => {
            const fromNode = nodeMap.get(edge.from);
            const toNode = nodeMap.get(edge.to);
            if (!fromNode || !toNode) return null;

            const isDirected = edge.directed ?? defaultDirected;
            const eKey = isDirected
              ? `${String(edge.from)}->${String(edge.to)}`
              : undirectedEdgeKey(edge.from, edge.to);

            const isPathEdge = highlightEdgeSet.has(eKey);
            const isActiveEdge = activeEdgeKey === eKey;
            const isVisitedEdge =
              !isPathEdge &&
              (activeSet.has(fromNode.id) || visitedSet.has(fromNode.id)) &&
              (activeSet.has(toNode.id) || visitedSet.has(toNode.id));

            // Orient the traveling pulse in the direction of traversal (activeEdge[0] -> activeEdge[1])
            const reversed =
              isActiveEdge &&
              activeEdge !== null &&
              String(activeEdge[0]) === String(toNode.id) &&
              String(activeEdge[1]) === String(fromNode.id);
            const pFrom = reversed ? toNode : fromNode;
            const pTo = reversed ? fromNode : toNode;
            const dx = pTo.cx - pFrom.cx;
            const dy = pTo.cy - pFrom.cy;
            const dist = Math.hypot(dx, dy) || 1;
            const startX = pFrom.cx + (dx / dist) * (NODE_RADIUS - 2);
            const startY = pFrom.cy + (dy / dist) * (NODE_RADIUS - 2);
            const endX = pTo.cx - (dx / dist) * (NODE_RADIUS - 2);
            const endY = pTo.cy - (dy / dist) * (NODE_RADIUS - 2);

            const midX = (fromNode.cx + toNode.cx) / 2;
            const midY = (fromNode.cy + toNode.cy) / 2;

            return (
              <g key={`${edge.from}-${edge.to}-${idx}`}>
                {isPathEdge && (
                  <line
                    x1={fromNode.cx}
                    y1={fromNode.cy}
                    x2={toNode.cx}
                    y2={toNode.cy}
                    stroke={isLight ? "#38bdf8" : "#22d3ee"}
                    strokeWidth={8}
                    strokeOpacity={0.22}
                    strokeLinecap="round"
                  />
                )}
                <line
                  x1={fromNode.cx}
                  y1={fromNode.cy}
                  x2={toNode.cx}
                  y2={toNode.cy}
                  stroke={
                    isPathEdge
                      ? isLight
                        ? "#06b6d4"
                        : "#22d3ee"
                      : isVisitedEdge
                        ? isLight
                          ? "#34d399"
                          : "#34d399"
                        : isLight
                          ? "#8ea4ba"
                          : "#475569"
                  }
                  strokeWidth={isPathEdge ? 3.5 : isVisitedEdge ? 2.8 : 2}
                  strokeLinecap="round"
                  markerEnd={
                    isDirected
                      ? isPathEdge
                        ? "url(#graph-arrow-path)"
                        : isVisitedEdge
                          ? "url(#graph-arrow-active)"
                          : "url(#graph-arrow)"
                      : undefined
                  }
                  className="transition-all duration-300"
                />
                {isPathEdge && (
                  <line
                    x1={startX}
                    y1={startY}
                    x2={endX}
                    y2={endY}
                    stroke={isLight ? "#e0f2fe" : "#a5f3fc"}
                    strokeWidth={2}
                    strokeDasharray="6 6"
                    strokeLinecap="round"
                    className="animate-edge-flow"
                  />
                )}
                {isActiveEdge && (
                  <g
                    key={`graph-pulse-${eKey}-${String(frameKey ?? "")}`}
                    filter="url(#graph-dot-glow)"
                  >
                    <circle r={7} fill="#22d3ee" fillOpacity={0.32}>
                      <animateMotion
                        dur="0.48s"
                        repeatCount="1"
                        fill="freeze"
                        path={`M ${startX} ${startY} L ${endX} ${endY}`}
                      />
                    </circle>
                    <circle
                      r={4.2}
                      fill="#06b6d4"
                      stroke="#cffafe"
                      strokeWidth={1.2}
                    >
                      <animateMotion
                        dur="0.48s"
                        repeatCount="1"
                        fill="freeze"
                        path={`M ${startX} ${startY} L ${endX} ${endY}`}
                      />
                    </circle>
                  </g>
                )}
                {edge.weight !== undefined && (
                  <g transform={`translate(${midX}, ${midY})`}>
                    <rect
                      x={-12}
                      y={-10}
                      width={24}
                      height={20}
                      rx={4}
                      fill="#0f172a"
                      stroke="#334155"
                      strokeWidth="1"
                    />
                    <text
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill="#cbd5e1"
                      fontSize="11"
                      className="font-mono"
                    >
                      {edge.weight}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </g>

        {/* Pass 2: Nodes */}
        <g className="graph-nodes">
          {positionedNodes.map((node) => {
            const isWrong = wrongId !== null && wrongId === node.id;
            const isActive = activeSet.has(node.id);
            const isOnPath = !isActive && pathNodeSet.has(node.id);
            const isVisited = visitedSet.has(node.id);

            let fill = isLight ? "#e0f2fe" : "#1e293b";
            let stroke = isLight ? "#7eb0da" : "#64748b";
            let textFill = isLight ? "#0f172a" : "#f8fafc";

            if (isWrong) {
              fill = isLight ? "#fee2e2" : "#7f1d1d";
              stroke = "#ef4444";
              textFill = isLight ? "#991b1b" : "#fecaca";
            } else if (isActive) {
              fill = isLight ? "#cffafe" : "#3b0764";
              stroke = isLight ? "#06b6d4" : "#c084fc";
              textFill = isLight ? "#0f172a" : "#f3e8ff";
            } else if (isOnPath) {
              fill = isLight ? "#e0f2fe" : "#164e63";
              stroke = isLight ? "#0ea5e9" : "#38bdf8";
              textFill = isLight ? "#0c4a6e" : "#e0f2fe";
            } else if (isVisited) {
              fill = isLight ? "#ecfdf5" : "#064e3b";
              stroke = isLight ? "#10b981" : "#10b981";
              textFill = isLight ? "#065f46" : "#d1fae5";
            }

            return (
              <g
                key={String(node.id)}
                transform={`translate(${node.cx}, ${node.cy})`}
                onClick={() => onNodeClick?.(node.id)}
                className={[
                  onNodeClick ? "cursor-pointer" : "cursor-default",
                  isWrong ? "animate-pulse" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                <g
                  key={
                    isActive
                      ? `gactive-${String(node.id)}-${String(frameKey ?? "")}`
                      : String(node.id)
                  }
                  className={isActive ? "animate-node-pop" : ""}
                >
                  {isActive && (
                    <circle
                      r={NODE_RADIUS + 6}
                      fill="#67e8f9"
                      fillOpacity={0.25}
                      stroke={isLight ? "#38bdf8" : "#c084fc"}
                      strokeOpacity={0.55}
                      strokeWidth={2.8}
                      filter="url(#graph-active-glow)"
                      className="animate-halo-pulse"
                    />
                  )}
                  {isOnPath && (
                    <circle
                      r={NODE_RADIUS + 4.5}
                      fill="none"
                      stroke="#38bdf8"
                      strokeOpacity={0.5}
                      strokeWidth={2}
                      strokeDasharray="4 3"
                    />
                  )}
                  <circle
                    r={NODE_RADIUS}
                    fill={fill}
                    stroke={stroke}
                    strokeWidth={isActive ? 3.5 : isOnPath || isWrong ? 3 : 2}
                    filter={isActive ? "url(#graph-active-glow)" : undefined}
                    className="transition-all duration-300"
                  />
                  <text
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill={textFill}
                    fontSize="14"
                    fontWeight="700"
                    className="pointer-events-none font-mono"
                  >
                    {node.label ?? String(node.id)}
                  </text>
                </g>
              </g>
            );
          })}
        </g>

        {/* Pass 3: Floating Active Badge */}
        {isLight &&
          positionedNodes
            .filter((n) => activeSet.has(n.id))
            .map((node) => {
              const pillWidth = Math.max(144, badgeText.length * 7 + 22);
              const pillHeight = 26;
              const rawX = node.cx - pillWidth * 0.5;
              const pillX = Math.max(
                10,
                Math.min(VIEW_WIDTH - 170 - pillWidth, rawX),
              );
              const pillY = Math.max(
                8,
                node.cy - NODE_RADIUS - pillHeight - 12,
              );

              return (
                <g
                  key={`gbadge-${String(node.id)}-${String(frameKey ?? "")}`}
                  transform={`translate(${pillX}, ${pillY})`}
                  filter="url(#graph-pill-shadow)"
                  className="pointer-events-none transition-all duration-300"
                >
                  <g className="animate-badge-pop">
                    <rect
                      width={pillWidth}
                      height={pillHeight}
                      rx={13}
                      fill="#ffffff"
                      stroke="#cbd5e1"
                      strokeWidth={1.2}
                    />
                    <text
                      x={pillWidth / 2}
                      y={pillHeight / 2 + 0.5}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill="#0e7490"
                      fontSize="11.5"
                      fontWeight="600"
                    >
                      {badgeText}
                    </text>
                  </g>
                </g>
              );
            })}

        {/* Live Side Badge: Visited Set & Frontier */}
        <g transform={`translate(${VIEW_WIDTH - 158}, 20)`}>
          <rect
            width={142}
            height={116}
            rx={12}
            fill={isLight ? "#ffffff" : "#0f172a"}
            fillOpacity={isLight ? 0.95 : 0.9}
            stroke={isLight ? "#e2e8f0" : "#334155"}
            strokeWidth={1.5}
          />
          <text
            x={12}
            y={24}
            fill={isLight ? "#64748b" : "#94a3b8"}
            fontSize="11"
            fontWeight="700"
            className="font-mono"
          >
            VISITED
          </text>
          <text
            x={12}
            y={44}
            fill={isLight ? "#059669" : "#34d399"}
            fontSize="12"
            fontWeight="600"
            className="font-mono"
          >
            {visitedIds.length > 0 ? `[${visitedIds.join(", ")}]` : "[]"}
          </text>

          <line
            x1={12}
            y1={58}
            x2={130}
            y2={58}
            stroke={isLight ? "#e2e8f0" : "#1e293b"}
            strokeWidth={1}
          />

          <text
            x={12}
            y={78}
            fill={isLight ? "#64748b" : "#94a3b8"}
            fontSize="11"
            fontWeight="700"
            className="font-mono"
          >
            {frontierLabel.toUpperCase()}
          </text>
          <text
            x={12}
            y={98}
            fill={isLight ? "#0284c7" : "#c084fc"}
            fontSize="12"
            fontWeight="600"
            className="font-mono"
          >
            {frontier.length > 0 ? `[${frontier.join(", ")}]` : "[]"}
          </text>
        </g>
      </svg>
    </div>
  );
};

export default GraphCanvas;
