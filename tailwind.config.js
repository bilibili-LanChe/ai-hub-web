/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#7c6af7',
        teal:    '#14b8a6',
        dark: {
          bg:      '#111111',
          sidebar: '#111111',
          card:    '#1c1c1c',
          hover:   '#1f1f1f',
          border:  '#282828',
        }
      }
    }
  },
  plugins: []
}
