/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        mono: ["JetBrains Mono", "SFMono-Regular", "Consolas", "monospace"],
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      colors: {
        void: "#05070d",
        panel: "#0b1020",
        terminal: "#07140f",
        neon: {
          green: "#31ff9d",
          cyan: "#27d7ff",
          pink: "#ff4fd8",
          amber: "#facc15"
        }
      },
      boxShadow: {
        glow: "0 0 35px rgba(49, 255, 157, 0.22)",
        cyan: "0 0 28px rgba(39, 215, 255, 0.18)"
      },
      keyframes: {
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" }
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.75" },
          "50%": { opacity: "1" }
        },
        rise: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        }
      },
      animation: {
        scan: "scan 7s linear infinite",
        pulseGlow: "pulseGlow 2.4s ease-in-out infinite",
        rise: "rise 180ms ease-out"
      }
    }
  },
  plugins: []
};
