import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#F9F6F2",
        surface: "#EEE5D9",
        foreground: "#0E0E0E",
        accent: "#892500",
        muted: "#5C5149",
        border: "#8A8178",
      },
      fontFamily: {
        body: ["Raleway", "Arial", "sans-serif"],
        heading: ["Poppins", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
