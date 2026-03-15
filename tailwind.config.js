const defaultTheme = require('tailwindcss/defaultTheme')

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#003366', // Adjust based on design
          dark: '#002244',
        },
        secondary: '#00AABB',
      },
      screens: {
        'xs': '375px',
        ...defaultTheme.screens,
      },
      container: {
        center: true,
        padding: '1rem',
      },
    },
  },
  plugins: [],
}
