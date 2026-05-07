/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0F6CBD',
        primaryDark: '#0B3F75',
        turquoise: '#10B8C7',
        growth: '#18A058',
        growthLight: '#A7F3D0',
        accent: '#10B8C7',
        textPrimary: '#1F2937',
        textSecondary: '#64748B',
      },
      fontFamily: {
        hebrew: ['Heebo', 'sans-serif'],
        english: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
