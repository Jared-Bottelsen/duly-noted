/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    colors: {
      "main": "#718FAD",
      "light-accent": "#8CC5DC",
      "dark-accent": "#6D6B6B",
      "light-shade": "#FAF9F9",
      "dark-shade": "#2A2930"
    },
    extend: {},
  },
  plugins: [],
}
