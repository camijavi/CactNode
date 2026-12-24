import React, { useMemo } from "react";
import type { NodeId } from "../../types/ds";
import type { CanvasProps } from "./types";

export interface LinearItem {
  id: NodeId;
  value: number | string;
}

export interface LinearCanvasData {
  mode: "stack" | "queue";
  items: LinearItem[];
  capacity?: number;
}

const VIEW_WIDTH = 800;
const VIEW_HEIGHT = 420;

export const LinearCanvas: React.FC<CanvasProps<LinearCanvasData>> = ({
  data,
  activeIds = [],
  visitedIds = [],
  wrongId = null,
  onNodeClick,
}) => {
  const mode = data?.mode ?? "stack";
  const items = data?.items ?? [];
  const capacity = Math.max(data?.capacity ?? 6, items.length, 1);

  const activeSet = useMemo(() => new Set(activeIds), [activeIds]);
  const visitedSet = useMemo(() => new Set(visitedIds), [visitedIds]);

  if (mode === "stack") {
    const slotWidth = 140;
    const slotHeight = 46;
    const gap = 8;
    const startX = VIEW_WIDTH / 2 - slotWidth / 2;
    const bottomY = VIEW_HEIGHT - 44;

    return (
      <div className="w-full rounded-xl border border-slate-700/60 bg-slate-900/80 p-3 shadow-inner">
        <svg
          viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
          className="h-auto w-full select-none"
          role="img"
          aria-label="Stack Canvas"
        >
          {/* Stack container U-bracket */}
          <path
            d={`M ${startX - 10} ${bottomY - capacity * (slotHeight + gap) - 10} L ${startX - 10} ${bottomY + 10} L ${startX + slotWidth + 10} ${bottomY + 10} L ${startX + slotWidth + 10} ${bottomY - capacity * (slotHeight + gap) - 10}`}
            fill="none"
            stroke="#475569"
            strokeWidth="3"
            strokeLinecap="round"
          />

          {items.map((item, idx) => {
            const y = bottomY - (idx + 1) * slotHeight - idx * gap;
            const isTop = idx === items.length - 1;
            const isWrong = wrongId !== null && wrongId === item.id;
            const isActive = activeSet.has(item.id);
            const isVisited = visitedSet.has(item.id);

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
                key={String(item.id)}
                transform={`translate(${startX}, ${y})`}
                onClick={() => onNodeClick?.(item.id)}
                className={[
                  "transition-transform duration-300",
                  onNodeClick ? "cursor-pointer" : "cursor-default",
                  isWrong ? "animate-bounce" : "",
                  isActive ? "animate-pulse" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                <rect
                  width={slotWidth}
                  height={slotHeight}
                  rx={8}
                  fill={fill}
                  stroke={stroke}
                  strokeWidth={isActive || isWrong ? 3 : 2}
                  className="transition-all duration-300"
                />
                <text
                  x={slotWidth / 2}
                  y={slotHeight / 2}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill={textFill}
                  fontSize="15"
                  fontWeight="600"
                  className="pointer-events-none font-mono"
                >
                  {String(item.value)}
                </text>

                {isTop && (
                  <g
                    transform={`translate(${slotWidth + 24}, ${slotHeight / 2})`}
                  >
                    <line
                      x1={-16}
                      y1={0}
                      x2={0}
                      y2={0}
                      stroke="#c084fc"
                      strokeWidth="2.5"
                    />
                    <polygon points="-18,0 -10,-5 -10,5" fill="#c084fc" />
                    <text
                      x={8}
                      y={0}
                      dominantBaseline="central"
                      fill="#e9d5ff"
                      fontSize="12"
                      fontWeight="700"
                      className="font-mono"
                    >
                      TOP
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </svg>
      </div>
    );
  }

  // Queue mode (horizontal slots with FRONT and REAR pointers)
  const slotWidth = 84;
  const slotHeight = 76;
  const gap = 12;
  const totalWidth = capacity * slotWidth + (capacity - 1) * gap;
  const startX = Math.max(40, (VIEW_WIDTH - totalWidth) / 2);
  const centerY = VIEW_HEIGHT / 2 - slotHeight / 2;

  return (
    <div className="w-full rounded-xl border border-slate-700/60 bg-slate-900/80 p-3 shadow-inner">
      <svg
        viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
        className="h-auto w-full select-none"
        role="img"
        aria-label="Queue Canvas"
      >
        {/* Empty slot guides */}
        {Array.from({ length: capacity }).map((_, idx) => {
          const x = startX + idx * (slotWidth + gap);
          return (
            <rect
              key={`slot-${idx}`}
              x={x}
              y={centerY}
              width={slotWidth}
              height={slotHeight}
              rx={10}
              fill="none"
              stroke="#334155"
              strokeDasharray="5 5"
              strokeWidth="1.5"
            />
          );
        })}

        {items.map((item, idx) => {
          const x = startX + idx * (slotWidth + gap);
          const isFront = idx === 0;
          const isRear = idx === items.length - 1;
          const isWrong = wrongId !== null && wrongId === item.id;
          const isActive = activeSet.has(item.id);
          const isVisited = visitedSet.has(item.id);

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
              key={String(item.id)}
              transform={`translate(${x}, ${centerY})`}
              onClick={() => onNodeClick?.(item.id)}
              className={[
                "transition-transform duration-300",
                onNodeClick ? "cursor-pointer" : "cursor-default",
                isWrong ? "animate-bounce" : "",
                isActive ? "animate-pulse" : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <rect
                width={slotWidth}
                height={slotHeight}
                rx={10}
                fill={fill}
                stroke={stroke}
                strokeWidth={isActive || isWrong ? 3 : 2}
                className="transition-all duration-300"
              />
              <text
                x={slotWidth / 2}
                y={slotHeight / 2}
                textAnchor="middle"
                dominantBaseline="central"
                fill={textFill}
                fontSize="15"
                fontWeight="600"
                className="pointer-events-none font-mono"
              >
                {String(item.value)}
              </text>

              {isFront && (
                <g transform={`translate(${slotWidth / 2}, -22)`}>
                  <text
                    textAnchor="middle"
                    fill="#34d399"
                    fontSize="12"
                    fontWeight="700"
                    className="font-mono"
                  >
                    FRONT
                  </text>
                  <line
                    x1={0}
                    y1={6}
                    x2={0}
                    y2={18}
                    stroke="#34d399"
                    strokeWidth="2"
                  />
                </g>
              )}

              {isRear && (
                <g
                  transform={`translate(${slotWidth / 2}, ${slotHeight + 28})`}
                >
                  <line
                    x1={0}
                    y1={-24}
                    x2={0}
                    y2={-12}
                    stroke="#c084fc"
                    strokeWidth="2"
                  />
                  <text
                    textAnchor="middle"
                    fill="#e9d5ff"
                    fontSize="12"
                    fontWeight="700"
                    className="font-mono"
                  >
                    REAR
                  </text>
                </g>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
};

export default LinearCanvas;
