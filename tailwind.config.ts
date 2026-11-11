import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: "#080B10",
          secondary: "#0D1118",
          card: "#111720",
        },
        text: {
          primary: "#F5F5F5",
          secondary: "#9299A5",
        },
        accent: {
          gold: "#F5B82E",
          "gold-hover": "#E5A820",
          "gold-muted": "rgba(245, 184, 46, 0.15)",
        },
        border: {
          subtle: "rgba(255, 255, 255, 0.10)",
          gold: "rgba(245, 184, 46, 0.35)",
        },
      },
      fontFamily: {
        heading: ["var(--font-heading)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        marquee: "marquee 35s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
