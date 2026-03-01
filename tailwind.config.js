/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        bebas: ["'Bebas Neue'", "cursive"],
        barlow: ["'Barlow'", "sans-serif"],
        condensed: ["'Barlow Condensed'", "sans-serif"],
      },
      colors: {
        brand: {
          red: "#e8001d",
          black: "#080808",
          deep: "#0d0d0d",
          card: "#111111",
          border: "#1e1e1e",
          cream: "#f0ece4",
          muted: "#8a8a8a",
        }
      },
      screens: {
        xs: '480px',
      },
    },
  },
  plugins: [],
};
