import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        valentine: {
          rose: "#e11d48",
          blush: "#fce7f3",
          cream: "#fff1f2",
          wine: "#9f1239",
          soft: "#fbcfe8",
        },
      },
      fontFamily: {
        romance: ["var(--font-dancing)", "cursive"],
      },
    },
  },
  plugins: [],
};
export default config;
