import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        sm: "1.5rem",
        lg: "2rem"
      },
      screens: {
        "2xl": "1200px"
      }
    },
    extend: {
      colors: {
        brand: {
          DEFAULT: "#4CAF4F",
          hover: "#43a047",
          soft: "#E8F5E9"
        },
        ink: {
          900: "#263238",
          700: "#4D4D4D",
          500: "#717171",
          300: "#89939E",
          100: "#ABBED1"
        },
        surface: {
          50: "#F5F7FA",
          100: "#F4F6FC",
          900: "#263238"
        }
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"]
      },
      boxShadow: {
        card: "0 2px 4px rgba(171, 190, 209, 0.10)"
      }
    }
  },
  plugins: []
};

export default config;
