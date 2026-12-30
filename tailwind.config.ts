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
        canvas: "#F4F0E8",
        paper: "#EAE3D5",
        proof: "#FCF9F4",
        ink: "#171614",
        graphite: "#57524A",
        cobalt: "#1638E8",
        vermilion: "#D94423",
        rule: "#D3CAB8",
      },
      fontFamily: {
        display: ["var(--font-bricolage)", "sans-serif"],
        arabic: ["var(--font-ibm-arabic)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      boxShadow: {
        proof: "0 1px 0 rgba(23,22,20,0.06), 0 8px 24px -14px rgba(23,22,20,0.18)",
        tab: "0 -1px 0 rgba(23,22,20,0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
