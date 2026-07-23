import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Core brand palette — deep dark base, off-white, psychedelic accents
        void: "#0a0a0b",
        pitch: "#050506",
        ash: "#1a1a1d",
        smoke: "#2a2a2f",
        bone: "#e8e8e6",
        fog: "#8a8a90",
        // Label accent — recolors with the VYPR/VYNM toggle (see globals.css)
        accent: "rgb(var(--accent) / <alpha-value>)",
        // Psychedelic / eerie accents
        ultra: "#a855f7", // ultraviolet — psychedelic pop
        acid: "#7cff5a", // acid green — secondary pop
        blood: "#8b1a1a", // muted blood red
        cyan: "#22d3ee", // signal cyan (chromatic aberration ghost)
      },
      fontFamily: {
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        brand: "0.35em",
      },
      keyframes: {
        flicker: {
          "0%, 19%, 21%, 23%, 25%, 54%, 56%, 100%": { opacity: "1" },
          "20%, 22%, 24%, 55%": { opacity: "0.35" },
        },
        "glitch-shift": {
          "0%, 100%": { transform: "translate(0)" },
          "20%": { transform: "translate(-2px, 1px)" },
          "40%": { transform: "translate(2px, -1px)" },
          "60%": { transform: "translate(-1px, -1px)" },
          "80%": { transform: "translate(1px, 1px)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "marquee-reverse": {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "1" },
        },
        drift: {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "33%": { transform: "translate(3%, -4%) scale(1.05)" },
          "66%": { transform: "translate(-4%, 3%) scale(0.97)" },
        },
      },
      animation: {
        flicker: "flicker 4s linear infinite",
        "glitch-shift": "glitch-shift 0.4s steps(2) infinite",
        marquee: "marquee 28s linear infinite",
        "marquee-reverse": "marquee-reverse 36s linear infinite",
        "pulse-glow": "pulse-glow 3s ease-in-out infinite",
        drift: "drift 24s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
