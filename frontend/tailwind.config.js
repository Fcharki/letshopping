/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", 
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          ink: '#16151a',
          paper: '#f6f1e7',
          coral: '#ef5b3f',
          teal: '#157a6e',
          sun: '#f2c14e',
        },
      },
      width: {
        'fit': 'fit-content',
      },
    },
  },
  plugins: [],
}

