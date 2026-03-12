/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        manrope: ["Manrope", "sans-serif"],
        cabin: ["Cabin", "sans-serif"],
        serif: ["Instrument Serif", "serif"],
        inter: ["Inter", "sans-serif"],
      },
      colors: {
        primary: "#7b39fc",
        darkpurple: "#2b2344",
      }
    },
  },
  plugins: [],
}