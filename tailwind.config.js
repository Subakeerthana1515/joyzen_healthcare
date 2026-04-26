/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    screens: {
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
    },
    extend: {
      /* Fonts */
      fontFamily: {
        satoshi: ["Satoshi", "sans-serif"],
        epilogue: ["Epilogue", "sans-serif"],
      },

      /* Colors (mapped closer to Figma usage) */
      colors: {
        text: {
          primary: "#FFFFFF",
          secondary: "#000000",
        },
        bg: {
          main: "#000000",
          card: "#FFFFFF",
          glass: "rgba(255,255,255,0.04)",
        },
        border: {
          light: "rgba(255,255,255,0.08)",
        },
      },

      /* Border Radius (Figma-based) */
      borderRadius: {
        sm: "20px",
        md: "24px",
        lg: "42px", // important for button
      },

      /* Shadows (glass feel) */
      boxShadow: {
        soft: "0px 2px 20px rgba(0,0,0,0.1)",
      },

      /* Backdrop Blur */
      backdropBlur: {
        sm: "6px",
        md: "10px",
      },
    },
  },
  plugins: [],
};