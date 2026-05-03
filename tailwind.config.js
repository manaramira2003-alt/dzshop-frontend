/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class', // مهم: باش نستعمل الوضع الليلي يدوياً
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}

