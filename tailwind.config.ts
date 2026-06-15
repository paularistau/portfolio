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
        brand: {
          50:  "#f0f4ff",
          100: "#e0eaff",
          200: "#c7d7fe",
          300: "#a5bbfc",
          400: "#8094f8",
          500: "#6470f1",
          600: "#4f52e5",
          700: "#4141ca",
          800: "#3636a3",
          900: "#313381",
          950: "#1e1d4c",
        },
        surface: {
          DEFAULT: "#0f1117",
          card:    "#161b27",
          muted:   "#1e2535",
          border:  "#2a3347",
        },
        ink: {
          DEFAULT: "#f1f5f9",
          muted:   "#94a3b8",
          faint:   "#475569",
        },
        success: "#22c55e",
        warning: "#f59e0b",
        danger:  "#ef4444",
        info:    "#38bdf8",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      borderRadius: {
        sm:  "0.375rem",
        md:  "0.625rem",
        lg:  "0.875rem",
        xl:  "1.25rem",
        "2xl": "1.75rem",
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out both",
        "slide-up": "slideUp 0.6s cubic-bezier(0.22,1,0.36,1) both",
      },
      keyframes: {
        fadeIn:  { from: { opacity: "0" }, to: { opacity: "1" } },
        slideUp: { from: { opacity: "0", transform: "translateY(24px)" }, to: { opacity: "1", transform: "translateY(0)" } },
      },
    },
  },
  plugins: [],
};

export default config;
