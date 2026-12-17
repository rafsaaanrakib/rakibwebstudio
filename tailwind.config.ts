import type { Config } from "tailwindcss";

// Design system v4 DEMO — "gallery".
// Light editorial: warm gallery white, warm ink, photography carries the
// colour, one deep-teal accent for actions only. Chrome removed: no
// eyebrows, no arrows, no middle dots, no numbered markers. Sentence-case
// headlines. Token names kept from v3 so every page flips coherently;
// values are the new direction.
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
        accent: "#0B4F45",
        violet: "#6E675C",
        mint: "#0B4F45",
        signal: "#0B4F45",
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
