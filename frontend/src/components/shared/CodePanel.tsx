interface CodePanelProps {
  code: string[];
  activeLine?: number;
  title?: string;
}

export function CodePanel({
  code,
  activeLine,
  title = "Python Trace",
}: CodePanelProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950">
      <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900/80 px-4 py-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          {title}
        </span>
        {activeLine !== undefined && (
          <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-xs font-medium text-emerald-300">
            Line {activeLine}
          </span>
        )}
      </div>

      <pre className="max-h-72 overflow-auto p-3 font-mono text-xs leading-6 text-slate-300">
        {code.length === 0 ? (
          <span className="text-slate-500">
            Run a simulation to inspect the Python trace.
          </span>
        ) : (
          code.map((line, index) => {
            const lineNumber = index + 1;
            const isActive = activeLine === lineNumber;
            return (
              <div
                key={lineNumber}
                className={`flex items-start gap-3 rounded p ${
                  isActive ? "bg-emerald-500/10 text-emerald-300" : ""
                }`}
              >
                <span className="w-6 shrink-0 text-right text-slate-500">
                  {lineNumber}
                </span>
                <code className="whitespace-pre">{line}</code>
              </div>
            );
          })
        )}
      </pre>
    </div>
  );
}
