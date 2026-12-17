import type { NodeId } from "../../types/ds";

interface SequenceTrayProps {
  selectedSequence: NodeId[];
  expectedLength: number;
}

export function SequenceTray({
  selectedSequence,
  expectedLength,
}: SequenceTrayProps) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
      <div className="mb-2 flex items-center justify-between text-xs font-semibold text-slate-400">
        <span>Your Sequence</span>
        <span>
          {selectedSequence.length} / {expectedLength}
        </span>
      </div>
      <div className="flex min-h-10 flex-wrap items-center gap-2">
        {selectedSequence.length === 0 ? (
          <span className="text-xs text-slate-500">
            Click nodes in order to build the sequence...
          </span>
        ) : (
          selectedSequence.map((id, idx) => (
            <span
              key={`${String(id)}-${idx}`}
              className="inline-flex items-center gap-1 rounded-lg border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-1 text-xs font-semibold text-emerald-200"
            >
              <span className="text-[10px] text-emerald-400">#{idx + 1}</span>
              <span>{String(id)}</span>
            </span>
          ))
        )}
      </div>
    </div>
  );
}
