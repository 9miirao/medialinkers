import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: { sans: ["Poppins", "Helvetica", "Arial", "sans-serif"] },
      colors: {
        ink: "#16171b",
        muted: "#6c707a",
        line: "#e6e7eb",
        bg2: "#f1f2f4",
        blob: "#e4e5e9",
        pink: "#ef127e",
        blue: "#2f57ff",
        green: "#3f8d3a",
      },
      borderRadius: { card: "16px" },
      keyframes: {
        drift: {
          "0%,100%": { transform: "translate(0,0) scale(1)" },
          "33%": { transform: "translate(18px,-22px) scale(1.06)" },
          "66%": { transform: "translate(-14px,16px) scale(.94)" },
        },
        driftSm: {
          "0%,100%": { transform: "translate(0,0)" },
          "50%": { transform: "translate(-22px,20px)" },
        },
        driftRect: {
          "0%,100%": { transform: "translate(0,0) rotate(0deg)" },
          "33%": { transform: "translate(-20px,18px) rotate(8deg)" },
          "66%": { transform: "translate(16px,-14px) rotate(-6deg)" },
        },
        scroll: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        blink: { "50%": { opacity: "0.2" } },
      },
      animation: {
        drift: "drift 9s ease-in-out infinite",
        "drift-lg": "drift 13s ease-in-out infinite",
        "drift-md": "drift 10s ease-in-out infinite reverse",
        "drift-sm": "driftSm 7s ease-in-out infinite",
        "drift-rect-lg": "driftRect 12s ease-in-out infinite",
        "drift-rect-md": "driftRect 9s ease-in-out infinite reverse",
        "drift-rect-sm": "driftRect 8s ease-in-out infinite",
        scroll: "scroll 22s linear infinite",
        "scroll-rev": "scroll 22s linear infinite reverse",
        blink: "blink 1.4s infinite",
      },
    },
  },
  plugins: [],
};
export default config;
