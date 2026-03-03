/** @type {import('tailwindcss').Config} */
import daisyui from "daisyui" // require এর বদলে import ব্যবহার করুন

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ['Montserrat', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
      spacing: {
        '144.5': '578px', 
      }
    },
  },
  plugins: [daisyui], // এখানে ভেরিয়েবলটি ব্যবহার করুন
}