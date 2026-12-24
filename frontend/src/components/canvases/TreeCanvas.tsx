import React, { useMemo } from "react";
import type { NodeId, TreeNodeData } from "../../types/ds";
import type { CanvasProps } from "./types";

export interface TreeCanvasData {
  nodes: TreeNodeData[];
  rootId?: NodeId | null;
}

const VIEW_WIDTH = 860;
const VIEW_HEIGHT = 440;
const PADDING_X = 64;
const PADDING_Y = 64;
const NODE_RADIUS = 32;

function normalizeCoord(val: number, maxSpan: number, padding: number): number {
  if (val >= 0 && val <= 1) {
    return padding + val * (maxSpan - padding * 2);
  }
  if (val > 1 && val <= 100) {
    return padding + (val / 100) * (maxSpan - padding * 2);
  }
  return val;
}

function getActionBadgeLabel(action?: string): string {
  switch (action) {
    case "stepLeft":
      return "Active: Recursing Left";
    case "stepRight":
      return "Active: Recursing Right";
    case "visit":
      return "Active: Visiting Node";
    case "found":
      return "Active: Target Found";
    case "enqueueLeft":
    case "enqueueRight":
      return "Active: Enqueuing Child";
    case "insertLeft":
    case "insertRight":
    case "insertRoot":
      return "Active: Inserting Node";
    case "duplicate":
      return "Active: Duplicate Value";
    case "notFound":
      return "Target Not Found";
    default:
      return "Active: Current Node";
  }
}

function edgeKey(fromId: NodeId, toId: NodeId): string {
  return `${String(fromId)}->${String(toId)}`;
}

export const TreeCanvas: React.FC<
  CanvasProps<TreeCanvasData | TreeNodeData[]>
> = ({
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
  const nodes = Array.isArray(data) ? data : (data?.nodes ?? []);

  const positionedNodes = useMemo(() => {
    const count = Math.max(nodes.length, 1);
    return nodes.map((node, idx) => {
      const hasCoords =
        typeof node.x === "number" && typeof node.y === "number";
      const x = hasCoords
        ? normalizeCoord(node.x as number, VIEW_WIDTH, PADDING_X)
        : PADDING_X + ((idx + 1) / (count + 1)) * (VIEW_WIDTH - PADDING_X * 2);
      const y = hasCoords
        ? normalizeCoord(node.y as number, VIEW_HEIGHT, PADDING_Y)
        : PADDING_Y +
          (Math.floor(Math.log2(idx + 1)) / 4) * (VIEW_HEIGHT - PADDING_Y * 2);

      return { ...node, cx: x, cy: y };
    });
  }, [nodes]);

  const nodeMap = useMemo(() => {
    const map = new Map<NodeId, (typeof positionedNodes)[number]>();
    for (const n of positionedNodes) {
      map.set(n.id, n);
    }
    return map;
  }, [positionedNodes]);

  const edges = useMemo(() => {
    const list: Array<{
      from: (typeof positionedNodes)[number];
      to: (typeof positionedNodes)[number];
      side: "left" | "right";
      key: string;
    }> = [];
    for (const node of positionedNodes) {
      if (node.left !== undefined && node.left !== null) {
        const leftChild = nodeMap.get(node.left);
        if (leftChild) {
          list.push({
            from: node,
            to: leftChild,
            side: "left",
            key: `${node.id}-L-${leftChild.id}`,
          });
        }
      }
      if (node.right !== undefined && node.right !== null) {
        const rightChild = nodeMap.get(node.right);
        if (rightChild) {
          list.push({
            from: node,
            to: rightChild,
            side: "right",
            key: `${node.id}-R-${rightChild.id}`,
          });
        }
      }
    }
    return list;
  }, [positionedNodes, nodeMap]);

  const activeSet = useMemo(() => new Set(activeIds), [activeIds]);
  const visitedSet = useMemo(() => new Set(visitedIds), [visitedIds]);

  const parentMap = useMemo(() => {
    const map = new Map<NodeId, NodeId>();
    for (const edge of edges) {
      map.set(edge.to.id, edge.from.id);
    }
    return map;
  }, [edges]);

  const computedPathNodes = useMemo(() => {
    if (pathNodeIds.length > 0) return pathNodeIds;
    if (activeIds.length === 0) return [];
    const chain: NodeId[] = [];
    const seen = new Set<NodeId>();
    let curr: NodeId | undefined = activeIds[0];
    while (curr !== undefined && !seen.has(curr)) {
      seen.add(curr);
      chain.push(curr);
      curr = parentMap.get(curr);
    }
    chain.reverse();
    return chain;
  }, [pathNodeIds, activeIds, parentMap]);

  const pathNodeSet = useMemo(
    () => new Set(computedPathNodes),
    [computedPathNodes],
  );

  const pathEdgeSet = useMemo(() => {
    const set = new Set<string>();
    if (highlightEdges.length > 0) {
      for (const [u, v] of highlightEdges) {
        set.add(edgeKey(u, v));
      }
      return set;
    }
    for (let i = 0; i < computedPathNodes.length - 1; i++) {
      set.add(edgeKey(computedPathNodes[i], computedPathNodes[i + 1]));
    }
    for (const activeId of activeIds) {
      const node = nodeMap.get(activeId);
      if (!node) continue;
      if (
        (activeAction === "stepLeft" || activeAction === "enqueueLeft") &&
        node.left != null
      ) {
        set.add(edgeKey(node.id, node.left));
      }
      if (
        (activeAction === "stepRight" || activeAction === "enqueueRight") &&
        node.right != null
      ) {
        set.add(edgeKey(node.id, node.right));
      }
    }
    return set;
  }, [highlightEdges, computedPathNodes, activeIds, nodeMap, activeAction]);

  const effectiveActiveEdgeKey = useMemo(() => {
    if (activeEdge) {
      return edgeKey(activeEdge[0], activeEdge[1]);
    }
    if (activeIds.length === 0) return null;
    const activeNode = nodeMap.get(activeIds[0]);
    if (!activeNode) return null;
    if (
      (activeAction === "stepLeft" || activeAction === "enqueueLeft") &&
      activeNode.left != null
    ) {
      return edgeKey(activeNode.id, activeNode.left);
    }
    if (
      (activeAction === "stepRight" || activeAction === "enqueueRight") &&
      activeNode.right != null
    ) {
      return edgeKey(activeNode.id, activeNode.right);
    }
    const parentId = parentMap.get(activeNode.id);
    return parentId !== undefined ? edgeKey(parentId, activeNode.id) : null;
  }, [activeEdge, activeIds, nodeMap, activeAction, parentMap]);

  const isLight = variant === "light";
  const badgeText = getActionBadgeLabel(activeAction);

  return (
    <div
      className={
        isLight
          ? "w-full"
          : "w-full rounded-xl border border-slate-700/60 bg-slate-900/80 p-3 shadow-inner"
      }
    >
      <svg
        viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
        className="h-auto w-full overflow-visible select-none"
        role="img"
        aria-label="Binary Tree Canvas"
      >
        <defs>
          <linearGradient id="tree-node-sky" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#eff8ff" />
            <stop offset="100%" stopColor="#cce8fe" />
          </linearGradient>
          <linearGradient
            id="tree-node-active-sky"
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#e0f9ff" />
            <stop offset="100%" stopColor="#bae6fd" />
          </linearGradient>
          <filter
            id="tree-node-shadow"
            x="-25%"
            y="-25%"
            width="150%"
            height="160%"
          >
            <feDropShadow
              dx="0"
              dy="3"
              stdDeviation="3.5"
              floodColor="#64748b"
              floodOpacity="0.18"
            />
          </filter>
          <filter
            id="tree-active-glow"
            x="-60%"
            y="-60%"
            width="220%"
            height="220%"
          >
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter
            id="tree-dot-glow"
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
            id="tree-pill-shadow"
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

        {/* Pass 1: Edges behind nodes */}
        <g className="tree-edges">
          {edges.map(({ from, to, side, key }) => {
            const eKey = edgeKey(from.id, to.id);
            const isPathEdge = pathEdgeSet.has(eKey);
            const isOutgoingFromActive =
              activeSet.has(from.id) &&
              ((activeAction === "stepLeft" && side === "left") ||
                (activeAction === "stepRight" && side === "right") ||
                (activeAction === "enqueueLeft" && side === "left") ||
                (activeAction === "enqueueRight" && side === "right"));

            const isActiveEdge =
              effectiveActiveEdgeKey === eKey ||
              (activeSet.has(to.id) && effectiveActiveEdgeKey === null) ||
              isOutgoingFromActive;
            const isVisitedEdge =
              !isPathEdge &&
              (activeSet.has(from.id) || visitedSet.has(from.id)) &&
              (activeSet.has(to.id) || visitedSet.has(to.id));

            const dx = to.cx - from.cx;
            const dy = to.cy - from.cy;
            const dist = Math.hypot(dx, dy) || 1;
            const startX = from.cx + (dx / dist) * (NODE_RADIUS - 2);
            const startY = from.cy + (dy / dist) * (NODE_RADIUS - 2);
            const endX = to.cx - (dx / dist) * (NODE_RADIUS - 2);
            const endY = to.cy - (dy / dist) * (NODE_RADIUS - 2);

            return (
              <g key={key}>
                {isPathEdge && (
                  <line
                    x1={from.cx}
                    y1={from.cy}
                    x2={to.cx}
                    y2={to.cy}
                    stroke={isLight ? "#38bdf8" : "#22d3ee"}
                    strokeWidth={8}
                    strokeOpacity={0.22}
                    strokeLinecap="round"
                  />
                )}
                <line
                  x1={from.cx}
                  y1={from.cy}
                  x2={to.cx}
                  y2={to.cy}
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
                  strokeWidth={isPathEdge ? 3.5 : isVisitedEdge ? 2.8 : 2.2}
                  strokeLinecap="round"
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
                    key={`pulse-${key}-${String(frameKey ?? "")}`}
                    filter="url(#tree-dot-glow)"
                  >
                    <circle r={7.5} fill="#22d3ee" fillOpacity={0.32}>
                      <animateMotion
                        dur="0.48s"
                        repeatCount="1"
                        fill="freeze"
                        path={`M ${startX} ${startY} L ${endX} ${endY}`}
                      />
                    </circle>
                    <circle
                      r={4.5}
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
              </g>
            );
          })}
        </g>

        {/* Pass 2: Nodes */}
        <g className="tree-nodes">
          {positionedNodes.map((node) => {
            const isWrong = wrongId !== null && wrongId === node.id;
            const isActive = activeSet.has(node.id);
            const isOnPath = !isActive && pathNodeSet.has(node.id);
            const isVisited = visitedSet.has(node.id);

            let fill = isLight ? "url(#tree-node-sky)" : "#1e293b";
            let stroke = isLight ? "#7eb0da" : "#64748b";
            let textFill = isLight ? "#0f172a" : "#f8fafc";

            if (isWrong) {
              fill = isLight ? "#fee2e2" : "#7f1d1d";
              stroke = "#ef4444";
              textFill = isLight ? "#991b1b" : "#fecaca";
            } else if (isActive) {
              fill = isLight ? "url(#tree-node-active-sky)" : "#3b0764";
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
                      ? `active-${String(node.id)}-${String(frameKey ?? "")}`
                      : String(node.id)
                  }
                  className={isActive ? "animate-node-pop" : ""}
                >
                  {isActive && (
                    <circle
                      r={NODE_RADIUS + 7}
                      fill="#67e8f9"
                      fillOpacity={0.25}
                      stroke={isLight ? "#38bdf8" : "#c084fc"}
                      strokeOpacity={0.55}
                      strokeWidth={3}
                      filter="url(#tree-active-glow)"
                      className="animate-halo-pulse"
                    />
                  )}
                  {isOnPath && (
                    <circle
                      r={NODE_RADIUS + 5}
                      fill="none"
                      stroke="#38bdf8"
                      strokeOpacity={0.45}
                      strokeWidth={2}
                      strokeDasharray="4 3"
                    />
                  )}
                  <circle
                    r={NODE_RADIUS}
                    fill={fill}
                    stroke={stroke}
                    strokeWidth={isActive ? 3.5 : isOnPath || isWrong ? 3 : 2.5}
                    filter={
                      isActive
                        ? isLight
                          ? "url(#tree-node-shadow)"
                          : "url(#tree-active-glow)"
                        : isLight
                          ? "url(#tree-node-shadow)"
                          : undefined
                    }
                    className="transition-all duration-300"
                  />
                  <text
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill={textFill}
                    fontSize="20"
                    fontWeight="700"
                    className="pointer-events-none tracking-tight"
                  >
                    {String(node.value)}
                  </text>
                </g>
              </g>
            );
          })}
        </g>

        {/* Pass 3: Floating Active Badge above active node */}
        {isLight &&
          positionedNodes
            .filter((n) => activeSet.has(n.id))
            .map((node) => {
              const pillWidth = Math.max(150, badgeText.length * 7.2 + 24);
              const pillHeight = 28;
              const rawX = node.cx - pillWidth * 0.85;
              const pillX = Math.max(
                12,
                Math.min(VIEW_WIDTH - pillWidth - 12, rawX),
              );
              const pillY = Math.max(
                8,
                node.cy - NODE_RADIUS - pillHeight - 14,
              );

              return (
                <g
                  key={`badge-${String(node.id)}-${String(frameKey ?? "")}`}
                  transform={`translate(${pillX}, ${pillY})`}
                  filter="url(#tree-pill-shadow)"
                  className="pointer-events-none transition-all duration-300"
                >
                  <g className="animate-badge-pop">
                    <rect
                      width={pillWidth}
                      height={pillHeight}
                      rx={14}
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
                      fontSize="12"
                      fontWeight="600"
                    >
                      {badgeText}
                    </text>
                  </g>
                </g>
              );
            })}
      </svg>
    </div>
  );
};

export default TreeCanvas;
