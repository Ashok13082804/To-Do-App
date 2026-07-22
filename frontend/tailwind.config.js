/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        darkBg: "#0f172a",
        darkSurface: "#1e293b",
        darkBorder: "#334155",
        accentPrimary: "var(--accent-color, #6366f1)"
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}
