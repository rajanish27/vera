import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        fraunces: ["var(--font-fraunces)", "serif"],
        inter: ["var(--font-inter)", "sans-serif"],
      },
      colors: {
        bg: "var(--bg)",
        "bg-secondary": "var(--bg-secondary)",
        "bg-card": "var(--bg-card)",
        "bg-card-hover": "var(--bg-card-hover)",
        border: "var(--border)",
        "border-strong": "var(--border-strong)",
        text: "var(--text)",
        "text-secondary": "var(--text-secondary)",
        "text-tertiary": "var(--text-tertiary)",
        teal: "var(--teal)",
        "teal-light": "var(--teal-light)",
        "teal-mid": "var(--teal-mid)",
        "teal-border": "var(--teal-border)",
        "teal-hover": "var(--teal-hover)",
      },
      boxShadow: {
        sm: "var(--shadow-sm)",
        md: "var(--shadow-md)",
        lg: "var(--shadow-lg)",
      },
      fontSize: {
        display: "clamp(40px, 6vw, 80px)",
        h2: "clamp(28px, 4vw, 48px)",
        body: "15px",
        small: "13px",
      },
      letterSpacing: {
        tighter: "-0.03em",
      }
    },
  },
  plugins: [],
};
export default config;
