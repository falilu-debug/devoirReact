/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        fond: '#1c2129',
        carte: '#252b35',
        bordure: '#363e4b',
        texte: '#efe9dc',
        doux: '#a9b0bd',
        ambre: '#e3a93b',
        'ambre-clair': '#f0b94f',
        nav: '#151921',
      },
      fontFamily: {
        serif: ['Georgia', "'Times New Roman'", 'serif'],
      },
    },
  },
  plugins: [],
}
