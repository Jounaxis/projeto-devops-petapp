/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        surface: "#FFF7ED",
        primary: "#F97316",
        primaryDark: "#C2410C",
        primaryLight: "#FFEDD5",
        primarySoft: "#FED7AA",
        secondary: "#3F2A1D",
        muted: "#6B7280",
        card: "#FFFFFF",
        danger: "#DC2626",
        success: "#16A34A",
        info: "#0F766E",
      },
    },
  },
  plugins: [],
};