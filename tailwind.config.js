/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        playfair: ['"Playfair Display"', "serif"],
        poppins: ['"Poppins"', "sans-serif"],
      },
      colors: {
        "amor-deep": "#c9184a",
        "amor-vibrant": "#ff4d6d",
        "amor-soft": "#ffb3c1",
      },
    },
  },
  plugins: [require("tailwindcss-animated")],
};
