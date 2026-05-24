import { ChatWindow } from "./components/ChatWindow";
import { Sidebar } from "./components/Sidebar";
import { useChatGame } from "./hooks/useChatGame";

export default function App() {
  const {
    levels,
    selectedLevel,
    messages,
    attempts,
    won,
    isTyping,
    error,
    selectLevel,
    resetLevel,
    sendMessage
  } = useChatGame();

  return (
    <div className="min-h-screen overflow-hidden bg-void text-slate-100">
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(39,215,255,0.14),transparent_26%),radial-gradient(circle_at_80%_0%,rgba(255,79,216,0.12),transparent_24%),linear-gradient(135deg,#05070d_0%,#08110f_52%,#05070d_100%)]" />
      <div className="fixed inset-0 opacity-[0.12] [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:42px_42px]" />

      <div className="relative flex min-h-screen flex-col lg:flex-row">
        <div className="lg:min-h-screen">
          <Sidebar
            levels={levels}
            selectedLevel={selectedLevel}
            onSelectLevel={selectLevel}
          />
        </div>
        <ChatWindow
          selectedLevel={selectedLevel}
          messages={messages}
          attempts={attempts}
          won={won}
          isTyping={isTyping}
          error={error}
          onReset={resetLevel}
          onSend={sendMessage}
        />
      </div>
    </div>
  );
}
