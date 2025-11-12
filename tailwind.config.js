/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        gr: "radial-gradient(99% 86% at 50% 50%, rgb(255, 254, 239), rgb(255, 254, 239) 28.387387387387385%, #141310, rgb(4, 7, 13) 100%)",
      },
    },
  },
  plugins: [],
};
