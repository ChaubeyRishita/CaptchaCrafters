/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#7b596e",
        parrot: "#00ceb3",
      },
      fontFamily: {
        caveat: "Caveat",
      },
    },
  },
  plugins: [],
}

