import { API_BASE_URL } from "../config";

async function parseResponse(response) {
  const payload = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(payload.error || "La API no respondio correctamente.");
  }

  return payload;
}

export async function fetchLevels() {
  const response = await fetch(`${API_BASE_URL}/api/levels`);
  return parseResponse(response);
}

export async function sendChatMessage({ levelId, message, history }) {
  const response = await fetch(`${API_BASE_URL}/api/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      levelId,
      message,
      history
    })
  });

  return parseResponse(response);
}
