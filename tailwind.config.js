/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        "border-strong": "hsl(var(--border-strong))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        surface: {
          DEFAULT: "hsl(var(--surface))",
          raised: "hsl(var(--surface-raised))",
        },
        subtle: "hsl(var(--subtle))",
        foreground: "hsl(var(--foreground))",
        "muted-foreground": "hsl(var(--muted-foreground))",
        "faint-foreground": "hsl(var(--faint-foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          hover: "hsl(var(--primary-hover))",
          foreground: "hsl(var(--primary-foreground))",
          subtle: "hsl(var(--primary-subtle))",
        },
        level: {
          beginner: "hsl(var(--beginner))",
          "beginner-bg": "hsl(var(--beginner-bg))",
          intermediate: "hsl(var(--intermediate))",
          "intermediate-bg": "hsl(var(--intermediate-bg))",
          advanced: "hsl(var(--advanced))",
          "advanced-bg": "hsl(var(--advanced-bg))",
        },
      },
      borderRadius: {
        xl: "var(--radius)",
        lg: "calc(var(--radius) - 2px)",
        md: "calc(var(--radius) - 4px)",
        sm: "calc(var(--radius) - 6px)",
      },
      boxShadow: {
        e1: "var(--elevation-1)",
        e2: "var(--elevation-2)",
        e3: "var(--elevation-3)",
      },
      fontFamily: {
        sans: [
          "var(--font-sans)",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
        mono: [
          "var(--font-mono)",
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Consolas",
          "monospace",
        ],
      },
      fontSize: {
        "display-xl": [
          "clamp(2.5rem, 1.6rem + 2.9vw, 3.9rem)",
          { lineHeight: "1.02", letterSpacing: "-0.04em" },
        ],
        "display-lg": [
          "clamp(2.25rem, 1.5rem + 3vw, 3.5rem)",
          { lineHeight: "1.06", letterSpacing: "-0.035em" },
        ],
        display: [
          "clamp(1.875rem, 1.35rem + 2.1vw, 2.75rem)",
          { lineHeight: "1.12", letterSpacing: "-0.03em" },
        ],
        title: [
          "clamp(1.375rem, 1.15rem + 0.9vw, 1.875rem)",
          { lineHeight: "1.2", letterSpacing: "-0.025em" },
        ],
      },
      maxWidth: {
        prose: "66ch",
      },
    },
  },
  plugins: [],
};
