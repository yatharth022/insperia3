/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        sm: "1.5rem",
        lg: "2rem",
      },
      screens: {
        "2xl": "1360px",
      },
    },
    extend: {
      fontFamily: {
        display: ['"Cormorant Garamond"', "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      colors: {
        obsidian: "#050707",
        emerald: {
          deep: "#063D32",
          dark: "#02251F",
          glow: "#00B894",
        },
        gold: {
          antique: "#C5A45A",
          bright: "#DFC27D",
          muted: "#8D733B",
        },
        silver: {
          metallic: "#AEB7B5",
          mist: "#D5DCDA",
        },
      },
      backgroundImage: {
        "royal-radial":
          "radial-gradient(circle at 50% 45%, rgba(6, 61, 50, 0.42) 0%, rgba(2, 37, 31, 0.28) 38%, rgba(5, 7, 7, 0.96) 78%)",
        "gold-sheen":
          "linear-gradient(135deg, #8D733B 0%, #C5A45A 35%, #F0DFA8 50%, #C5A45A 70%, #8D733B 100%)",
      },
      boxShadow: {
        emerald: "0 0 40px rgba(0, 184, 148, 0.18), 0 20px 60px rgba(0, 0, 0, 0.7)",
        gold: "0 0 30px rgba(197, 164, 90, 0.22), 0 12px 40px rgba(0, 0, 0, 0.65)",
      },
      keyframes: {
        "marquee-slow": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "loop-scroll": {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-100%)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        "marquee-slow": "marquee-slow 46s linear infinite",
        "loop-scroll": "loop-scroll 28s linear infinite",
        shimmer: "shimmer 6s linear infinite",
      },
    },
  },
  plugins: [],
};
