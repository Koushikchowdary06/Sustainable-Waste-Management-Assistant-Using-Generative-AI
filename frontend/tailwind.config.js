/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        panel: "#0f1714",
        surface: "#16211c",
        surface2: "#1d2b24",
        border: "#243029",
        accent: "#2ecc71",
        accentDark: "#1f9c57",
        muted: "#9fb3a8",
        danger: "#e74c3c",
        warn: "#e67e22",
        hazardous: "#e74c3c",
        ewaste: "#9b59b6",
        organic: "#f1c40f",
        recycling: "#2ecc71",
      },
      fontFamily: {
        mono: ["'Space Mono'", "monospace"],
        sans: ["'DM Sans'", "sans-serif"],
        condensed: ["'Barlow Condensed'", "sans-serif"],
      },
    },
  },
  plugins: [],
}
