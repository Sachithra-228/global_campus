import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: "#0B2A5B",
          blue: "#1D4ED8",
          sky: "#E8F1FF",
          gold: "#E9B949",
          ink: "#0F172A"
        }
      },
      boxShadow: {
        soft: "0 20px 50px -30px rgba(11, 42, 91, 0.45)"
      },
      borderRadius: {
        xl2: "1.25rem"
      },
      backgroundImage: {
        "hero-glow":
          "radial-gradient(circle at 10% 20%, rgba(233,185,73,0.25), transparent 45%), radial-gradient(circle at 90% 10%, rgba(29,78,216,0.18), transparent 42%)"
      }
    }
  },
  plugins: []
};

export default config;
