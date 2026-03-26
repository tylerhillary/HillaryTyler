/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#05070d",
        panel: "#0e1424",
        mist: "#d9e2f2",
        mint: "#59f0cf",
        coral: "#ff7f50",
        sun: "#ffc857"
      },
      fontFamily: {
        sans: ["'Avenir Next'", "'Segoe UI'", "Tahoma", "sans-serif"],
        display: ["'Trebuchet MS'", "'Avenir Next'", "'Segoe UI'", "sans-serif"]
      },
      boxShadow: {
        soft: "0 12px 45px rgba(5, 7, 13, 0.34)",
        pulse: "0 0 0 1px rgba(89, 240, 207, 0.45), 0 16px 48px rgba(89, 240, 207, 0.25)"
      }
    }
  },
  plugins: []
};
