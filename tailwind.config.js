/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'dark-theme': '#0c0a09',
        'electric-blue': '#00BFFF', // For header background
        'stone-50': '#fafafa',
        'stone-500': '#78716c',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Example, can be customized
      }
    },
  },
  plugins: [],
}