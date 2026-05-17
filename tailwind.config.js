/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'bg-main': '#080b12',
        'bg-2': '#0b0f1a',
        'bg-card': '#111827',
        'neon-pink': '#ff2d95',
        'neon-cyan': '#00e5ff',
        'neon-purple': '#8b5cf6',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['"Space Grotesk"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
