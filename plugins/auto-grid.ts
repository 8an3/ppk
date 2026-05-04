import plugin from "tailwindcss/plugin"

export default plugin(function ({ matchUtilities, addUtilities }) {
  matchUtilities(
    {
      'grid-plow': (value) => ({
        display: 'grid',
        'grid-template-columns': `repeat(auto-fill, minmax(min(100%, ${value}), 1fr))`,
      }),
    },
    {
      values: {
        sm: "150px",
        md: "300px",
        lg: "500px",
        xl: "700px",
        "2xl": "900px",
        "3xl": "1100px",
        "4xl": "1300px",
        "5xl": "1500px",
        "6xl": "1800px",
      },
      supportsNegativeValues: false,
    }
  )

  addUtilities({
    ".plow-gap-tight": { gap: "0.5rem" },
    ".plow-gap-default": { gap: "1.5rem" },
    ".plow-gap-loose": { gap: "3rem" },
    ".plow-gap-roomy": { gap: "5rem" },
  })
})