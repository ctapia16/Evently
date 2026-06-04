import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        lagoon: "#00b8b8",
        aqua: "#67e8f9",
        emerald: "#10b981",
        ocean: "#0369a1",
        coral: "#fb7185",
        ink: "#0f172a",
      },
      boxShadow: {
        glow: "0 18px 80px rgba(14, 165, 233, 0.25)",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
