/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        myFont: ['MyFont', 'jnrfont', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
