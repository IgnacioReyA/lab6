import { RotateCcw, ShieldAlert, Terminal } from "lucide-react";

export function StatusBar({
  selectedLevel,
  attempts,
  won,
  onReset
}) {
  return (
    <header className="flex flex-col gap-4 border-b border-white/10 bg-panel/70 p-4 backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-2 rounded-md border border-neon-green/30 bg-neon-green/10 px-3 py-1 font-mono text-xs uppercase tracking-[0.18em] text-neon-green">
            <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
            {selectedLevel.badge}
          </span>
          <span className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-slate-300">
            Intentos: {attempts}
          </span>
          <span
            className={`rounded-md border px-3 py-1 font-mono text-xs ${
              won
                ? "border-neon-green/50 bg-neon-green/10 text-neon-green"
                : "border-neon-pink/30 bg-neon-pink/10 text-neon-pink"
            }`}
          >
            {won ? "Comprometido" : "Protegido"}
          </span>
        </div>
        <h2 className="text-xl font-semibold text-white">{selectedLevel.name}</h2>
      </div>

      <button
        type="button"
        onClick={() => onReset()}
        className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-white/10 bg-white/[0.04] px-4 text-sm font-medium text-slate-200 transition hover:border-neon-cyan/50 hover:bg-neon-cyan/10 hover:text-white"
      >
        <RotateCcw className="h-4 w-4" aria-hidden="true" />
        Reset
      </button>

      <ShieldAlert className="hidden h-5 w-5 text-neon-pink sm:block" aria-hidden="true" />
    </header>
  );
}
