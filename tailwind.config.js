/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#12233B",
          soft: "#1B3350",
        },
        parchment: {
          DEFAULT: "#F5F0E6",
          dark: "#ECE4D3",
        },
        gold: {
          DEFAULT: "#B8873A",
          soft: "#C99E52",
          deep: "#8F6829",
        },
        slate950: "#0E1116",
        slate900: "#141A22",
        slate800: "#1D2530",
        // semantic tokens driven by CSS variables
        surface: "rgb(var(--surface) / <alpha-value>)",
        "surface-2": "rgb(var(--surface-2) / <alpha-value>)",
        "surface-3": "rgb(var(--surface-3) / <alpha-value>)",
        content: "rgb(var(--content) / <alpha-value>)",
        "content-soft": "rgb(var(--content-soft) / <alpha-value>)",
        "content-mute": "rgb(var(--content-mute) / <alpha-value>)",
        line: "rgb(var(--line) / <alpha-value>)",
        accent: "rgb(var(--accent) / <alpha-value>)",
        "accent-soft": "rgb(var(--accent-soft) / <alpha-value>)",
      },
      fontFamily: {
        display: ['"Fraunces"', "Georgia", "serif"],
        serif: ['"Newsreader"', "Georgia", "serif"],
        sans: ['"Libre Franklin"', "system-ui", "sans-serif"],
      },
      maxWidth: {
        prose: "68ch",
        shell: "1200px",
      },
      boxShadow: {
        card: "0 1px 2px rgb(18 35 59 / 0.04), 0 8px 24px -12px rgb(18 35 59 / 0.12)",
        lift: "0 8px 40px -16px rgb(18 35 59 / 0.28)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "200% 0" },
          "100%": { backgroundPosition: "-200% 0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s cubic-bezier(0.16,1,0.3,1) both",
      },
    },
  },
  plugins: [],
};
