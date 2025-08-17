/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./main.js"],
  theme: {
    extend: {
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        'brand-dark': '#111111',
        'brand-light': '#F9F9F9',
        'brand-yellow': '#FFD43B',
        'brand-gray': '#888888',
      },
    },
  },
  plugins: [],
}
