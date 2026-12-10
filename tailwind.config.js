/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Sora', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      colors: {
        navy: {
          50: '#eef2f8',
          100: '#d8e1ef',
          200: '#b3c3dd',
          300: '#849cc6',
          400: '#5878ab',
          500: '#3a5d92',
          600: '#2b4876',
          700: '#233a60',
          800: '#1c2d4a',
          900: '#14203a',
          950: '#0a1226',
        },
        electric: {
          50: '#eef4ff',
          100: '#dbe6fe',
          200: '#bfd2fe',
          300: '#93b4fd',
          400: '#6086fa',
          500: '#3b5ef6',
          600: '#2540eb',
          700: '#1d2ed8',
          800: '#1e28ae',
          900: '#1e2887',
        },
        mint: {
          50: '#effaf5',
          100: '#d8f5e8',
          200: '#b3ead3',
          300: '#7fd8b6',
          400: '#4cbe95',
          500: '#2ba279',
          600: '#1d8261',
          700: '#19694f',
          800: '#165340',
          900: '#134435',
        },
      },
    },
  },
  plugins: [],
};
