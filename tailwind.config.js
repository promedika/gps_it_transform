/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f4f7fb',
          100: '#e6edf6',
          200: '#c8d8ea',
          300: '#9bb7d7',
          400: '#6890bd',
          500: '#4671a3',
          600: '#355a88',
          700: '#2c496e',
          800: '#233a58',
          900: '#132a4a',
          950: '#0a1a30',
        },
        accent: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#2f6fed',
          600: '#1d55d0',
          700: '#1a44a6',
          800: '#1a3a85',
          900: '#1b336b',
        },
        status: {
          done: '#16794a',
          doneSoft: '#e7f5ed',
          doneBorder: '#bfe3d0',
          progress: '#1d55d0',
          progressSoft: '#e8effd',
          progressBorder: '#c3d6f8',
          idle: '#5c6672',
          idleSoft: '#f1f3f6',
          idleBorder: '#dde1e8',
        },
      },
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
      },
      letterSpacing: {
        tightest: '-0.045em',
      },
      boxShadow: {
        card: '0 1px 2px rgba(10, 26, 48, 0.04), 0 8px 24px -12px rgba(10, 26, 48, 0.16)',
        lift: '0 2px 4px rgba(10, 26, 48, 0.05), 0 18px 40px -20px rgba(10, 26, 48, 0.28)',
      },
    },
  },
  plugins: [],
}
