import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "ubuntu-yellow": "#FFD700",
        "background-creme": "#f5deb3",
        "card-papiro": "#FFF8E1",
        "text-dark": "#1a1a1a",
        "accent-blue": "#002D72",
      },
      fontFamily: {
        sans: ["var(--font-poppins)"],
        bebas: ["var(--font-bebas-neue)"],
        square: ["var(--font-square)"],
      },
    },
  },
  plugins: [],
};
export default config;