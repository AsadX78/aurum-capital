module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50: "#fdf8ed",
          100: "#f9ecc9",
          200: "#f3d988",
          300: "#ecc04a",
          400: "#e7a829",
          500: "#d98e16",
          600: "#c07213",
          700: "#9e5516",
          800: "#834418",
          900: "#703a18",
        },
        ink: {
          50: "#f5f6f8",
          100: "#e9ebf0",
          200: "#cdd2dd",
          300: "#a6afc1",
          400: "#78859d",
          500: "#5a6884",
          600: "#48536c",
          700: "#3c4559",
          800: "#2a3142",
          900: "#1a1f2c",
          950: "#0e1119",
        },
      },
      fontFamily: {
        sans: ["-apple-system", "BlinkMacSystemFont", '"Segoe UI"', "Roboto", '"Helvetica Neue"', "Arial", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 40px -10px rgba(231,168,41,0.45)",
        card: "0 10px 30px -12px rgba(0,0,0,0.35)",
      },
      backgroundImage: {
        "radial-fade": "radial-gradient(1200px 600px at 50% -10%, rgba(231,168,41,0.18), transparent 60%)",
      },
      animation: {
        "fade-in": "fadeIn 0.4s ease-out",
        "float-slow": "floatSlow 8s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: 0, transform: "translateY(12px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        floatSlow: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
    },
  },
  plugins: [],
}
