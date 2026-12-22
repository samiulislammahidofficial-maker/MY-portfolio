/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        heading: ['Montserrat', 'sans-serif'],
        body: ['"Open Sans"', 'Inter', 'sans-serif'],
      },
      colors: {
        'jet-black': '#000000',
        'deep-charcoal': '#1A1A1A',
        'banner-dark': '#1D1D1D',
        'cool-gray': '#D7D7D7',
        'off-white': '#F5F5F5',
        'muted-gray': '#6B6B6B',
        'contact-gray': '#E5E5E5',
      },
    },
  },
  plugins: [],
};
