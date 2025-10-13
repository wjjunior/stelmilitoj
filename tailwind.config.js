/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Star Wars Color Palette
        "sw-yellow": "#ffd700",
        "sw-gold": "#b8860b",
        "sw-blue": "#0066cc",
        "sw-dark-blue": "#003366",
        "sw-black": "#000000",
        "sw-dark-gray": "#1a1a1a",
        "sw-gray": "#333333",
        "sw-light-gray": "#666666",
        "sw-white": "#ffffff",
        "sw-off-white": "#f8f9fa",
      },
      fontFamily: {
        "sw-primary": ["Arial", "sans-serif"],
        "sw-heading": ["Arial Black", "sans-serif"],
      },
      backgroundImage: {
        "sw-gradient-dark": "linear-gradient(135deg, #1a1a1a 0%, #333333 100%)",
        "sw-gradient-gold": "linear-gradient(135deg, #ffd700 0%, #b8860b 100%)",
        "sw-gradient-blue": "linear-gradient(135deg, #0066cc 0%, #003366 100%)",
      },
      boxShadow: {
        "sw-sm": "0 2px 4px rgba(0, 0, 0, 0.1)",
        "sw-md": "0 4px 8px rgba(0, 0, 0, 0.2)",
        "sw-lg": "0 8px 16px rgba(0, 0, 0, 0.3)",
        "sw-glow": "0 0 20px rgba(255, 215, 0, 0.3)",
      },
      animation: {
        "spin-slow": "spin 2s linear infinite",
      },
    },
  },
  plugins: [],
};
