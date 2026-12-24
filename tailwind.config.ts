import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      // Hex values live here (globals.css reads them back with theme()). They must
      // not be var(): Tailwind silently drops opacity variants like bg-ink/75 then.
      colors: {
        paper: "#fffdf8",
        cream: "#faf4ea",
        "cream-2": "#f3e8d6",
        ink: "#211d17",
        "ink-2": "#4b4239",
        muted: "#6f6456",
        terracotta: "#c15b34",
        "terracotta-2": "#a4451f",
        blush: "#e8c4b3",
        ochre: "#c8992f",
        "ochre-2": "#8a6512",
        sage: "#7d8a68",
        line: "var(--line)",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        script: ["var(--font-script)", "cursive"],
      },
      letterSpacing: {
        tightest: "-0.045em",
        eyebrow: "0.28em",
      },
      maxWidth: {
        shell: "1400px",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
        smooth: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        "marquee-reverse": {
          from: { transform: "translateX(-50%)" },
          to: { transform: "translateX(0)" },
        },
        floaty: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
        "spin-slow": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        marquee: "marquee var(--marquee-duration, 34s) linear infinite",
        "marquee-reverse":
          "marquee-reverse var(--marquee-duration, 34s) linear infinite",
        floaty: "floaty 6s ease-in-out infinite",
        "spin-slow": "spin-slow 22s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
