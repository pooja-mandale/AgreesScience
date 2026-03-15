/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0faf0',
          100: '#dcf3dc',
          200: '#bbe5bb',
          300: '#8dcf8d',
          400: '#5aad5a',
          500: '#3a913a',
          600: '#2c772c',
          700: '#255e25',
          800: '#224b22',
          900: '#1d3f1d',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
