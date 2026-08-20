/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sketch: {
          bg: '#fdfbf7', // Notebook paper color
          ink: '#2a2a2a', // Pencil drawing color
          accent: '#4a4a4a', // Lighter pencil
          paper: '#f4f1e1' // Slightly darker paper
        }
      },
      fontFamily: {
        hand: ['Comic Sans MS', 'Chalkboard SE', 'Architects Daughter', 'sans-serif'],
        sans: ['Inter', 'sans-serif']
      }
    },
  },
  plugins: [],
}
