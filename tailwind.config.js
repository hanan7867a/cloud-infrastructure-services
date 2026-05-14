/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#061427",
        ink: "#0a1930",
        electric: "#00d4ff",
        azure: "#2f80ed",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 24px 80px rgba(0, 212, 255, 0.18)",
        card: "0 20px 60px rgba(2, 8, 23, 0.38)",
      },
      backgroundImage: {
        "radial-grid":
          "radial-gradient(circle at 25% 20%, rgba(0, 212, 255, 0.22), transparent 28%), radial-gradient(circle at 80% 0%, rgba(47, 128, 237, 0.2), transparent 26%), linear-gradient(135deg, #061427 0%, #081d36 45%, #04101f 100%)",
      },
      keyframes: {
        scrollLogo: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-16px)" },
        },
        pulseLine: {
          "0%, 100%": { opacity: "0.35" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        scrollLogo: "scrollLogo 24s linear infinite",
        float: "float 6s ease-in-out infinite",
        pulseLine: "pulseLine 2.8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
