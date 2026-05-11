/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // 主色调
        primary: '#7c6af7',
        // 深色背景色系
        dark: {
          bg:      '#0f0f1a',
          sidebar: '#16162a',
          card:    '#1e1e35',
          hover:   '#252542',
          border:  '#2e2e50',
        }
      }
    }
  },
  plugins: []
}
