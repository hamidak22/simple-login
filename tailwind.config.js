/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx}', // For Vite or Create React App
    './pages/**/*.{js,ts,jsx,tsx}', // For Next.js Pages Router
    './app/**/*.{js,ts,jsx,tsx}', // For Next.js App Router
    './components/**/*.{js,ts,jsx,tsx}', // For component files
  ],
  theme: { extend: {} },
  plugins: [],
};