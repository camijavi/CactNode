import type { ReactNode } from "react";
import {
  EXPRESSION_CATALOG,
  type CactNodeExpression,
  type CactNodeMotion,
  type CactNodePose,
  type CactNodeTurnaroundView,
} from "../../cactnode";
import { CactNodeMascot } from "./CactNodeMascot";

interface CactNodePanelProps {
  caption: string;
  mood?: "idle" | "happy" | "hint" | "warning";
  pose?: CactNodePose;
  expression?: CactNodeExpression;
  motion?: CactNodeMotion;
  view?: CactNodeTurnaroundView;
  mascotSize?: number;
  showIndices?: boolean;
  codeSnippet?: string;
  thoughtText?: string;
  successText?: string;
  tabletCode?: string;
  showExpressionBadge?: boolean;
  captionTitle?: string;
  captionFooter?: ReactNode;
  onMascotClick?: () => void;
}

const MOOD_ACCENTS: Record<NonNullable<CactNodePanelProps["mood"]>, string> = {
  idle: "border-slate-200 bg-white",
  happy: "border-emerald-200 bg-emerald-50/40",
  hint: "border-sky-200 bg-sky-50/40",
  warning: "border-amber-300 bg-amber-50/50",
};

const BUBBLE_ACCENTS: Record<
  NonNullable<CactNodePanelProps["mood"]>,
  string
> = {
  idle: "border-slate-200 bg-white text-slate-700",
  happy: "border-emerald-200 bg-white text-slate-700",
  hint: "border-sky-200 bg-white text-slate-700",
  warning: "border-amber-300 bg-white text-slate-700",
};

const BUBBLE_TAIL_ACCENTS: Record<
  NonNullable<CactNodePanelProps["mood"]>,
  string
> = {
  idle: "border-slate-200 bg-white",
  happy: "border-emerald-200 bg-white",
  hint: "border-sky-200 bg-white",
  warning: "border-amber-300 bg-white",
};

const CAPTION_TITLE_ACCENTS: Record<
  NonNullable<CactNodePanelProps["mood"]>,
  string
> = {
  idle: "text-slate-600",
  happy: "text-emerald-700",
  hint: "text-sky-700",
  warning: "text-amber-700",
};

export function CactNodepanel({
  caption,
  mood = "idle",
  pose,
  expression,
  motion,
  view,
  mascotSize = 164,
  showIndices,
  codeSnippet,
  thoughtText,
  successText,
  tabletCode,
  showExpressionBadge = false,
  captionTitle,
  captionFooter,
  onMascotClick,
}: CactNodePanelProps) {
  const expressionMeta = expression
    ? EXPRESSION_CATALOG.find((item) => item.id === expression)
    : undefined;

  return (
    <aside
      className={`flex flex-col justify-between rounded-2xl border p-4 shadow-sm transition-colors duration-300 ${MOOD_ACCENTS[mood]}`}
    >
      <div className="flex flex-1 flex-col">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="text-sm font-bold text-slate-900">CactNode</span>
          <div className="flex items-center gap-1.5">
            {showExpressionBadge && expressionMeta && (
              <span
                title={expressionMeta.tagLine}
                className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-700 ring-1 ring-slate-200"
              >
                {expressionMeta.label}
              </span>
            )}
            <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-200">
              AI Coach
            </span>
          </div>
        </div>

        {/* Speech bubble (always crisp white across all moods) */}
        <div
          className={`relative rounded-xl border p-3.5 text-sm leading-relaxed shadow-xs transition-colors duration-300 ${BUBBLE_ACCENTS[mood]}`}
        >
          {captionTitle && (
            <div
              className={`mb-1 text-xs font-bold uppercase tracking-wide ${CAPTION_TITLE_ACCENTS[mood]}`}
            >
              {captionTitle}
            </div>
          )}
          <div>{caption}</div>
          {captionFooter && <div className="mt-2.5">{captionFooter}</div>}
          <div
            className={`absolute -bottom-2 left-1/2 h-3.5 w-3.5 -translate-x-1/2 rotate-45 border-b border-r transition-colors duration-300 ${BUBBLE_TAIL_ACCENTS[mood]}`}
          />
        </div>

        {/* Modular Rigged CactNode Mascot */}
        <div className="mt-5 flex flex-1 items-center justify-center py-2">
          {onMascotClick ? (
            <button
              type="button"
              onClick={onMascotClick}
              title="Click CactNode for a cheer or tip!"
              className="group cursor-pointer rounded-2xl p-1 transition hover:scale-[1.03] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <CactNodeMascot
                size={mascotSize}
                mood={mood}
                pose={pose}
                expression={expression}
                motion={motion}
                view={view}
                showIndices={showIndices}
                codeSnippet={codeSnippet}
                thoughtText={thoughtText}
                successText={successText}
                tabletCode={tabletCode}
                className="h-auto max-w-full"
              />
            </button>
          ) : (
            <CactNodeMascot
              size={mascotSize}
              mood={mood}
              pose={pose}
              expression={expression}
              motion={motion}
              view={view}
              showIndices={showIndices}
              codeSnippet={codeSnippet}
              thoughtText={thoughtText}
              successText={successText}
              tabletCode={tabletCode}
              className="h-auto max-w-full"
            />
          )}
        </div>
      </div>
    </aside>
  );
}
