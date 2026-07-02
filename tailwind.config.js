/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "surface-tint": "#006b58",
        "error": "#ba1a1a",
        "on-secondary-fixed-variant": "#7a2f00",
        "inverse-surface": "#34302b",
        "on-error": "#ffffff",
        "tertiary": "#5f5e5e",
        "outline-variant": "#bbcac3",
        "error-container": "#ffdad6",
        "surface-bright": "#fff8f3",
        "on-tertiary-container": "#434242",
        "on-tertiary": "#ffffff",
        "surface-container": "#FAF6F0",
        "surface-container-low": "#F3EDE6",
        "surface-container-high": "#E7DDD2",
        "on-primary-container": "#004c3e",
        "tertiary-container": "#b1afaf",
        "secondary": "#a04100",
        "on-secondary-container": "#682700",
        "primary-container": "#27c5a5",
        "on-primary-fixed": "#002019",
        "outline": "#6c7a75",
        "on-primary": "#ffffff",
        "on-secondary-fixed": "#351000",
        "tertiary-fixed": "#e5e2e1",
        "surface": "#fff8f3",
        "on-tertiary-fixed": "#1b1b1c",
        "primary": "#006b58",
        "secondary-container": "#fe8443",
        "primary-fixed-dim": "#4bddbc",
        "on-error-container": "#93000a",
        "background": "#FAF6F0",
        "inverse-primary": "#4bddbc",
        "on-primary-fixed-variant": "#005142",
        "secondary-fixed-dim": "#ffb693",
        "on-background": "#1e1b17",
        "surface-container-highest": "#e9e1da",
        "on-tertiary-fixed-variant": "#474746",
        "surface-variant": "#e9e1da",
        "surface-container-lowest": "#ffffff",
        "on-surface-variant": "#3c4a45",
        "on-secondary": "#ffffff",
        "on-surface": "#1e1b17",
        "primary-fixed": "#6dfad7",
        "tertiary-fixed-dim": "#c8c6c5",
        "surface-dim": "#e1d9d1",
        "inverse-on-surface": "#f8efe8",
        "secondary-fixed": "#ffdbcc"
      },
      borderRadius: {
        "DEFAULT": "0.125rem",
        "lg": "0.5rem",
        "xl": "1rem",
        "2xl": "1.5rem",
        "3xl": "2.5rem",
        "full": "9999px"
      },
      spacing: {
        "margin-desktop": "48px",
        "margin-mobile": "16px",
        "gutter": "24px",
        "xxl": "48px",
        "container-max": "1280px"
      },
      fontFamily: {
        "body": ["Inter", "sans-serif"],
        "h1": ["Plus Jakarta Sans", "Inter", "sans-serif"],
        "h2": ["Plus Jakarta Sans", "Inter", "sans-serif"],
        "h3": ["Plus Jakarta Sans", "Inter", "sans-serif"]
      },
      fontSize: {
        "h1": ["48px", { "lineHeight": "1.2", "letterSpacing": "-0.02em", "fontWeight": "700" }],
        "h2": ["36px", { "lineHeight": "1.3", "fontWeight": "700" }],
        "h3": ["24px", { "lineHeight": "1.4", "fontWeight": "600" }],
        "body": ["16px", { "lineHeight": "1.6", "fontWeight": "400" }],
        "caption": ["14px", { "lineHeight": "1.4", "letterSpacing": "0.01em", "fontWeight": "400" }]
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/container-queries'),
  ],
}
