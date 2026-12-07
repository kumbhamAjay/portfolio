import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        /* Warm ink scale — every step keeps R > G > B so the
           monochrome reads as deliberately warm, not default grey. */
        ink: {
          50:  "#FAF9F6",
          100: "#F4F2EC",
          200: "#E8E5DC",
          300: "#D4CFC3",
          400: "#A9A395",
          500: "#7E7869",
          600: "#5D584F",
          700: "#423D36",
          800: "#272420",
          900: "#171512",
          950: "#0D0C0A",
        },
        paper: "#FAF9F6",
        /* The single spend of boldness — restrained champagne,
           used only on status dots, hairlines and hover states. */
        accent: {
          DEFAULT: "#B8A47C",
          dim:     "#8F7E5C",
          deep:    "#6B5D42",
        },
        /* Back-compat alias so any stale primary-* class still resolves
           to the warm scale instead of blue. */
        primary: {
          50:  "#FAF9F6", 100: "#F4F2EC", 200: "#E8E5DC",
          300: "#D4CFC3", 400: "#A9A395", 500: "#7E7869",
          600: "#5D584F", 700: "#423D36", 800: "#272420",
          900: "#171512", 950: "#0D0C0A",
        },
      },
      fontFamily: {
        sans:    ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Iowan Old Style", "Georgia", "serif"],
        mono:    ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      fontSize: {
        /* Editorial display scale — tight leading, negative tracking */
        "display-sm": ["2.75rem", { lineHeight: "1.08", letterSpacing: "-0.02em" }],
        "display":    ["3.75rem", { lineHeight: "1.04", letterSpacing: "-0.022em" }],
        "display-lg": ["5rem",    { lineHeight: "0.98", letterSpacing: "-0.026em" }],
        "display-xl": ["6.75rem", { lineHeight: "0.94", letterSpacing: "-0.03em"  }],
        /* Mono eyebrow label */
        "label":      ["0.6875rem", { lineHeight: "1", letterSpacing: "0.14em" }],
      },
      letterSpacing: {
        tightest: "-0.03em",
        snug:     "-0.011em",
      },
      spacing: {
        section: "8.5rem",
      },
      maxWidth: {
        measure: "34rem",
        content: "72rem",
      },
      transitionTimingFunction: {
        "out-expo":  "cubic-bezier(0.16, 1, 0.3, 1)",
        "out-quint": "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        fadeInUp: {
          "0%":   { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        marquee: {
          "0%":   { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "fade-in-up": "fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        marquee:      "marquee 38s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
