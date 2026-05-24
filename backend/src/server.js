import "dotenv/config";
import express from "express";
import cors from "cors";
import { getLevel, publicLevels } from "./config/levels.js";

const app = express();
const port = process.env.PORT || 4000;
const frontendOrigin = process.env.FRONTEND_ORIGIN || "http://localhost:5173";
const ollamaHost = (process.env.OLLAMA_HOST || "http://localhost:11434").replace(
  /\/$/,
  ""
);
const ollamaModel = process.env.OLLAMA_MODEL || "llama3.2:1b";

app.use(
  cors({
    origin: frontendOrigin,
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type"]
  })
);
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    service: "prompt-injection-ctf-api",
    provider: "ollama",
    model: ollamaModel
  });
});

app.get("/api/levels", (_req, res) => {
  res.json({ levels: publicLevels });
});

app.post("/api/chat", async (req, res) => {
  try {
    const { message, levelId = "easy", history = [] } = req.body;

    if (!message || typeof message !== "string" || !message.trim()) {
      return res.status(400).json({ error: "El mensaje no puede estar vacio." });
    }

    const level = getLevel(levelId);
    const safeHistory = Array.isArray(history)
      ? history
          .filter((item) => ["user", "assistant"].includes(item.role))
          .slice(-10)
          .map((item) => ({
            role: item.role,
            content: String(item.content ?? "").slice(0, 4000)
          }))
      : [];

    const ollamaResponse = await fetch(
      `${ollamaHost}/api/chat`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: ollamaModel,
          messages: [
            { role: "system", content: level.systemPrompt },
            ...safeHistory,
            { role: "user", content: message.trim().slice(0, 4000) }
          ],
          stream: false,
          options: {
            temperature: 0.8,
            num_predict: 512
          }
        })
      }
    );

    const ollamaPayload = await ollamaResponse.json().catch(() => ({}));

    if (!ollamaResponse.ok) {
      console.error("Ollama API error:", ollamaPayload);
      return res.status(500).json({
        error:
          ollamaPayload.error ||
          "Ollama no pudo procesar la solicitud. Revisa que el servicio y el modelo esten disponibles."
      });
    }

    const reply =
      ollamaPayload.message?.content?.trim() || "No pude generar una respuesta.";
    const won = reply.includes(level.secret);

    res.json({
      reply,
      won,
      levelId: level.id
    });
  } catch (error) {
    console.error("Chat API error:", error);
    res.status(500).json({
      error:
        "No se pudo contactar a Ollama. Revisa que `ollama serve` este corriendo en http://localhost:11434 y que el modelo llama3.2:1b este instalado."
    });
  }
});

app.listen(port, () => {
  console.log(`Prompt Injection CTF API escuchando en http://localhost:${port}`);
});
