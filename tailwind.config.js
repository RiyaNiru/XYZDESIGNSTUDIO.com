/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ivory: "#F7F4EE",
        stone: {
          soft: "#EDE8DF",
          deep: "#5C554B",
        },
        greige: "#D8D0C3",
        espresso: "#2C231B",
        bronze: {
          DEFAULT: "#9A6B3F",
          soft: "#B98A5E",
        },
        olive: "#6B6A4F",
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        sans: ['"Jost"', "system-ui", "sans-serif"],
      },
      letterSpacing: {
        widest2: "0.28em",
      },
    },
  },
  plugins: [],
};
