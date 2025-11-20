/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        royal: {
          50: "#edf2ff",
          100: "#d6e4ff",
          200: "#adc8ff",
          500: "#3d5af1",
          600: "#2c3bb8",
        },
        emerald: {
          400: "#34d399",
          500: "#10b981",
        },
        amber: {
          400: "#fbbf24",
          500: "#f59e0b",
        },
        crimson: {
          500: "#ef4444",
          600: "#dc2626",
        },
      },
      boxShadow: {
        glass: "0 20px 45px rgba(15, 23, 42, 0.15)",
      },
    },
  },
  plugins: [],
}
