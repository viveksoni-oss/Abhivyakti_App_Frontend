/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all of your component files.
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        // Reddish Brown (Your main brand color)
        primary: {
          DEFAULT: "#6c3231",
          light: "#8a4544", // Lighter variation
          dark: "#4a2221", // Darker variation for contrast
        },
        // Orange (Your highlight color)
        highlight: {
          DEFAULT: "#ff8a40",
          light: "#ffad75",
          dark: "#cc6e33",
        },
        // Dark Blue/Grey (Your secondary color)
        secondary: {
          DEFAULT: "#2d415c",
          light: "#3e5675",
          dark: "#1e2b3d",
        },
        // Neutral Grays (Backgrounds, borders, text)
        neutral: {
          50: "#f9f9f9",
          100: "#e3e3e3", // Your secondary-gray
          200: "#cccccc",
          800: "#2d2d2d",
          900: "#1a1a1a",
        },
        // Status/Semantic Colors (Good for UI feedback)
        success: "#4ade80",
        error: "#ef4444",
      },
      fontFamily: {
        sans: ["PlusJakartaSans_400Regular", "system-ui", "sans-serif"],
        medium: ["PlusJakartaSans_500Medium", "sans-serif"],
        bold: ["PlusJakartaSans_700Bold", "sans-serif"],
      },
      borderRadius: {
        "2xl": "20px", // Re-added as per your explicit request for 20px radius
        "3xl": "24px",
      },
    },
  },
  plugins: [],
};
