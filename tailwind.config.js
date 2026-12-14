/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
      },
      colors: {
        brand: {
          orange: '#F58220',
          orangeHover: '#e07112',
          navy: '#101820',
          charcoal: '#171717',
          green: '#25D366',
          darkGreen: '#3c763d',
          softGreen: '#e6f2e6',
          red: '#D72F2F',
        },
      },
    },
  },
  plugins: [],
};
