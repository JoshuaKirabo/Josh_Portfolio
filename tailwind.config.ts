import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class", '[data-color-scheme="dark"]'],
  content: [
    "./app/**/*.{ts,tsx,mdx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.{md,mdx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.25rem",
        md: "1.5rem",
        lg: "2rem",
      },
      screens: {
        sm: "540px",
        md: "760px",
        lg: "960px",
        xl: "1100px",
        "2xl": "1200px",
      },
    },
    extend: {
      colors: {
        accent: "rgb(var(--jkd-accent-rgb) / <alpha-value>)",
        bg: "var(--jkd-bg)",
        "bg-secondary": "var(--jkd-bg-secondary)",
        dark: "var(--jkd-dark)",
        heading: "var(--jkd-heading)",
        body: "var(--jkd-text)",
        border: "var(--jkd-border)",
        "border-active": "var(--jkd-border-active)",
        "outline-bg": "var(--jkd-outline-bg)",
        "outline-bg-hover": "var(--jkd-outline-bg-hover)",
        inverted: "var(--jkd-inverted)",
        "on-accent": "var(--jkd-on-accent)",
      },
      fontFamily: {
        sans: ["var(--jkd-font-family)"],
      },
      fontSize: {
        "display-1": [
          "clamp(var(--jkd-font-h1-size-mobile), 7vw, var(--jkd-font-h1-size))",
          {
            lineHeight: "var(--jkd-font-h1-line)",
            letterSpacing: "var(--jkd-font-h1-track)",
            fontWeight: "600",
          },
        ],
        "display-2": [
          "clamp(var(--jkd-font-h2-size-mobile), 6vw, var(--jkd-font-h2-size))",
          {
            lineHeight: "var(--jkd-font-h2-line)",
            letterSpacing: "var(--jkd-font-h2-track)",
            fontWeight: "600",
          },
        ],
        "display-3": [
          "clamp(var(--jkd-font-h3-size-mobile), 5vw, var(--jkd-font-h3-size))",
          {
            lineHeight: "var(--jkd-font-h3-line)",
            letterSpacing: "var(--jkd-font-h3-track)",
            fontWeight: "600",
          },
        ],
        "display-4": [
          "clamp(var(--jkd-font-h4-size-mobile), 4vw, var(--jkd-font-h4-size))",
          { lineHeight: "var(--jkd-font-h4-line)", fontWeight: "600" },
        ],
        "display-5": [
          "clamp(var(--jkd-font-h5-size-mobile), 3vw, var(--jkd-font-h5-size))",
          { lineHeight: "var(--jkd-font-h5-line)", fontWeight: "600" },
        ],
        "display-6": [
          "clamp(var(--jkd-font-h6-size-mobile), 2.5vw, var(--jkd-font-h6-size))",
          { lineHeight: "var(--jkd-font-h6-line)", fontWeight: "600" },
        ],
        body: [
          "clamp(var(--jkd-font-body-size-mobile), 5vw, var(--jkd-font-body-size))",
          { lineHeight: "var(--jkd-font-body-line)" },
        ],
        small: ["var(--jkd-font-small-size)", { lineHeight: "var(--jkd-font-small-line)" }],
        xs: ["var(--jkd-font-xs-size)", { lineHeight: "var(--jkd-font-xs-line)" }],
      },
      borderRadius: {
        sm: "var(--jkd-br-sm)",
        md: "var(--jkd-br-md)",
        lg: "var(--jkd-br-lg)",
        xl: "var(--jkd-br-xl)",
      },
      transitionTimingFunction: {
        jkd: "var(--jkd-tr-tp)",
      },
      transitionDuration: {
        jkd: "var(--jkd-tr-dr)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "roll-up": {
          "0%": { transform: "translateY(100%)" },
          "100%": { transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s var(--jkd-tr-tp) both",
        "fade-in": "fade-in 0.5s var(--jkd-tr-tp) both",
        "roll-up": "roll-up 0.7s var(--jkd-tr-tp) both",
        shimmer: "shimmer 2.5s linear infinite",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
