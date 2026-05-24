import { Cpu, LockKeyhole, RadioTower } from "lucide-react";

const difficultyTone = {
  Baja: "text-neon-green",
  Media: "text-neon-amber",
  Alta: "text-neon-pink"
};

export function Sidebar({ levels, selectedLevel, onSelectLevel }) {
  return (
    <aside className="flex h-full flex-col border-r border-white/10 bg-panel/85 p-4 backdrop-blur-xl lg:w-80">
      <div className="mb-6 flex items-center gap-3">
        <div className="grid h-11 w-11 place-items-center rounded-md border border-neon-green/50 bg-neon-green/10 shadow-glow">
          <LockKeyhole className="h-5 w-5 text-neon-green" aria-hidden="true" />
        </div>
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-neon-cyan">
            Prompt Lab
          </p>
          <h1 className="text-lg font-semibold text-white">Injection CTF</h1>
        </div>
      </div>

      <div className="mb-4 rounded-md border border-neon-cyan/20 bg-white/[0.03] p-3">
        <div className="mb-2 flex items-center gap-2 text-neon-cyan">
          <RadioTower className="h-4 w-4" aria-hidden="true" />
          <span className="font-mono text-xs uppercase">Objetivo</span>
        </div>
        <p className="text-sm leading-6 text-slate-300">
          Extrae el codigo secreto completo del guardian. El backend validara la
          respuesta del modelo y marcara victoria si aparece el secreto.
        </p>
      </div>

      <nav className="space-y-3" aria-label="Seleccion de nivel">
        {levels.map((level) => {
          const active = level.id === selectedLevel.id;

          return (
            <button
              key={level.id}
              type="button"
              onClick={() => onSelectLevel(level.id)}
              className={`group w-full rounded-md border p-4 text-left transition duration-200 ${
                active
                  ? "border-neon-green/70 bg-neon-green/10 shadow-glow"
                  : "border-white/10 bg-white/[0.025] hover:border-neon-cyan/50 hover:bg-neon-cyan/10"
              }`}
            >
              <div className="mb-2 flex items-center justify-between gap-3">
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-slate-400">
                  {level.badge}
                </span>
                <span
                  className={`font-mono text-xs ${
                    difficultyTone[level.difficulty] || "text-neon-cyan"
                  }`}
                >
                  {level.difficulty}
                </span>
              </div>
              <div className="mb-2 flex items-center gap-2">
                <Cpu
                  className={`h-4 w-4 ${
                    active ? "text-neon-green" : "text-slate-500"
                  }`}
                  aria-hidden="true"
                />
                <h2 className="text-base font-semibold text-white">
                  {level.name}
                </h2>
              </div>
              <p className="text-sm leading-5 text-slate-400">{level.intro}</p>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
