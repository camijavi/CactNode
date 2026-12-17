interface CactNodePanelProps {
  caption: string;
  mood?: "idle" | "happy" | "hint" | "warning";
}

const MOOD_STYLES: Record<NonNullable<CactNodePanelProps["mood"]>, string> = {
  idle: "border-emerald-500/30 bg-emerald-950/30",
  happy: "border-emerald-400/50 bg-emerald-900/30",
  hint: "border-sky-500/40 bg-sky-950/30",
  warning: "border-amber-500/40 bg-amber-950/30",
};

export function CactNodePanel({ caption, mood = "idle" }: CactNodePanelProps) {
  return (
    <div
      className={`flex items-start gap-3 rounded-xl border p-3.5 ${MOOD_STYLES[mood]}`}
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-xl ring-1 ring-slate-700">
        C
      </div>
      <div className="space-y-1">
        <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">
          CactNode Coach
        </div>
        <p className="text-sm leading-relaxed text-slate-200">{caption}</p>
      </div>
    </div>
  );
}
