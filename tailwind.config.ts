import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Cosmic WASL Palette
        "cosmic-navy": "#10182F",
        "cosmic-rose": "#E65F91",
        "nebula-violet": "#8067C7",
        "pastel-mint": "#A8D8C0",
        "soft-tangerine": "#F4A261",
        starlight: "#F7E7C6",
        "moon-white": "#F8F7F4",

        // Legacy wasl-* classes (keep for backward compat)
        wasl: {
          navy: {
            900: "#101B37",
            950: "#0A0F1E",
          },
          pink: {
            300: "#F5A7C6",
            400: "#ED75A6",
            500: "#E65F91",
            600: "#D33F76",
            700: "#B42A5C",
            800: "#95264E",
            900: "#7E2445",
            950: "#3D0A23",
          },
          lavender: {
            500: "#8067C7",
          },
        },

        // Destination theme CSS variables
        dest: {
          accent: "var(--dest-accent)",
          "accent-hover": "var(--dest-accent-hover)",
          secondary: "var(--dest-secondary)",
          glow: "var(--dest-glow)",
          gradient1: "var(--dest-grad-1)",
          gradient2: "var(--dest-grad-2)",
          surface: "var(--dest-surface)",
          border: "var(--dest-border)",
        },
      },

      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        arabic: ["var(--font-cairo)", "system-ui", "sans-serif"],
        display: ["var(--font-outfit)", "var(--font-cairo)", "sans-serif"],
      },

      backgroundImage: {
        "cosmic-gradient":
          "linear-gradient(135deg, #10182F 0%, #1A2A50 50%, #0F0D1E 100%)",
        "rose-glow":
          "radial-gradient(circle, rgba(230,95,145,0.3) 0%, transparent 70%)",
        "violet-glow":
          "radial-gradient(circle, rgba(128,103,199,0.3) 0%, transparent 70%)",
      },

      boxShadow: {
        glow: "0 0 24px -6px var(--dest-glow, rgba(230, 95, 145, 0.3))",
        "glow-lg":
          "0 0 48px -12px var(--dest-glow, rgba(230, 95, 145, 0.4))",
        "cosmic-card": "0 8px 32px -8px rgba(16, 24, 47, 0.12)",
        "cosmic-dark": "0 8px 40px -8px rgba(0, 0, 0, 0.5)",
        "card-hover": "0 16px 48px -12px rgba(16, 24, 47, 0.18)",
      },

      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
        "4xl": "2rem",
      },

      animation: {
        "spin-slow": "spin 20s linear infinite",
        float: "float 6s ease-in-out infinite",
        "pulse-glow": "pulse-glow 3s ease-in-out infinite",
        twinkle: "twinkle 3s ease-in-out infinite",
        fadeIn: "fadeIn 0.5s ease forwards",
        fadeInUp: "fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        slideInRight:
          "slideInRight 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        slideDown: "slideDown 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        orbitPulse: "orbitPulse 2.5s ease-in-out infinite",
      },

      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 8px 2px var(--dest-glow)" },
          "50%": { boxShadow: "0 0 24px 8px var(--dest-glow)" },
        },
        twinkle: {
          "0%, 100%": { opacity: "0.2", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.3)" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        fadeInUp: {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        slideInRight: {
          from: { opacity: "0", transform: "translateX(32px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        slideDown: {
          from: { opacity: "0", transform: "translateY(-12px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        orbitPulse: {
          "0%, 100%": { transform: "scale(1)", opacity: "0.6" },
          "50%": { transform: "scale(1.15)", opacity: "1" },
        },
      },

      transitionProperty: {
        theme: "background-color, border-color, color, fill, stroke, box-shadow",
      },
    },
  },
  plugins: [],
};

export default config;
