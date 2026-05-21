import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        gold: { DEFAULT: "#D4AF37", light: "#F4D77A", dark: "#9B7B1F" },
        ink: "#0a0a0a"
      },
      boxShadow: {
        gold: "0 0 24px rgba(212,175,55,0.45)",
        goldStrong: "0 0 48px rgba(212,175,55,0.7)"
      },
      backgroundImage: {
        "gold-grad": "linear-gradient(135deg,#9B7B1F 0%,#D4AF37 40%,#F4D77A 60%,#D4AF37 100%)",
        "ink-grad": "radial-gradient(ellipse at top,#1a1306 0%,#000 60%)"
      },
      animation: {
        "glow": "glow 2.5s ease-in-out infinite",
        "float": "float 6s ease-in-out infinite",
        "shimmer": "shimmer 3s linear infinite",
        "fade-up": "fadeUp .6s ease-out both"
      },
      keyframes: {
        glow: { "0%,100%": { boxShadow: "0 0 12px rgba(212,175,55,.4)" }, "50%": { boxShadow: "0 0 36px rgba(212,175,55,.9)" } },
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-10px)" } },
        shimmer: { "0%": { backgroundPosition: "-200% 0" }, "100%": { backgroundPosition: "200% 0" } },
        fadeUp: { from: { opacity: "0", transform: "translateY(20px)" }, to: { opacity: "1", transform: "translateY(0)" } }
      }
    }
  },
  plugins: []
} satisfies Config;
