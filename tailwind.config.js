/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./app.js"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: "rgb(var(--c-primary) / <alpha-value>)",
        secondary: "rgb(var(--c-primary) / <alpha-value>)",
        link: "rgb(var(--c-link) / <alpha-value>)",
        "electric-blue": "rgb(var(--c-electric) / <alpha-value>)",
        "deep-navy": "rgb(var(--c-footer) / <alpha-value>)",
        muted: "rgb(var(--c-muted) / <alpha-value>)",
        tertiary: "#E5E7EB",
        neutral: "#FFFFFF",
        surface: "rgb(var(--c-surface) / <alpha-value>)",
        "surface-subtle": "rgb(var(--c-surface-subtle) / <alpha-value>)",
        "on-surface": "rgb(var(--c-on-surface) / <alpha-value>)",
        error: "#D92D20",
        border: "rgb(var(--c-border) / <alpha-value>)",
      },
      borderRadius: {
        none: "0px",
        sm: "4px",
        md: "8px",
        lg: "12px",
        xl: "16px",
        full: "9999px",
      },
      spacing: {
        xs: "4px",
        sm: "16px",
        md: "20px",
        lg: "24px",
        xl: "40px",
        gutter: "16px",
        section: "64px",
      },
      fontFamily: {
        headline: ['"Inter"', "sans-serif"],
        body: ['"Inter"', "sans-serif"],
        label: ['"Inter"', "sans-serif"],
        caption: ['"Inter"', "sans-serif"],
      },
      fontSize: {
        "headline-display": [
          "48px",
          {
            lineHeight: "58px",
            letterSpacing: "-0.02em",
            fontWeight: "700",
          },
        ],
        "headline-display-mobile": [
          "32px",
          {
            lineHeight: "40px",
            letterSpacing: "-0.02em",
            fontWeight: "700",
          },
        ],
        "headline-lg": [
          "39px",
          {
            lineHeight: "48px",
            letterSpacing: "-0.144px",
            fontWeight: "600",
          },
        ],
        "headline-lg-mobile": [
          "30px",
          {
            lineHeight: "38px",
            letterSpacing: "-0.1px",
            fontWeight: "600",
          },
        ],
        "headline-md": [
          "32px",
          {
            lineHeight: "38px",
            letterSpacing: "-0.12px",
            fontWeight: "400",
          },
        ],
        "headline-sm": [
          "26px",
          { lineHeight: "31px", letterSpacing: "0px", fontWeight: "400" },
        ],
        "body-lg": [
          "21px",
          {
            lineHeight: "32px",
            letterSpacing: "0.231px",
            fontWeight: "400",
          },
        ],
        "body-md": [
          "16px",
          { lineHeight: "24px", letterSpacing: "0px", fontWeight: "400" },
        ],
        "body-sm": [
          "14px",
          { lineHeight: "20px", letterSpacing: "0px", fontWeight: "400" },
        ],
        "label-lg": [
          "16px",
          { lineHeight: "20px", letterSpacing: "0px", fontWeight: "400" },
        ],
        "label-md": [
          "14px",
          { lineHeight: "18px", letterSpacing: "0px", fontWeight: "400" },
        ],
        "label-sm": [
          "12px",
          {
            lineHeight: "16px",
            letterSpacing: "0.02em",
            fontWeight: "400",
          },
        ],
        caption: [
          "12px",
          { lineHeight: "16px", letterSpacing: "0px", fontWeight: "400" },
        ],
      },
      transitionDuration: {
        "state-change": "150ms",
        "surface-enter": "240ms",
      },
      transitionTimingFunction: {
        "state-change": "ease-out",
        "surface-enter": "cubic-bezier(0.2, 0, 0, 1)",
      },
    },
  },
};
