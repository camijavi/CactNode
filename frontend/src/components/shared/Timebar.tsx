interface TimerBarProps {
  timeLeft: number;
  timeLimit: number;
}

export function TimeBar({ timeLeft, timeLimit }: TimerBarProps) {
  const ratio =
    timeLimit > 0 ? Math.max(0, Math.min(1, timeLeft / timeLimit)) : 0;
  const percentage = Math.round(ratio * 100);

  const barColor =
    ratio > 0.5
      ? "bg-emerald-500"
      : ratio > 0.25
        ? "bg-amber-500"
        : "bg-rose-500";

  return (
    <div className="space-y-1 5">
      <div className="flex items-center justify-between text-xs font-semibold">
        <span className="text-slate-400">Time Remaining</span>
        <span className={ratio <= 0.25 ? "text-rose-400" : "text-slate-200"}>
          {timeLeft}s
        </span>
      </div>
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
        <div
          className={`h-full transition-all duration-300 ${barColor}`}
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
}
