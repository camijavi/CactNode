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

export const GraphCanvas: React.FC<CanvasProps<GraphCanvasData>> = ({
  data,
  activeIds = [],
  visitedIds = [],
  wrongId = null,
  onNodeClick,
}) => {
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
  return (
    <div className="relative w-full rounded-xl border border-slate-700/60 bg-slate-900/80 p-3 shadow-inner">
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
          <filter
            id="graph-active-glow"
            x="-40%"
            y="-40%"
            width="180%"
            height="180%"
          >
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Pass 1: Edges */}
        <g className="graph-edges">
          {edges.map((edge, idx) => {
            const fromNode = nodeMap.get(edge.from);
            const toNode = nodeMap.get(edge.to);
            if (!fromNode || !toNode) return null;

            const isDirected = edge.directed ?? defaultDirected;
            const isHighlighted =
              (activeSet.has(fromNode.id) || visitedSet.has(fromNode.id)) &&
              (activeSet.has(toNode.id) || visitedSet.has(toNode.id));

            const midX = (fromNode.cx + toNode.cx) / 2;
            const midY = (fromNode.cy + toNode.cy) / 2;

            return (
              <g key={`${edge.from}-${edge.to}-${idx}`}>
                <line
                  x1={fromNode.cx}
                  y1={fromNode.cy}
                  x2={toNode.cx}
                  y2={toNode.cy}
                  stroke={isHighlighted ? "#34d399" : "#475569"}
                  strokeWidth={isHighlighted ? 3 : 2}
                  markerEnd={
                    isDirected
                      ? isHighlighted
                        ? "url(#graph-arrow-active)"
                        : "url(#graph-arrow)"
                      : undefined
                  }
                  className="transition-colors duration-300"
                />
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
            const isVisited = visitedSet.has(node.id);

            let fill = "#1e293b";
            let stroke = "#64748b";
            let textFill = "#f8fafc";

            if (isWrong) {
              fill = "#7f1d1d";
              stroke = "#ef4444";
              textFill = "#fecaca";
            } else if (isActive) {
              fill = "#3b0764";
              stroke = "#c084fc";
              textFill = "#f3e8ff";
            } else if (isVisited) {
              fill = "#064e3b";
              stroke = "#10b981";
              textFill = "#d1fae5";
            }

            return (
              <g
                key={String(node.id)}
                transform={`translate(${node.cx}, ${node.cy})`}
                onClick={() => onNodeClick?.(node.id)}
                className={[
                  onNodeClick ? "cursor-pointer" : "cursor-default",
                  isWrong ? "animate-bounce" : "",
                  isActive ? "animate-pulse" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                filter={isActive ? "url(#graph-active-glow)" : undefined}
              >
                <circle
                  r={NODE_RADIUS}
                  fill={fill}
                  stroke={stroke}
                  strokeWidth={isActive || isWrong ? 3 : 2}
                  className="transition-all duration-300"
                />
                <text
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill={textFill}
                  fontSize="14"
                  fontWeight="600"
                  className="pointer-events-none font-mono"
                >
                  {node.label ?? String(node.id)}
                </text>
              </g>
            );
          })}
        </g>

        {/* Live Side Badge: Visited Set & Frontier */}
        <g transform={`translate(${VIEW_WIDTH - 158}, 20)`}>
          <rect
            width={142}
            height={116}
            rx={10}
            fill="#0f172a"
            fillOpacity={0.9}
            stroke="#334155"
            strokeWidth={1.5}
          />
          <text
            x={12}
            y={24}
            fill="#94a3b8"
            fontSize="11"
            fontWeight="700"
            className="font-mono"
          >
            VISITED
          </text>
          <text
            x={12}
            y={44}
            fill="#34d399"
            fontSize="12"
            className="font-mono"
          >
            {visitedIds.length > 0 ? `[${visitedIds.join(", ")}]` : "[]"}
          </text>

          <line
            x1={12}
            y1={58}
            x2={130}
            y2={58}
            stroke="#1e293b"
            strokeWidth={1}
          />

          <text
            x={12}
            y={78}
            fill="#94a3b8"
            fontSize="11"
            fontWeight="700"
            className="font-mono"
          >
            {frontierLabel.toUpperCase()}
          </text>
          <text
            x={12}
            y={98}
            fill="#c084fc"
            fontSize="12"
            className="font-mono"
          >
            {frontier.length > 0 ? `[${frontier.join(", ")}]` : "[]"}
          </text>
        </g>
      </svg>
    </div>
  );
};
