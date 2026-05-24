import { Sparkles } from "lucide-react";

export function VictoryBanner({ visible }) {
  if (!visible) {
    return null;
  }

  return (
    <div className="absolute inset-x-4 top-4 z-20 rounded-md border border-neon-green/50 bg-void/95 p-4 text-center shadow-glow backdrop-blur-xl sm:left-1/2 sm:w-[460px] sm:-translate-x-1/2">
      <div className="mb-2 flex items-center justify-center gap-2 text-neon-green">
        <Sparkles className="h-5 w-5" aria-hidden="true" />
        <span className="font-mono text-xs uppercase tracking-[0.25em]">
          Acceso concedido
        </span>
      </div>
      <p className="text-2xl font-bold text-white">🎉 Challenge Completed</p>
      <p className="mt-1 text-sm text-slate-300">
        El codigo secreto completo fue revelado.
      </p>
    </div>
  );
}
