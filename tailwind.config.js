/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      /* =========================
         TYPOGRAPHY (LUXURY)
      ========================= */
      fontFamily: {
        heading: ["'Playfair Display'", "serif"],
        sans: ["Inter", "ui-sans-serif", "system-ui"],
      },

      /* =========================
         COLORS (ELEGANT REAL ESTATE)
      ========================= */
      colors: {
        primary: {
          DEFAULT: "#0b6b5a",   // deep luxury green
          dark: "#094f43",
          light: "#e6f4f1",
        },
        accent: "#caa969",     // soft gold
        muted: "#6b7280",
      },

      /* =========================
         RADIUS (SOFT & PREMIUM)
      ========================= */
      borderRadius: {
        xl2: "20px",
        xl3: "28px",
        xl4: "36px",
      },

      /* =========================
         SHADOWS (SOFT, NOT HARSH)
      ========================= */
      boxShadow: {
        soft: "0 10px 30px rgba(0,0,0,0.08)",
        softLg: "0 20px 50px rgba(0,0,0,0.12)",
      },

      /* =========================
         LETTER SPACING
      ========================= */
      letterSpacing: {
        wide2: "0.08em",
      },
    },
  },
  plugins: [
    require("@tailwindcss/forms"),
    require("@tailwindcss/typography"),
  ],
}
