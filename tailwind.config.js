/** @type {import('tailwindcss').Config} */
module.exports = {
  // tell Tailwind which files it should scan for class names
  content: [
    './public/index.html',
    './src/**/*.{js,jsx,ts,tsx}'
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};

