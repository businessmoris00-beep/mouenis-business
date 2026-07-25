/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        graphite: {
          base: "#0C0B10",
          elevated: "#151319",
        },
        royal: {
          purple: "#5B2EBF",
        },
        violet: {
          DEFAULT: "#8B5CF6",
        },
        lavender: {
          soft: "#D9D2FF",
        },
        text: {
          primary: "#EDEBF2",
          muted: "#9691A6",
        },
        hairline: "#252230",
      },
      fontFamily: {
        display: ["'Instrument Serif'", "serif"],
        sans: ["'Geist'", "system-ui", "sans-serif"],
        mono: ["'Geist Mono'", "monospace"],
      },
      maxWidth: {
        content: "1120px",
      },
      transitionTimingFunction: {
        signature: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      boxShadow: {
        glow: "0 0 60px 10px rgba(139, 92, 246, 0.12)",
        "glow-lg": "0 0 100px 20px rgba(91, 46, 191, 0.18)",
      },
      backgroundImage: {
        thread: "linear-gradient(180deg, #5B2EBF 0%, #8B5CF6 50%, #D9D2FF 100%)",
        "thread-h": "linear-gradient(90deg, #5B2EBF 0%, #8B5CF6 50%, #D9D2FF 100%)",
      },
      borderRadius: {
        card: "12px",
        control: "6px",
      },
      keyframes: {
        drift: {
          "0%, 100%": { transform: "translate(0, 0)" },
          "50%": { transform: "translate(-3%, 2%)" },
        },
      },
      animation: {
        drift: "drift 25s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
