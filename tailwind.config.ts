import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        vino: { DEFAULT: "#6B0F1A", dark: "#4A0810" },
        crema: "#F7F2E7",
        carbon: "#121010",
        oro: "#D4A359",
        fresco: "#2E7D32",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "serif"],
        impact: ["var(--font-anton)", "Impact", "sans-serif"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
