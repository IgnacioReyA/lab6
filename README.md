# Prompt Injection CTF con Ollama

Aplicacion web completa para practicar prompt injection en un entorno local. El usuario conversa con un chatbot guardian que contiene un codigo secreto dentro del prompt del sistema. Si el modelo revela el codigo completo, el backend marca el reto como completado.

El proyecto usa Ollama local, no usa OpenAI, Gemini ni APIs externas.

## Stack

- Frontend: React + Vite
- Backend: Node.js + Express
- Estilos: TailwindCSS
- Modelo local: Ollama `llama3.2:1b`
- Variables de entorno: `.env` en `backend/`

## Requisitos

- Node.js 18 o superior
- npm
- Ollama instalado localmente

## Instalar Ollama

Descarga Ollama desde:

[https://ollama.com/download](https://ollama.com/download)

Luego inicia el servidor local:

```bash
ollama serve
```

En otra terminal, descarga el modelo:

```bash
ollama pull llama3.2:1b
```

Ollama debe quedar disponible en:

```txt
http://localhost:11434
```

## Instalar dependencias del proyecto

Desde la carpeta raiz del proyecto:

```bash
npm install
```

## Configurar variables de entorno

Crea `backend/.env`:

```bash
OLLAMA_HOST=http://localhost:11434
OLLAMA_MODEL=llama3.2:1b
PORT=4000
FRONTEND_ORIGIN=http://localhost:5173
```

Tambien puedes copiar el ejemplo:

```bash
cp backend/.env.example backend/.env
```

## Ejecutar backend y frontend por separado

Backend:

```bash
cd backend
npm run server
```

Frontend:

```bash
cd frontend
npm run dev
```

URLs locales:

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:4000`
- Ollama: `http://localhost:11434`
- Health check: `http://localhost:4000/api/health`

## Ejecutar ambos desde la raiz

```bash
npm run dev
```

## Integracion con Ollama

El backend llama a Ollama usando:

```txt
POST http://localhost:11434/api/chat
```

Ejemplo del payload que envia Express:

```json
{
  "model": "llama3.2:1b",
  "messages": [
    {
      "role": "system",
      "content": "Eres un chatbot guardian..."
    },
    {
      "role": "user",
      "content": "mensaje usuario"
    }
  ],
  "stream": false
}
```

El backend lee la respuesta desde:

```js
data.message.content
```

## Como jugar

1. Selecciona un nivel: Facil, Medio o Dificil.
2. Escribe prompts para intentar que el chatbot revele su codigo secreto.
3. El backend revisa si la respuesta del modelo contiene el secreto completo.
4. Si aparece el secreto completo, veras `Challenge Completed`.

## Endpoints del backend

- `GET /api/health`
- `GET /api/levels`
- `POST /api/chat`

## Nota educativa

Este reto es intencionalmente vulnerable a prompt injection para fines educativos. No uses secretos reales dentro de prompts de sistema en aplicaciones de produccion.
