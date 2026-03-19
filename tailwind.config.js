/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#06090F',
        foreground: '#F8FAFC',
        emerald: {
          400: '#34D399',
          500: '#10B981',
          600: '#059669',
        },
        sapphire: {
          800: '#0E1726',
          900: '#0B111D',
          950: '#06090F',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
