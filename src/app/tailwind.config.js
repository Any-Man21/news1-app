/** @type {import('tailwindcss').Config} */
module.exports = {
  // CRITICAL: This enables manual theme switching via the 'dark' class on the html tag
  darkMode: "class", 
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Adding your specific archaic palette
        'dragon-red': '#b51212',
        'parchment': '#f4f1ea',
        'obsidian': '#0f0d0c',
      },
    },
  },
  plugins: [],
};