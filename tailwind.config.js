/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        burgundy: { DEFAULT: '#2D0A14', dark: '#1A0508' },
        rose: { DEFAULT: '#E8A0B4', deep: '#D4789A' },
        blush: '#E8B4C0',
        maroon: '#3D0A18',
        orchid: { DEFAULT: '#C4A0D4', deep: '#B088C8' },
        silver: { DEFAULT: '#C0C0C0', dim: '#A8A8A8' },
        cream: '#F5F0F0',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

