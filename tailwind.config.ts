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
        bg: "#FAFAF8",
        surface: "#FFFFFF",
        border: "#E8E6E1",
        ink: "#1A1917",
        ink2: "#6B6962",
        ink3: "#A8A49C",
        brand: {
          50: "#EFFEF8",
          100: "#C9FDE8",
          200: "#95FAD3",
          300: "#57EFBA",
          400: "#22D99E",
          500: "#0ABF86",
          600: "#039B6D",
          700: "#077B59",
          800: "#0A6148",
          900: "#0B503D",
        },
        severity: {
          critical: "#DC2626",
          high: "#EA580C",
          medium: "#D97706",
          low: "#2563EB",
          info: "#6B7280",
        },
        grade: {
          a: "#16A34A",
          b: "#65A30D",
          c: "#D97706",
          d: "#EA580C",
          f: "#DC2626",
        },
        category: {
          secret: "#7C3AED",
          dependency: "#2563EB",
          sast: "#DB2777",
          iac: "#0891B2",
          config: "#6B7280",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
        serif: ["var(--font-instrument)", "serif"],
      },
      fontSize: {
        hero: ["80px", { lineHeight: "1", letterSpacing: "-0.02em" }],
      },
      animation: {
        "pulse-critical": "pulse-critical 2s ease-in-out infinite",
      },
      keyframes: {
        "pulse-critical": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.6" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
