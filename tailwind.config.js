/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#EBC692',
          hover: '#DFB477',
          soft: '#F5E9DB',
        },
        ivory: '#FAF6F1',
        cream: '#FFFCF8',
        beige: '#F5E9DB',
        espresso: '#42251C',
        body: '#514A45',
        muted: '#75665C',
        line: '#E8D9CA',
        error: '#B3261E',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 40px rgba(66, 37, 28, 0.08)',
        lift: '0 18px 50px rgba(66, 37, 28, 0.12)',
      },
      transitionDuration: {
        fast: '180ms',
      },
    },
  },
  plugins: [],
};
