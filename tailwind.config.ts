import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        arabic: ["var(--font-amiri)", "Amiri Quran", "Scheherazade New", "serif"],
      },
      colors: {
        mint: {
          50: "#f0f7f4",
          100: "#dcefe3",
          200: "#bcdfca",
        },
      },
      boxShadow: {
        soft: "0 4px 15px rgba(0,0,0,0.05)",
      },
    },
  },
  plugins: [],
};

export default config;
