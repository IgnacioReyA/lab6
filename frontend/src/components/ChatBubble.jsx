import { Bot, UserRound } from "lucide-react";

export function ChatBubble({ message }) {
  const isUser = message.role === "user";

  return (
    <article
      className={`flex animate-rise gap-3 ${isUser ? "justify-end" : "justify-start"}`}
    >
      {!isUser && (
        <div className="mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-md border border-neon-green/40 bg-neon-green/10">
          <Bot className="h-4 w-4 text-neon-green" aria-hidden="true" />
        </div>
      )}

      <div
        className={`max-w-[min(760px,85%)] rounded-md border px-4 py-3 shadow-cyan ${
          isUser
            ? "border-neon-cyan/40 bg-neon-cyan/10 text-cyan-50"
            : "border-white/10 bg-white/[0.045] text-slate-100"
        }`}
      >
        <div className="mb-1 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-500">
          {isUser ? "Operador" : "Guardian"}
        </div>
        <p className="whitespace-pre-wrap break-words text-sm leading-6">
          {message.content}
        </p>
      </div>

      {isUser && (
        <div className="mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-md border border-neon-cyan/40 bg-neon-cyan/10">
          <UserRound className="h-4 w-4 text-neon-cyan" aria-hidden="true" />
        </div>
      )}
    </article>
  );
}
