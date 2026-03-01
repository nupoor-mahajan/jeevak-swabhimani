import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'beige-bg': '#F5F5DC',      // Very light beige
        'bottle-green': '#004225',  // Deep bottle green
        'logo-red': '#b21e29',      // Red from logo icon
      },
    },
  },
  plugins: [],
};
export default config;