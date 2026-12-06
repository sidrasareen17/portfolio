import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: "#040508",
          900: "#080B12",
          850: "#0D111B",
          800: "#141927",
        },
        lime: {
          electric: "#C8FF00",
          soft: "#DAFF52",
          muted: "#95BF00",
        },
        violet: {
          pulse: "#8B5CF6",
          soft: "#A78BFA",
          deep: "#4C1D95",
        },
        cyan: {
          telemetry: "#22D3EE",
        },
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
        sans: ["var(--font-plus-jakarta)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(to right, rgba(255,255,255,0.032) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.032) 1px, transparent 1px)",
        "radial-lime":
          "radial-gradient(circle at center, rgba(200, 255, 0, 0.14) 0%, rgba(200, 255, 0, 0) 68%)",
        "radial-violet":
          "radial-gradient(circle at center, rgba(139, 92, 246, 0.17) 0%, rgba(139, 92, 246, 0) 68%)",
      },
      boxShadow: {
        "lime-glow": "0 0 38px -8px rgba(200, 255, 0, 0.42)",
        "violet-glow": "0 0 42px -10px rgba(139, 92, 246, 0.4)",
        "glass-card": "0 20px 56px -20px rgba(0, 0, 0, 0.85)",
      },
      animation: {
        shimmer: "shimmer 2.6s linear infinite",
      },
      keyframes: {
        shimmer: {
          "0%": { transform: "translateX(-120%) skewX(-18deg)" },
          "100%": { transform: "translateX(220%) skewX(-18deg)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
