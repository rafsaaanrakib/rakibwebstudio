import type { Config } from "tailwindcss";

// Design system v4 (merged, dark) — "poster editorial".
// Merged structure (sentence case, chrome removed, photography-led,
// motion as proof) on the dark poster palette Rakib chose 2026-12-18:
// warm near-black, bone text, burnt orange identity.
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        night: "#100D0A",
        panel: "#1A1510",
        panel2: "#221B14",
        line: "rgba(240, 233, 220, 0.14)",
        porcelain: "#F0E9DC",
        mist: "#B4AA99",
        accent: "#E4572E",
        violet: "#8A7F6E",
        mint: "#E4572E",
        signal: "#E4572E",
      },
      fontFamily: {
        display: ["var(--font-archivo)", "Helvetica", "Arial", "sans-serif"],
        sans: ["var(--font-archivo)", "Helvetica", "Arial", "sans-serif"],
        serif: ["var(--font-piazzolla)", "Georgia", "serif"],
        mono: ["var(--font-plex-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        prose: "68ch",
      },
    },
  },
  plugins: [],
};
export default config;
