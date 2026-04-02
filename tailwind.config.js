/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'ui-sans-serif', 'system-ui'],
        display: ['Sora', 'Plus Jakarta Sans', 'ui-sans-serif'],
      },
      boxShadow: {
        soft: '0 12px 40px -14px rgba(15, 23, 42, 0.35)',
      },
      keyframes: {
        popIn: {
          '0%': { opacity: '0', transform: 'scale(0.96)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
      animation: {
        popIn: 'popIn 240ms ease-out',
      },
    },
  },
  plugins: [],
};
