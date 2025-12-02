import { defineConfig } from "tailwindcss";

export default defineConfig({
  theme: {
    extend: {
      colors: {
        vp: {
          dark: "#0f172a",
          blue: "#1e293b",
          gold: "#d4af37",
          cream: "#f8fafc",
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', "serif"],
        sans: ['"Lato"', "sans-serif"],
      },
    },
  },
});
