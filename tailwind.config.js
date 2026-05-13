/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        dark: '#121212',
        primary: '#E50914',
        accent: '#00BFFF',
        gold: '#FFD700',
        silver: '#C0C0C0',
      }
    },
  },
  plugins: [],
}
