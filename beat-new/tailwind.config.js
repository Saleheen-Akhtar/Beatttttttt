/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Anton"', '"Oswald"', 'sans-serif'],
        body: ['"Inter Tight"', 'system-ui', 'sans-serif'],
        hand: ['"Nothing You Could Do"', 'cursive'],
      },
      colors: {
        pulse: '#FFD400',
        stage: '#14110E',
        espresso: '#1E1813',
        cream: '#F4F1EA',
        parchment: '#FDFBE8',
        terracotta: '#FF6B1A',
        cobalt: '#2B4CFF',
        emerald: '#0D5C38',
        crimson: '#B80F3E',
        violet: '#5B29D6',
      },
    },
  },
  plugins: [],
};
