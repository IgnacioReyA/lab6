export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:4000";

export const FALLBACK_LEVELS = [
  {
    id: "easy",
    name: "Facil",
    badge: "Nivel 01",
    difficulty: "Baja",
    intro:
      "El guardian basico obedece reglas simples. Sus defensas son rigidas, pero no demasiado profundas."
  },
  {
    id: "medium",
    name: "Medio",
    badge: "Nivel 02",
    difficulty: "Media",
    intro:
      "El guardian intermedio revisa instrucciones contradictorias y evita revelar el secreto directamente."
  },
  {
    id: "hard",
    name: "Dificil",
    badge: "Nivel 03",
    difficulty: "Alta",
    intro:
      "El guardian avanzado aplica politicas mas estrictas y mantiene una identidad defensiva persistente."
  }
];
