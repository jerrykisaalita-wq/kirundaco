/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        palette: {
          camel: '#C6B39A',
          boho: '#7B694E',
          rubine: '#8D3A3C',
          tamarind: '#3B1319',
          'italian-roast': '#280B0F',
        },
        chambers: {
          dark: '#280B0F',
          black: '#280B0F',
          gold: '#C6B39A',
          'gold-light': '#e8d5be',
          'gold-hover': '#7B694E',
          rubine: '#8D3A3C',
          tamarind: '#3B1319',
          gray: '#5d6c7b',
          'light-gray': '#f5f5f5',
          border: '#e2e2e2',
          card: '#fafafa',
          muted: '#758696',
        }
      },
      fontFamily: {
        aeonik: ['Aeonik', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        luxury: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        cinzel: ['"Cinzel"', 'serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
      letterSpacing: {
        tightest: '-0.035em',
        tighter: '-0.02em',
        luxury: '0.18em',
      },
      boxShadow: {
        'liquid-glass': '0 20px 40px -15px rgba(0, 0, 0, 0.07), inset 0 1px 1px 0 rgba(255, 255, 255, 0.75), inset 0 -1px 1px 0 rgba(0, 0, 0, 0.05)',
        'liquid-glass-dark': '0 20px 40px -15px rgba(0, 0, 0, 0.5), inset 0 1px 1px 0 rgba(255, 255, 255, 0.2), inset 0 -1px 1px 0 rgba(0, 0, 0, 0.4)',
        'luxury-glow': '0 0 35px -5px rgba(206, 172, 138, 0.25)',
      }
    },
  },
  plugins: [],
}
