/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          darkGreen: '#3E4B39',
          loginBg: '#f5f5f1',
          lightBrown: '#9B8B72'
        },
        secondary: {
          gray: '#D9D9D9',
          darkGold: '#9B8B72',
          lightGray: '#F8F8F8',
          hoverGray: 'rgba(178.50, 178.50, 178.50, 0.15)',
          lightGreen: '#59734f'
        }
      }
    }
  },
  plugins: []
};
