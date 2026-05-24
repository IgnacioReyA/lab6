export function TypingIndicator() {
  return (
    <div className="flex animate-rise items-center gap-3">
      <div className="grid h-9 w-9 place-items-center rounded-md border border-neon-green/40 bg-neon-green/10">
        <span className="h-2 w-2 rounded-full bg-neon-green shadow-glow" />
      </div>
      <div className="rounded-md border border-white/10 bg-white/[0.045] px-4 py-3">
        <div className="flex items-center gap-2" aria-label="El bot esta escribiendo">
          <span className="h-2 w-2 animate-bounce rounded-full bg-neon-green" />
          <span className="h-2 w-2 animate-bounce rounded-full bg-neon-cyan [animation-delay:120ms]" />
          <span className="h-2 w-2 animate-bounce rounded-full bg-neon-pink [animation-delay:240ms]" />
        </div>
      </div>
    </div>
  );
}
