/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#0F2A4A',
        emerald: '#10B981',
        gold: '#D4A017',
        background: '#F7F8FA',
        surface: '#FFFFFF',
        danger: '#DC2626',
        warning: '#F59E0B',
        'text': '#111827',
        'text-secondary': '#6B7280',
      },
      fontFamily: {
        sans: ['Inter', 'Plus Jakarta Sans', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
