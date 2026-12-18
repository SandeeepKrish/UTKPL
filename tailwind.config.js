/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#1c1c1c',
        field: '#3a3a3a',
        chip: '#2b2b2b',
        chipOn: '#6b6b6b',
        lime: '#7ab648',
        ocean: '#0b5e86',
      },
      fontFamily: { sans: ['Exo 2', 'Montserrat', 'system-ui', 'sans-serif'] },
      backgroundImage: {
        'brand-grad': 'linear-gradient(90deg,#0b5e86 0%,#3f8a63 55%,#7ab648 100%)',
      },
    },
  },
  plugins: [],
}
