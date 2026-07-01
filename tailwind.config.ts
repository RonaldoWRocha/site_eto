import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#050505",
        midnight: "#020712",
        panel: "#0B1018",
        panelSoft: "#111827",
        line: "rgba(132, 177, 255, 0.14)",
        ivory: "#F5F2EB",
        muted: "#A8A29A",
        gold: "#C8A86A",
        techBlue: "#2F80ED",
        cyanSoft: "#4DB7FF"
      },
      boxShadow: {
        soft: "0 30px 90px rgba(0, 0, 0, 0.45)",
        gold: "0 18px 60px rgba(200, 168, 106, 0.12)",
        blue: "0 28px 90px rgba(47, 128, 237, 0.20)"
      }
    }
  },
  plugins: []
};

export default config;
