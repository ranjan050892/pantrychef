/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#FFF7ED",
          100: "#FFEDD5",
          200: "#FED7AA",
          300: "#FDBA74",
          400: "#FB923C",
          500: "#E85D04",
          600: "#DC4C04",
          700: "#C2410C",
          800: "#9A3412",
          900: "#7C2D12",
        },
        cream: "#FFFBF5",
        forest: {
          500: "#2D6A4F",
          600: "#1B4332",
        },
        saffron: "#F4A261",
      },
      fontFamily: {
        sans: [
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};
