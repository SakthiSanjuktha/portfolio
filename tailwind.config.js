/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#020617",          // deep black / navy
        primary: "#064e3b",     // dark green
        secondary: "#1e3a8a",   // deep blue
        accent: "#14b8a6",      // teal
        card: "#020617",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        heading: ["Poppins", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 20px rgba(20, 184, 166, 0.25)", // subtle accent glow
      },
    },
  },
  plugins: [],
};
