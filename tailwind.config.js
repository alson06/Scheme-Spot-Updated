/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        govPrimary: '#1e3a8a',
        govAccent: '#2563eb',
        govGreen: '#166534',
        govBg: '#f8fafc',
      }
    },
  },
  plugins: [],
}