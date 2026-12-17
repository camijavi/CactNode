import Rect, { useMemo } from "react";
import type { NodeId, TreeNodeData } from "../../types/ds";
import type { CanvasProps } from "./types";

export interface TreeCanvasData {
  nodes: TreeNodeData[];
  rootId?: NodeId | null;
}
const VIEW_WIDTH = 800;
const VIEW_HEIGHT = 460;
const PADDING_X = 64;
const PADDING_Y = 56;
const NODE_RADIUS = 24;

function normalizedCoord(
  val: number,
  maxSpan: number,
  padding: number,
): number {
  if (val >= 0 && val <= 1) {
    return padding + val * (maxSpan - padding * 2);
  }
  if (val > 1 && val <= 100) {
    return padding + (val / 100) * (maxSpan - padding * 2);
  }
  return val;
}

export const TreeCanvas: React.FC<
  CanvasProps<TreeCanvasData | TreeNodeData[]>
> = ({
  data,
  activeIds = [],
  visitedIds = [],
  wrongId = null,
  onNodeClick,
}) => {
  const nodes = Array.isArray(data) ? data : (data?.nodes ?? []);

  const positionedNodes = useMemo(() => {
    const count = Math.max(nodes.length, 1);
    return nodes.map((node, idx) => {
      const hasCoords =
        typeof node.x === "number" && typeof node.y === "number";
      const x = hasCoords
        ? normalizedCoord(node.x as number, VIEW_WIDTH, PADDING_X)
        : PADDING_X + ((idx + 1) / (count + 1)) * (VIEW_WIDTH - PADDING_X * 2);
      const y = hasCoords
        ? normalizedCoord(node.y as number, VIEW_HEIGHT, PADDING_Y)
        : PADDING_Y +
          Math.floor(Math.floor(Math.log2(idx + 1)) / 4) *
            (VIEW_HEIGHT - PADDING_Y * 2);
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
      key: string;
    }> = [];

    for (const node of positionedNodes) {
      if (node.left !== undefined && node.left !== null) {
        const leftChild = nodeMap.get(node.left);
        if (leftChild) {
          list.push({
            from: node,
            to: leftChild,
            key: `${node.id}-L-${leftChild.id}`,
          });
        }
        if (node.right !== undefined && node.right !== null) {
          const rightChild = nodeMap.get(node.right);
          if (rightChild) {
            list.push({
              from: node,
              to: rightChild,
              key: `${node.id}-R-${rightChild.id}`,
            });
          }
        }
      }
    }
    return list;
  }, [positionedNodes, nodeMap]);

  const activeSet = useMemo(() => new Set(activeIds), [activeIds]);
  const visitedSet = useMemo(() => new Set(visitedIds), [visitedIds]);

  return (
    <div className="w-full rounded-xl border border-slate-700/60 bg-slate-900/80 p-3 shadow-inner">
      <svg
        viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
        className="h-auto w-full select-none"
        role="img"
        aria-label="Binary Tree Canvas"
      >
        <defs>
          <filter
            id="tree-active-glow"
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

        {/* Pass 1: Edges behind nodes */}
        <g className="tree-edges">
          {edges.map(({ from, to, key }) => {
            const isHighlighted =
              (activeSet.has(from.id) || visitedSet.has(from.id)) &&
              (activeSet.has(to.id) || visitedSet.has(to.id));

            return (
              <line
                key={key}
                x1={from.cx}
                y1={from.cy}
                x2={to.cx}
                y2={to.cy}
                stroke={isHighlighted ? "#34d399" : "#475569"}
                strokeWidth={isHighlighted ? 3 : 2}
                strokeLinecap="round"
                className="transition-colors duration-300"
              />
            );
          })}
        </g>

        {/* Pass 2: Nodes */}
        <g className="tree-nodes">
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
                filter={isActive ? "url(#tree-active-glow)" : undefined}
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
                  {String(node.value)}
                </text>
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
};
