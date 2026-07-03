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
          50: '#fbfaf8',
          100: '#f3ece7',
          500: '#8c5e3c',
          600: '#72492d',
          900: '#231f1e',
        }
      },
      fontFamily: {
        serif: ['Tahoma', 'Playfair Display', 'serif'],
        sans: ['Tahoma', 'Outfit', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
