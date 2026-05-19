/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",

  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],

  theme: {
    extend: {
      colors: {
        primary: "#027173",
        "on-primary": "#ffffff",

        "primary-container": "#b2ecec",
        "on-primary-container": "#002021",

        secondary: "#4a6363",
        "on-secondary": "#ffffff",

        background: "#f4fbfb",
        surface: "#f4fbfb",

        "surface-container": "#e8efef",
        "surface-container-high": "#e2e9e9",

        "on-surface": "#161d1d",
        "on-surface-variant": "#3f4949",

        outline: "#6f7979",

        error: "#ba1a1a",
        "on-error": "#ffffff",
      },

      borderRadius: {
        DEFAULT: "0.125rem",
        lg: "0.25rem",
        xl: "0.5rem",
        full: "0.75rem",
      },

      fontFamily: {
        headline: ["Manrope", "sans-serif"],
        body: ["Inter", "sans-serif"],
        label: ["Inter", "sans-serif"],
      },
    },
  },

  plugins: [],
}