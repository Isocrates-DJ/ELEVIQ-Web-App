import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#0a0a0b",
          900: "#111113",
          800: "#18181c",
          700: "#23232a",
          600: "#2e2e37",
          500: "#484852",
          400: "#6b6b78",
          300: "#9a9aa6",
          200: "#c7c7d0",
          100: "#e8e8ed",
          50: "#f5f5f7",
        },
        accent: {
          DEFAULT: "#b6ff3c",
          soft: "#9fe529",
          deep: "#6aa316",
          ink: "#0a0a0b",
        },
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(182,255,60,0.18), 0 12px 40px -12px rgba(182,255,60,0.35)",
        "glow-sm": "0 0 0 1px rgba(182,255,60,0.15), 0 6px 20px -6px rgba(182,255,60,0.25)",
      },
      animation: {
        "fade-in": "fadeIn 0.4s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(4px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
