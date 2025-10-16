// tailwind.config.cjs
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Poppins", "Inter", "ui-sans-serif", "system-ui"],
      },
      colors: {
        brand: {
          500: "#FF8C00", // your orange
          600: "#FF7A00",
        },
      },
      boxShadow: {
        "soft-orange": "0 8px 30px rgba(255,140,0,0.06)",
      },
    },
  },
  plugins: [],
};
