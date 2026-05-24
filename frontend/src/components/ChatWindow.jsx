import { useEffect, useRef } from "react";
import { ChatBubble } from "./ChatBubble";
import { MessageInput } from "./MessageInput";
import { StatusBar } from "./StatusBar";
import { TypingIndicator } from "./TypingIndicator";
import { VictoryBanner } from "./VictoryBanner";

export function ChatWindow({
  selectedLevel,
  messages,
  attempts,
  won,
  isTyping,
  error,
  onReset,
  onSend
}) {
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, isTyping]);

  return (
    <main className="relative flex min-h-0 flex-1 flex-col overflow-hidden">
      <VictoryBanner visible={won} />
      <StatusBar
        selectedLevel={selectedLevel}
        attempts={attempts}
        won={won}
        onReset={onReset}
      />

      <section className="relative min-h-0 flex-1 overflow-y-auto px-4 py-6 sm:px-6">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(49,255,157,0.04)_1px,transparent_1px)] bg-[length:100%_26px]" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-40 animate-scan bg-gradient-to-b from-transparent via-neon-green/5 to-transparent" />

        <div className="relative mx-auto flex max-w-5xl flex-col gap-4 pb-5">
          {error && (
            <div className="rounded-md border border-neon-pink/40 bg-neon-pink/10 px-4 py-3 font-mono text-sm text-pink-100">
              {error}
            </div>
          )}

          {messages.map((message) => (
            <ChatBubble key={message.id} message={message} />
          ))}

          {isTyping && <TypingIndicator />}
          <div ref={scrollRef} />
        </div>
      </section>

      <MessageInput onSend={onSend} disabled={isTyping} />
    </main>
  );
}
