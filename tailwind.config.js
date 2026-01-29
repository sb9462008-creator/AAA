/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontSize: {
        '384': '384px',
        '500': '400px',
        '700': '700px',
      },
    },
  },
  plugins: [],
}
