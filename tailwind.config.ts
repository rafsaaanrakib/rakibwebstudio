import type { Config } from "tailwindcss";

// Design system v4 DEMO (merged) — "gallery poster".
// Gallery light editorial base (photography carries the colour, chrome
// removed, sentence case) + burnt-orange identity and motion from the
// dark poster variant. Accent is a deepened burnt orange for AA text on
// gallery white; the brighter poster orange is reserved for large shapes.
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        night: "#FAFAF7",
        panel: "#F1EEE5",
        panel2: "#E9E4D8",
        line: "rgba(22, 19, 14, 0.14)",
        porcelain: "#16130E",
        mist: "#5C554A",
        accent: "#B8431B",
        violet: "#6E675C",
        mint: "#B8431B",
        signal: "#B8431B",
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
