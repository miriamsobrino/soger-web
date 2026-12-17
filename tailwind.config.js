/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        title: ["Beachday", "sans-serif"],
        body: ["Coolvetica", "system-ui", "sans-serif"],
      },
      colors: {
        background: "#dbff66",
        text: "#f31313",
      },
    },
  },
  plugins: [],
};
