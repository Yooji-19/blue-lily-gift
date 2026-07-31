import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        beige: "#F4EEDF",
        cream: "#FFFDF7",
        powder: "#B9CDDF",
        lily: "#7EA8C8",
        navy: "#40596B",
        sage: "#83937A",
        ink: "#4F4A45",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "serif"],
        body: ["var(--font-quicksand)", "sans-serif"],
        letter: ["var(--font-literata)", "serif"],
      },
      boxShadow: {
        soft: "0 20px 60px rgba(79, 74, 69, 0.12)",
      },
    },
  },
  plugins: [],
};

export default config;
