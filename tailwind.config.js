/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html", "./**/*.html", "./*.js", "./**/*.js"],
  theme: {
    extend: {
      colors: {
        blackOnePrimary: "#000000",
        whiteOneSecondary: "#ffffff",
      },
      fontFamily: {
        sans: ["Inter", "Roboto", "Poppins", "sans-serif"],
      },
      screens: {
        xs: "480px",   // ➜ custom breakpoint (optional)
      },
    },
  },
  plugins: [],
}
