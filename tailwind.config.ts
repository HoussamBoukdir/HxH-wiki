import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        base: {
          DEFAULT: "#090B0D",
          surface: "#12151A",
          elevated: "#181C22",
          border: "#22262E",
        },
        hunter: {
          DEFAULT: "#1F8A5F",
          light: "#2FBE84",
          dark: "#12523A",
        },
        license: {
          DEFAULT: "#D4AF37",
          light: "#F0CC5A",
        },
        aura: {
          DEFAULT: "#8B5CF6",
        },
        spider: {
          DEFAULT: "#C0392B",
        },
        ink: {
          DEFAULT: "#ECEAE3",
          muted: "#9AA0A8",
          faint: "#5B6169",
        },
        nen: {
          enhancer: "#E0473A",
          transmuter: "#B14FE0",
          conjurer: "#3C8FD0",
          manipulator: "#35B37E",
          emitter: "#E0972C",
          specialist: "#D63C8C",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "aura-radial":
          "radial-gradient(circle at center, var(--tw-gradient-from), transparent 70%)",
        "hexes":
          "linear-gradient(30deg, #ffffff08 12%, transparent 12.5%, transparent 87%, #ffffff08 87.5%, #ffffff08), linear-gradient(150deg, #ffffff08 12%, transparent 12.5%, transparent 87%, #ffffff08 87.5%, #ffffff08), linear-gradient(30deg, #ffffff08 12%, transparent 12.5%, transparent 87%, #ffffff08 87.5%, #ffffff08), linear-gradient(150deg, #ffffff08 12%, transparent 12.5%, transparent 87%, #ffffff08 87.5%, #ffffff08)",
      },
      boxShadow: {
        card: "0 4px 24px -8px rgba(0,0,0,0.6)",
        glow: "0 0 32px -4px var(--tw-shadow-color)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "pulse-slow": {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out forwards",
        shimmer: "shimmer 2.5s linear infinite",
        "pulse-slow": "pulse-slow 3s ease-in-out infinite",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};

export default config;
