/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#2f7d4f",
          dark: "#1f5a37",
          light: "#e7f4ec",
        },
      },
    },
  },
  plugins: [],
};
