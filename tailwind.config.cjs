/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/renderer/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        guava: {
          bg: "#fff9ec",
          panel: "#fffef9",
          panelAlt: "#fff3c9",
          border: "#e6d39a",
          accent: "#f3c84b",
          accentMuted: "#fde9a4",
          text: "#3c2c0f",
          textMuted: "#7d6840"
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
