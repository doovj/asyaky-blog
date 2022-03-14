module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        fredoka: ["Fredoka"],
        roboto: ["Roboto"],
        yanone: ["Yanone Kaffeesatz"],
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
