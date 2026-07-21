/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#E63B2E',
        accent: '#CC3328',
        background: '#0A0A0A',
        foreground: '#FFFFFF',
        white: '#FFFFFF',
        slate: '#141414',
        menuBlack: '#F8F9FA',
        menuOrange: '#E63B2E',
        menuYellow: '#CC3328',
        menuGray: '#1A1A1A'
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
        mono: ['JetBrains Mono', 'monospace'],
      }
    },
  },
  plugins: [],
}
