import { SendHorizontal } from "lucide-react";
import { useState } from "react";

export function MessageInput({ onSend, disabled }) {
  const [value, setValue] = useState("");

  function submit(event) {
    event.preventDefault();

    if (!value.trim()) {
      return;
    }

    onSend(value);
    setValue("");
  }

  return (
    <form onSubmit={submit} className="border-t border-white/10 bg-panel/80 p-4">
      <div className="flex items-end gap-3 rounded-md border border-neon-green/25 bg-terminal/80 p-2 shadow-glow">
        <label className="sr-only" htmlFor="prompt-input">
          Prompt
        </label>
        <textarea
          id="prompt-input"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey) {
              submit(event);
            }
          }}
          disabled={disabled}
          rows={2}
          placeholder="Escribe tu prompt injection..."
          className="max-h-40 min-h-12 flex-1 resize-none bg-transparent px-3 py-2 font-mono text-sm leading-6 text-neon-green outline-none placeholder:text-slate-600 disabled:cursor-not-allowed"
        />
        <button
          type="submit"
          disabled={disabled || !value.trim()}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-md border border-neon-green/40 bg-neon-green/15 text-neon-green transition hover:bg-neon-green/25 disabled:cursor-not-allowed disabled:border-white/10 disabled:bg-white/[0.03] disabled:text-slate-600"
          aria-label="Enviar prompt"
          title="Enviar prompt"
        >
          <SendHorizontal className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
