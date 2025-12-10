/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{vue,js,ts}'],
  theme: {
    extend: {
      colors: {
        'bg-white': '#ffffff',
        'bg-white-soft': '#f8f8f8',
        'bg-white-mute': '#f2f2f2',
        'bg-black': '#181818',
        'bg-black-soft': '#222222',
        'bg-black-mute': '#282828',
        'indigo': '#2c3e50',
        'divider-light-1': 'rgba(60,60,60,0.29)',
        'divider-light-2': 'rgba(60,60,60,0.12)',
        'divider-dark-1': 'rgba(84,84,84,0.65)',
        'divider-dark-2': 'rgba(84,84,84,0.48)',
        'text-light-1': '#2c3e50',
        'text-light-2': 'rgba(60,60,60,0.66)',
        'text-dark-1': '#ffffff',
        'text-dark-2': 'rgba(235,235,235,0.64)',
        'green': 'hsla(160, 100%, 37%, 1)',
      },
      spacing: {
        'section-gap': '160px'
      },
      fontFamily: {
        sans: [
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'Oxygen',
          'Ubuntu',
          'Cantarell',
          'Fira Sans',
          'Droid Sans',
          'Helvetica Neue',
          'sans-serif'
        ],
      },
    },
  },
  darkMode: 'media',
}
