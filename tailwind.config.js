/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",        // your pages
    "./components/**/*.{js,ts,jsx,tsx}", // your components
  ],
  darkMode: 'class', // enable class-based dark mode
  theme: {
    extend: {},
  },
  plugins: [],
}
