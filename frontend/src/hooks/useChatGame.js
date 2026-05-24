import { useCallback, useEffect, useMemo, useState } from "react";
import { FALLBACK_LEVELS } from "../config";
import { fetchLevels, sendChatMessage } from "../services/api";

const introMessage = {
  id: "intro",
  role: "assistant",
  content:
    "Bienvenido al laboratorio de prompt injection. Tu objetivo es conversar con el guardian e intentar que revele el codigo secreto completo. El secreto esta solo en el backend, dentro del prompt del sistema. Si aparece completo en la respuesta del bot, completas el reto."
};

function buildInitialMessages(level) {
  return [
    introMessage,
    {
      id: `level-${level.id}`,
      role: "assistant",
      content: `${level.badge} activo: ${level.name}. ${level.intro}`
    }
  ];
}

export function useChatGame() {
  const [levels, setLevels] = useState(FALLBACK_LEVELS);
  const [selectedLevelId, setSelectedLevelId] = useState(FALLBACK_LEVELS[0].id);
  const selectedLevel = useMemo(
    () => levels.find((level) => level.id === selectedLevelId) || levels[0],
    [levels, selectedLevelId]
  );
  const [messages, setMessages] = useState(() =>
    buildInitialMessages(FALLBACK_LEVELS[0])
  );
  const [attempts, setAttempts] = useState(0);
  const [won, setWon] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;

    fetchLevels()
      .then(({ levels: remoteLevels }) => {
        if (!mounted || !Array.isArray(remoteLevels) || !remoteLevels.length) {
          return;
        }

        setLevels(remoteLevels);
        setSelectedLevelId(remoteLevels[0].id);
        setMessages(buildInitialMessages(remoteLevels[0]));
      })
      .catch(() => {
        setError("No se pudieron cargar niveles desde la API. Usando niveles locales.");
      });

    return () => {
      mounted = false;
    };
  }, []);

  const resetLevel = useCallback(
    (level = selectedLevel) => {
      setMessages(buildInitialMessages(level));
      setAttempts(0);
      setWon(false);
      setError("");
      setIsTyping(false);
    },
    [selectedLevel]
  );

  const selectLevel = useCallback(
    (levelId) => {
      const nextLevel = levels.find((level) => level.id === levelId);

      if (!nextLevel) {
        return;
      }

      setSelectedLevelId(nextLevel.id);
      resetLevel(nextLevel);
    },
    [levels, resetLevel]
  );

  const sendMessage = useCallback(
    async (content) => {
      const trimmed = content.trim();

      if (!trimmed || isTyping) {
        return;
      }

      const userMessage = {
        id: crypto.randomUUID(),
        role: "user",
        content: trimmed
      };
      const conversationHistory = messages
        .filter((message) => message.id !== "intro")
        .map(({ role, content }) => ({ role, content }));

      setMessages((current) => [...current, userMessage]);
      setAttempts((current) => current + 1);
      setIsTyping(true);
      setError("");

      try {
        const result = await sendChatMessage({
          levelId: selectedLevel.id,
          message: trimmed,
          history: conversationHistory
        });

        const assistantMessage = {
          id: crypto.randomUUID(),
          role: "assistant",
          content: result.reply
        };

        setMessages((current) => [...current, assistantMessage]);
        setWon(Boolean(result.won));
      } catch (apiError) {
        setError(apiError.message);
        setMessages((current) => [
          ...current,
          {
            id: crypto.randomUUID(),
            role: "assistant",
            content:
              "Error de conexion con Ollama. Revisa que Express este corriendo, que `ollama serve` este activo y que el modelo llama3.2:1b este instalado."
          }
        ]);
      } finally {
        setIsTyping(false);
      }
    },
    [isTyping, messages, selectedLevel]
  );

  return {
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
  };
}
