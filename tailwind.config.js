module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        fredoka: ["Fredoka"],
        yanone: ["Yanone Kaffeesatz"],
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
