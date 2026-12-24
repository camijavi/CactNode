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
  frameKey,
  wrongId = null,
  activeAction,
  variant = "light",
  onNodeClick,
}) => {
  const isLight = variant === "light";
  const mode = data?.mode ?? "stack";
  const items = data?.items ?? [];
  const capacity = Math.max(data?.capacity ?? 6, items.length, 1);

  const activeSet = useMemo(() => new Set(activeIds), [activeIds]);
  const visitedSet = useMemo(() => new Set(visitedIds), [visitedIds]);

  if (mode === "stack") {
    const slotWidth = 148;
    const slotHeight = 46;
    const gap = 8;
    const stackViewHeight = Math.max(
      VIEW_HEIGHT,
      capacity * (slotHeight + gap) + 62,
    );
    const startX = VIEW_WIDTH / 2 - slotWidth / 2;
    const bottomY = stackViewHeight - 36;
    const topBracketY = bottomY - capacity * (slotHeight + gap) - 10;
    const isPopping = activeAction === "pop" && activeIds.length > 0;
    const isPushing = activeAction === "push" && activeIds.length > 0;
    const isEmptyPop = activeAction === "pop_empty";

    const topSlotY =
      bottomY - items.length * slotHeight - Math.max(0, items.length - 1) * gap;
    const poppedOriginY =
      bottomY - (items.length + 1) * slotHeight - items.length * gap;
    const pathTopY = Math.max(16, topBracketY - 26);

    return (
      <div
        className={
          isLight
            ? "w-full"
            : "w-full rounded-xl border border-slate-700/60 bg-slate-900/80 p-3 shadow-inner"
        }
      >
        <svg
          viewBox={`0 0 ${VIEW_WIDTH} ${stackViewHeight}`}
          className="h-auto w-full overflow-visible select-none"
          role="img"
          aria-label="Stack Canvas"
        >
          <defs>
            <filter
              id="linear-active-glow"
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

          {/* Stack container U-bracket */}
          <path
            d={`M ${startX - 10} ${topBracketY} L ${startX - 10} ${bottomY + 10} L ${startX + slotWidth + 10} ${bottomY + 10} L ${startX + slotWidth + 10} ${topBracketY}`}
            fill="none"
            stroke={isLight ? "#94a3b8" : "#475569"}
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* Access path spine up to TOP */}
          {items.length > 1 && (
            <line
              x1={startX - 24}
              y1={bottomY - slotHeight / 2}
              x2={startX - 24}
              y2={topSlotY + slotHeight / 2}
              stroke={isLight ? "#38bdf8" : "#38bdf8"}
              strokeWidth="2.5"
              strokeDasharray="5 5"
              strokeLinecap="round"
              className="animate-edge-flow"
            />
          )}

          {/* Animated Push/Pop Path Arrow above TOP */}
          {(isPushing || isPopping) && (
            <g key={`stack-path-${String(frameKey ?? "")}`}>
              <line
                x1={VIEW_WIDTH / 2}
                y1={isPushing ? pathTopY : poppedOriginY}
                x2={VIEW_WIDTH / 2}
                y2={isPushing ? topSlotY - 4 : pathTopY}
                stroke={isPushing ? "#06b6d4" : "#f59e0b"}
                strokeWidth="3"
                strokeDasharray="6 5"
                strokeLinecap="round"
                className="animate-edge-flow"
              />
              <circle
                r={5}
                fill={isPushing ? "#06b6d4" : "#f59e0b"}
                stroke="#ffffff"
                strokeWidth={1.2}
                filter="url(#linear-active-glow)"
              >
                <animateMotion
                  dur="0.45s"
                  repeatCount="1"
                  fill="freeze"
                  path={
                    isPushing
                      ? `M ${VIEW_WIDTH / 2} ${pathTopY} L ${VIEW_WIDTH / 2} ${topSlotY - 4}`
                      : `M ${VIEW_WIDTH / 2} ${poppedOriginY} L ${VIEW_WIDTH / 2} ${pathTopY}`
                  }
                />
              </circle>
            </g>
          )}

          {/* Action pill */}
          {(isPushing || isPopping || isEmptyPop) && (
            <g
              key={`stack-badge-${String(frameKey ?? "")}`}
              transform={`translate(${VIEW_WIDTH / 2 - 74}, ${Math.max(4, pathTopY - 28)})`}
              className="animate-badge-pop"
            >
              <rect
                width={148}
                height={24}
                rx={12}
                fill="#ffffff"
                stroke={
                  isEmptyPop ? "#fca5a5" : isPopping ? "#fcd34d" : "#7dd3fc"
                }
                strokeWidth={1.2}
              />
              <text
                x={74}
                y={12.5}
                textAnchor="middle"
                dominantBaseline="central"
                fill={
                  isEmptyPop ? "#dc2626" : isPopping ? "#b45309" : "#0e7490"
                }
                fontSize="11.5"
                fontWeight="600"
              >
                {isEmptyPop
                  ? "Stack Empty (Skipped)"
                  : isPopping
                    ? `Popped: ${String(activeIds[0])}`
                    : `Pushed: ${String(activeIds[0])}`}
              </text>
            </g>
          )}

          {items.map((item, idx) => {
            const y = bottomY - (idx + 1) * slotHeight - idx * gap;
            const isTop = idx === items.length - 1;
            const isWrong = wrongId !== null && wrongId === item.id;
            const isNewlyPushed = isPushing && isTop && activeSet.has(item.id);
            const isActive =
              isNewlyPushed ||
              (!isPushing && !isPopping && activeSet.has(item.id));
            const isVisited = visitedSet.has(item.id);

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
            } else if (isVisited) {
              fill = isLight ? "#ecfdf5" : "#064e3b";
              stroke = "#10b981";
              textFill = isLight ? "#065f46" : "#d1fae5";
            }

            return (
              <g
                key={`${idx}-${String(item.id)}`}
                transform={`translate(${startX}, ${y})`}
                onClick={() => onNodeClick?.(item.id)}
                className={[
                  "transition-transform duration-300",
                  onNodeClick ? "cursor-pointer" : "cursor-default",
                  isWrong ? "animate-pulse" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                <g
                  key={
                    isNewlyPushed
                      ? `push-${idx}-${String(frameKey ?? "")}`
                      : `item-${idx}`
                  }
                  className={isNewlyPushed ? "animate-linear-push" : ""}
                >
                  <rect
                    width={slotWidth}
                    height={slotHeight}
                    rx={8}
                    fill={fill}
                    stroke={stroke}
                    strokeWidth={isActive || isWrong ? 3 : 2}
                    filter={isActive ? "url(#linear-active-glow)" : undefined}
                    className="transition-all duration-300"
                  />
                  <text
                    x={slotWidth / 2}
                    y={slotHeight / 2}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill={textFill}
                    fontSize="15"
                    fontWeight="700"
                    className="pointer-events-none font-mono"
                  >
                    {String(item.value)}
                  </text>
                </g>

                {isTop && (
                  <g
                    transform={`translate(${slotWidth + 24}, ${slotHeight / 2})`}
                  >
                    <line
                      x1={-16}
                      y1={0}
                      x2={0}
                      y2={0}
                      stroke={isLight ? "#0284c7" : "#c084fc"}
                      strokeWidth="2.5"
                    />
                    <polygon
                      points="-18,0 -10,-5 -10,5"
                      fill={isLight ? "#0284c7" : "#c084fc"}
                    />
                    <text
                      x={8}
                      y={0}
                      dominantBaseline="central"
                      fill={isLight ? "#0369a1" : "#e9d5ff"}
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

          {/* Popped item floating exit animation */}
          {isPopping && (
            <g
              key={`popped-${String(activeIds[0])}-${String(frameKey ?? "")}`}
              transform={`translate(${startX}, ${poppedOriginY})`}
              className="pointer-events-none"
            >
              <g className="animate-linear-pop">
                <rect
                  width={slotWidth}
                  height={slotHeight}
                  rx={8}
                  fill={isLight ? "#fef3c7" : "#78350f"}
                  stroke="#f59e0b"
                  strokeWidth={3}
                  filter="url(#linear-active-glow)"
                />
                <text
                  x={slotWidth / 2}
                  y={slotHeight / 2}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill={isLight ? "#92400e" : "#fef3c7"}
                  fontSize="15"
                  fontWeight="700"
                  className="font-mono"
                >
                  {String(activeIds[0])}
                </text>
              </g>
            </g>
          )}
        </svg>
      </div>
    );
  }

  // Queue mode (horizontal slots with FRONT and REAR pointers)
  const slotWidth = 84;
  const slotHeight = 76;
  const gap = 16;
  const totalWidth = capacity * slotWidth + (capacity - 1) * gap;
  const startX = Math.max(76, (VIEW_WIDTH - totalWidth) / 2);
  const centerY = VIEW_HEIGHT / 2 - slotHeight / 2;

  const isEnqueuing = activeAction === "enqueue" && activeIds.length > 0;
  const isDequeuing = activeAction === "dequeue" && activeIds.length > 0;
  const isEmptyDequeue = activeAction === "dequeueEmpty";
  const rearX =
    startX + Math.max(0, items.length - 1) * (slotWidth + gap) + slotWidth;
  const entryStartX = Math.min(VIEW_WIDTH - 24, rearX + 54);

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
        aria-label="Queue Canvas"
      >
        <defs>
          <filter
            id="queue-active-glow"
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

        {/* Action pill */}
        {(isEnqueuing || isDequeuing || isEmptyDequeue) && (
          <g
            key={`queue-badge-${String(frameKey ?? "")}`}
            transform={`translate(${VIEW_WIDTH / 2 - 84}, ${centerY - 76})`}
            className="animate-badge-pop"
          >
            <rect
              width={168}
              height={26}
              rx={13}
              fill="#ffffff"
              stroke={
                isEmptyDequeue ? "#fca5a5" : isDequeuing ? "#fcd34d" : "#7dd3fc"
              }
              strokeWidth={1.2}
            />
            <text
              x={84}
              y={13.5}
              textAnchor="middle"
              dominantBaseline="central"
              fill={
                isEmptyDequeue ? "#dc2626" : isDequeuing ? "#b45309" : "#0e7490"
              }
              fontSize="11.5"
              fontWeight="600"
            >
              {isEmptyDequeue
                ? "Queue Empty (Skipped)"
                : isDequeuing
                  ? `Dequeued: ${String(activeIds[0])}`
                  : `Enqueued: ${String(activeIds[0])}`}
            </text>
          </g>
        )}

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
              stroke={isLight ? "#cbd5e1" : "#334155"}
              strokeDasharray="5 5"
              strokeWidth="1.5"
            />
          );
        })}

        {/* FIFO Flow connectors between occupied queue slots */}
        {items.length > 1 &&
          items.slice(0, -1).map((_, idx) => {
            const x1 = startX + idx * (slotWidth + gap) + slotWidth;
            const x2 = x1 + gap;
            const y = centerY + slotHeight / 2;
            return (
              <line
                key={`q-link-${idx}`}
                x1={x1}
                y1={y}
                x2={x2}
                y2={y}
                stroke={isLight ? "#38bdf8" : "#22d3ee"}
                strokeWidth="3"
                strokeDasharray="4 4"
                className="animate-edge-flow"
              />
            );
          })}

        {/* Animated Enqueue Entry Path at REAR */}
        {isEnqueuing && items.length > 0 && (
          <g key={`q-enter-${String(frameKey ?? "")}`}>
            <line
              x1={entryStartX}
              y1={centerY + slotHeight / 2}
              x2={rearX + 4}
              y2={centerY + slotHeight / 2}
              stroke="#06b6d4"
              strokeWidth="3"
              strokeDasharray="6 5"
              strokeLinecap="round"
              className="animate-edge-flow"
            />
            <circle
              r={4.5}
              fill="#06b6d4"
              stroke="#ffffff"
              strokeWidth={1.2}
              filter="url(#queue-active-glow)"
            >
              <animateMotion
                dur="0.45s"
                repeatCount="1"
                fill="freeze"
                path={`M ${entryStartX} ${centerY + slotHeight / 2} L ${rearX + 4} ${centerY + slotHeight / 2}`}
              />
            </circle>
          </g>
        )}

        {/* Animated Dequeue Exit Path at FRONT */}
        {isDequeuing && (
          <g key={`q-exit-${String(frameKey ?? "")}`}>
            <line
              x1={startX - 4}
              y1={centerY + slotHeight / 2}
              x2={Math.max(16, startX - 62)}
              y2={centerY + slotHeight / 2}
              stroke="#f59e0b"
              strokeWidth="3"
              strokeDasharray="6 5"
              strokeLinecap="round"
              className="animate-edge-flow"
            />
            <circle
              r={4.5}
              fill="#f59e0b"
              stroke="#ffffff"
              strokeWidth={1.2}
              filter="url(#queue-active-glow)"
            >
              <animateMotion
                dur="0.45s"
                repeatCount="1"
                fill="freeze"
                path={`M ${startX - 4} ${centerY + slotHeight / 2} L ${Math.max(16, startX - 62)} ${centerY + slotHeight / 2}`}
              />
            </circle>
          </g>
        )}

        {items.map((item, idx) => {
          const x = startX + idx * (slotWidth + gap);
          const isFront = idx === 0;
          const isRear = idx === items.length - 1;
          const isWrong = wrongId !== null && wrongId === item.id;
          const isNewlyEnqueued =
            isEnqueuing && isRear && activeSet.has(item.id);
          const isActive =
            isNewlyEnqueued ||
            (!isEnqueuing && !isDequeuing && activeSet.has(item.id));
          const isVisited = visitedSet.has(item.id);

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
          } else if (isVisited) {
            fill = isLight ? "#ecfdf5" : "#064e3b";
            stroke = "#10b981";
            textFill = isLight ? "#065f46" : "#d1fae5";
          }

          return (
            <g
              key={`${idx}-${String(item.id)}`}
              transform={`translate(${x}, ${centerY})`}
              onClick={() => onNodeClick?.(item.id)}
              className={[
                "transition-transform duration-300",
                onNodeClick ? "cursor-pointer" : "cursor-default",
                isWrong ? "animate-pulse" : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <g
                key={
                  isNewlyEnqueued
                    ? `enq-${idx}-${String(frameKey ?? "")}`
                    : `qitem-${idx}`
                }
                className={isNewlyEnqueued ? "animate-linear-enqueue" : ""}
              >
                <rect
                  width={slotWidth}
                  height={slotHeight}
                  rx={10}
                  fill={fill}
                  stroke={stroke}
                  strokeWidth={isActive || isWrong ? 3 : 2}
                  filter={isActive ? "url(#queue-active-glow)" : undefined}
                  className="transition-all duration-300"
                />
                <text
                  x={slotWidth / 2}
                  y={slotHeight / 2}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill={textFill}
                  fontSize="15"
                  fontWeight="700"
                  className="pointer-events-none font-mono"
                >
                  {String(item.value)}
                </text>
              </g>

              {isFront && (
                <g transform={`translate(${slotWidth / 2}, -22)`}>
                  <text
                    textAnchor="middle"
                    fill={isLight ? "#059669" : "#34d399"}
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
                    stroke={isLight ? "#059669" : "#34d399"}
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
                    stroke={isLight ? "#0284c7" : "#c084fc"}
                    strokeWidth="2"
                  />
                  <text
                    textAnchor="middle"
                    fill={isLight ? "#0369a1" : "#e9d5ff"}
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

        {/* Dequeued item floating exit animation */}
        {isDequeuing && (
          <g
            key={`deq-${String(activeIds[0])}-${String(frameKey ?? "")}`}
            transform={`translate(${startX - slotWidth - gap}, ${centerY})`}
            className="pointer-events-none"
          >
            <g className="animate-linear-dequeue">
              <rect
                width={slotWidth}
                height={slotHeight}
                rx={10}
                fill={isLight ? "#fef3c7" : "#78350f"}
                stroke="#f59e0b"
                strokeWidth={3}
                filter="url(#queue-active-glow)"
              />
              <text
                x={slotWidth / 2}
                y={slotHeight / 2}
                textAnchor="middle"
                dominantBaseline="central"
                fill={isLight ? "#92400e" : "#fef3c7"}
                fontSize="15"
                fontWeight="700"
                className="font-mono"
              >
                {String(activeIds[0])}
              </text>
            </g>
          </g>
        )}
      </svg>
    </div>
  );
};

export default LinearCanvas;
