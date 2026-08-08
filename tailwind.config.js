/** @type {import('tailwindcss').Config} */
import typography from '@tailwindcss/typography'

export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#00736a',
          light: '#2cd18a',
          accent: '#065f46',
        },
      },
    },
  },
  plugins: [typography],
}

