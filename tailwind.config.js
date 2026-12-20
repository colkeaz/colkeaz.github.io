/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      "colors": {
        "surface-tint": "#00dbe9",
        "on-primary": "#00363a",
        "primary-fixed": "#7df4ff",
        "on-tertiary-container": "#5f5e60",
        "tertiary-container": "#dbd8db",
        "secondary": "#c8c6c7",
        "on-surface-variant": "#b9cacb",
        "surface-bright": "#2c3a4c",
        "tertiary": "#f8f4f7",
        "background": "#051424",
        "on-error": "#690005",
        "on-tertiary-fixed-variant": "#474649",
        "on-secondary": "#313031",
        "surface-variant": "#273647",
        "surface-container-low": "#0d1c2d",
        "outline": "#849495",
        "error-container": "#93000a",
        "primary": "#dbfcff",
        "on-error-container": "#ffdad6",
        "error": "#ffb4ab",
        "surface-dim": "#051424",
        "surface-container-highest": "#273647",
        "on-background": "#d4e4fa",
        "on-tertiary-fixed": "#1b1b1d",
        "surface": "#051424",
        "inverse-on-surface": "#233143",
        "on-secondary-fixed-variant": "#474647",
        "on-secondary-container": "#bab8b9",
        "secondary-fixed": "#e5e2e3",
        "secondary-fixed-dim": "#c8c6c7",
        "primary-container": "#00f0ff",
        "on-primary-fixed": "#002022",
        "outline-variant": "#3b494b",
        "on-primary-fixed-variant": "#004f54",
        "tertiary-fixed": "#e4e2e4",
        "inverse-primary": "#006970",
        "inverse-surface": "#d4e4fa",
        "on-secondary-fixed": "#1c1b1c",
        "surface-container-lowest": "#010f1f",
        "on-surface": "#d4e4fa",
        "tertiary-fixed-dim": "#c8c6c8",
        "surface-container": "#122131",
        "secondary-container": "#4a494a",
        "surface-container-high": "#1c2b3c",
        "on-tertiary": "#303032",
        "on-primary-container": "#006970",
        "primary-fixed-dim": "#00dbe9"
      },
      "maxWidth": {
        "container-max": "100%"
      },
      "borderRadius": {
        "DEFAULT": "0.125rem",
        "lg": "0.25rem",
        "xl": "0.5rem",
        "full": "0.75rem"
      },
      "spacing": {
        "container-max": "1440px",
        "gutter": "40px",
        "margin-mobile": "24px",
        "section-gap": "160px",
        "stack-gap": "48px"
      },
      "fontFamily": {
        "display-lg-mobile": ["Montserrat"],
        "display-lg": ["Montserrat"],
        "body-md": ["Inter"],
        "headline-sm": ["Montserrat"],
        "headline-md": ["Montserrat"],
        "body-lg": ["Inter"],
        "label-mono": ["Geist"]
      },
      "fontSize": {
        "display-lg-mobile": ["40px", { "lineHeight": "48px", "letterSpacing": "-0.02em", "fontWeight": "800" }],
        "display-lg": ["64px", { "lineHeight": "72px", "letterSpacing": "-0.02em", "fontWeight": "800" }],
        "body-md": ["16px", { "lineHeight": "24px", "fontWeight": "400" }],
        "headline-sm": ["24px", { "lineHeight": "32px", "fontWeight": "600" }],
        "headline-md": ["32px", { "lineHeight": "40px", "fontWeight": "700" }],
        "body-lg": ["18px", { "lineHeight": "28px", "fontWeight": "400" }],
        "label-mono": ["14px", { "lineHeight": "20px", "letterSpacing": "0.05em", "fontWeight": "500" }]
      }
    }
  },
  plugins: [],
}
