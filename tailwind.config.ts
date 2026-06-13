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
        brand: {
          orange: {
            DEFAULT: "#FF5010",
            light: "#FF7B47",
            dark: "#DB3D00",
            glow: "var(--marm-color-brand-gradient-glow-orange-west, #FF5010)",
          },
          charcoal: "#161719",
          gray: {
            dark: "#3D3F43",
            medium: "#6F7287",
            light: "#F8F8FA",
            border: "#DBDAE3",
          },
          cream: "#F5F5F0",
        }
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};
export default config;

