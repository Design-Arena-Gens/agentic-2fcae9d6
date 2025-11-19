import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Poppins'", "ui-sans-serif", "system-ui"],
        body: ["'Inter'", "ui-sans-serif", "system-ui"]
      },
      colors: {
        night: "#0b0d17",
        ocean: "#0f172a",
        sky: "#38bdf8",
        jade: "#22c55e"
      },
      boxShadow: {
        glow: "0 0 45px rgba(56, 189, 248, 0.25)"
      }
    }
  },
  plugins: []
};

export default config;
