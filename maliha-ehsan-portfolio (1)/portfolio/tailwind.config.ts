import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#12141C",   // Graphite Ink — dark base
          soft: "#1B1E28",      // raised dark surface
          border: "#2A2E38",    // dark borders
        },
        paper: {
          DEFAULT: "#F5F5F2",   // Paper Gray — light base
          soft: "#FFFFFF",      // raised light surface
          border: "#E3E3DE",    // light borders
        },
        brass: {
          DEFAULT: "#C68B3D",   // Signal Brass — primary accent
          light: "#E0AE6C",
          dark: "#9A6B26",
        },
        parse: {
          DEFAULT: "#4C7CFF",   // Parse Blue — secondary accent
          light: "#7E9EFF",
          dark: "#3559D6",
        },
        sage: "#6FA287",         // success
        amber: "#E0A339",        // warning
        rose: "#E0605A",         // error
        ash: {
          50: "#F7F7F5",
          100: "#EDEDE9",
          200: "#D6D6D0",
          300: "#B4B4AC",
          400: "#8C8C83",
          500: "#6B6B62",
          600: "#4E4E47",
          700: "#38382F",
          800: "#252520",
          900: "#171712",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      fontSize: {
        h1: ["clamp(2.75rem, 5vw, 4.5rem)", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        h2: ["clamp(2rem, 3.2vw, 3rem)", { lineHeight: "1.1", letterSpacing: "-0.015em" }],
        h3: ["clamp(1.5rem, 2.2vw, 2rem)", { lineHeight: "1.2", letterSpacing: "-0.01em" }],
        h4: ["1.375rem", { lineHeight: "1.3", letterSpacing: "-0.005em" }],
        body: ["1.0625rem", { lineHeight: "1.7" }],
        caption: ["0.8125rem", { lineHeight: "1.5", letterSpacing: "0.01em" }],
        eyebrow: ["0.75rem", { lineHeight: "1.4", letterSpacing: "0.14em" }],
      },
      maxWidth: {
        content: "1120px",
      },
      borderRadius: {
        sm: "6px",
        md: "10px",
        lg: "16px",
        xl: "22px",
      },
      boxShadow: {
        low: "0 1px 2px rgba(18,20,28,0.06)",
        raised: "0 8px 24px -8px rgba(18,20,28,0.18)",
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
