import { Pause, Play, RotateCcw, SkipBack, SkipForward } from "lucide-react";
import type { PlaybackSpeed } from "../../hooks/useSimulatorPlayer";

interface PlaybackControlsProps {
  isPlaying: boolean;
  currentFrameIdx: number;
  totalFrames: number;
  speed: PlaybackSpeed;
  onTogglePlay: () => void;
  onStepBackward: () => void;
  onStepForward: () => void;
  onReset: () => void;
  onSpeedChange: (speed: PlaybackSpeed) => void;
}

const SPEEDS: PlaybackSpeed[] = [0.5, 1, 1.5, 2, 3];

export function PlaybackControls({
  isPlaying,
  currentFrameIdx,
  totalFrames,
  speed,
  onTogglePlay,
  onStepBackward,
  onStepForward,
  onReset,
  onSpeedChange,
}: PlaybackControlsProps) {
  const disable = totalFrames === 0;

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-900/80 px-4 py-3">
      <div className="flex items-center gap-2">
        <button
          className="rounded-lg border border-slate-700 bg-slate-800 p-2 text-slate-200 transition hover:bg-slate-700 disabled:opacity-40"
          type="button"
          onClick={onReset}
          disabled={disable}
          title="Reset"
        >
          <RotateCcw className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={onStepBackward}
          disabled={disable || currentFrameIdx <= 0}
          title="Step Backward"
          className="rounded-lg border border-slate-700 bg-slate-800 p-2 text-slate-200 transition hover:bg-slate-700 disabled:opacity-40"
        >
          <SkipBack className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={onTogglePlay}
          disabled={disable}
          className=""
        >
          {isPlaying ? (
            <Pause className="h-4 w-4" />
          ) : (
            <Play className="h-3 w-4" />
          )}
        </button>

        <button
          type="button"
          onClick={onStepForward}
          disabled={disable || currentFrameIdx >= totalFrames - 1}
          title="Step Forward"
          className="rounded-lg border border-slate-700 bg-slate-800 p-2 text-slate-200 transition hover:bg-slate-700 disabled:opacity-40"
        >
          <SkipForward className="h-4 w-4" />
        </button>
      </div>

      <div className="flex items-center gap-3">
        <span className="text-xs font-medium text-slate-400">
          Step {totalFrames === 0 ? 0 : currentFrameIdx + 1} / {totalFrames}
        </span>
        <div className="flex items-center gap-1 rounded-lg border border-slate-800 bg-slate-950 p-1">
          {SPEEDS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => onSpeedChange(s)}
              className={`rounded-md px-2 py-1 text-xs font-semibold transition ${
                speed === s
                  ? "bg-emerald-500/20 text-emerald-300"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              {s}x
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
