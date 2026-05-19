import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx,mdx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.25rem",
        sm: "1.5rem",
        lg: "2rem",
        xl: "2.5rem",
      },
      screens: {
        "2xl": "1440px",
      },
    },
    extend: {
      colors: {
        // NOAH semantic tokens
        ink: {
          DEFAULT: "#111111",
          900: "#0B0B0C",
          800: "#111214",
          700: "#1A1B1E",
          600: "#2A2B2F",
        },
        paper: {
          DEFAULT: "#FAF4F2",
          50: "#FFFCFB",
          100: "#FAF4F2",
          200: "#F1E9E6",
          300: "#E4D8D4",
        },
        muted: {
          DEFAULT: "#555555",
          fg: "#6B6B6B",
        },
        line: {
          DEFAULT: "#E6DFDC",
          dark: "#26272B",
        },
        brand: {
          DEFAULT: "#C8102E",
          50: "#FFF1F3",
          100: "#FFD9DD",
          200: "#FFB2BA",
          300: "#F87382",
          400: "#E63B4F",
          500: "#C8102E",
          600: "#A6091F",
          700: "#7E0518",
          glow: "rgba(200, 16, 46, 0.35)",
        },
        // shadcn-style
        background: "#FAF4F2",
        foreground: "#111111",
        card: "#FFFCFB",
        "card-foreground": "#111111",
        primary: {
          DEFAULT: "#C8102E",
          foreground: "#FFFFFF",
        },
        secondary: {
          DEFAULT: "#111214",
          foreground: "#FAF4F2",
        },
        accent: {
          DEFAULT: "#F1E9E6",
          foreground: "#111111",
        },
        destructive: {
          DEFAULT: "#B00020",
          foreground: "#FFFFFF",
        },
        border: "#E6DFDC",
        input: "#E6DFDC",
        ring: "#C8102E",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      fontSize: {
        // Editorial scale
        "label": ["0.75rem", { lineHeight: "1.2", letterSpacing: "0.18em", fontWeight: "600" }],
        "body-sm": ["0.875rem", { lineHeight: "1.6", letterSpacing: "0", fontWeight: "400" }],
        "body": ["1rem", { lineHeight: "1.7", letterSpacing: "0", fontWeight: "400" }],
        "body-lg": ["1.125rem", { lineHeight: "1.65", letterSpacing: "0", fontWeight: "400" }],
        "lead": ["1.25rem", { lineHeight: "1.6", letterSpacing: "-0.005em", fontWeight: "400" }],
        "h4": ["1.25rem", { lineHeight: "1.35", letterSpacing: "-0.005em", fontWeight: "600" }],
        "h3": ["1.5rem", { lineHeight: "1.3", letterSpacing: "-0.01em", fontWeight: "600" }],
        "h2": ["clamp(2rem, 4vw, 3rem)", { lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "700" }],
        "h1": ["clamp(2.75rem, 6vw, 4.5rem)", { lineHeight: "1.02", letterSpacing: "-0.03em", fontWeight: "700" }],
        "display": ["clamp(3.5rem, 9vw, 7.5rem)", { lineHeight: "0.96", letterSpacing: "-0.04em", fontWeight: "800" }],
      },
      spacing: {
        section: "clamp(4rem, 9vw, 8rem)",
        "section-lg": "clamp(6rem, 12vw, 10rem)",
        gutter: "1.5rem",
      },
      maxWidth: {
        container: "1200px",
        "container-lg": "1320px",
        "container-xl": "1440px",
        prose: "65ch",
      },
      borderRadius: {
        sm: "0.125rem",
        DEFAULT: "0.25rem",
        md: "0.375rem",
        lg: "0.5rem",
        xl: "0.75rem",
        "2xl": "1rem",
      },
      boxShadow: {
        soft: "0 4px 20px rgba(17, 17, 17, 0.05)",
        card: "0 10px 30px -12px rgba(17, 17, 17, 0.10)",
        "card-hover": "0 24px 60px -20px rgba(17, 17, 17, 0.18)",
        glow: "0 0 0 1px rgba(200,16,46,0.20), 0 18px 60px -14px rgba(200,16,46,0.35)",
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out forwards",
        "fade-up": "fadeUp 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        "marquee": "marquee 35s linear infinite",
        "pulse-slow": "pulseSlow 4s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        pulseSlow: {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
      },
      backgroundImage: {
        "noise":
          "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.45 0'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.45'/></svg>\")",
        "spotlight":
          "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(200,16,46,0.12), transparent 60%)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
