/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/renderer/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        guava: {
          bg: "rgb(var(--guava-bg) / <alpha-value>)",
          panel: "rgb(var(--guava-panel) / <alpha-value>)",
          panelAlt: "rgb(var(--guava-panel-alt) / <alpha-value>)",
          border: "rgb(var(--guava-border) / <alpha-value>)",
          accent: "rgb(var(--guava-accent) / <alpha-value>)",
          accentMuted: "rgb(var(--guava-accent-muted) / <alpha-value>)",
          text: "rgb(var(--guava-text) / <alpha-value>)",
          textMuted: "rgb(var(--guava-text-muted) / <alpha-value>)"
        }
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(243,200,75,0.18), 0 24px 50px rgba(160,123,21,0.14)"
      },
      backgroundImage: {}
    }
  },
  plugins: []
};
