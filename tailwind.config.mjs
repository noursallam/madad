/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      fontFamily: {
        grotesk: ["Grotesk", "sans-serif"],
        alexandria: ["Alexandria", "sans-serif"],
        sans: ["Alexandria", "Grotesk", "sans-serif"],
      },
      fontWeight: {
        light: 300,
        regular: 400,
        medium: 500,
        semibold: 600,
        bold: 700,
        extrabold: 800,
      },
      colors: {
        orange: "var(--orange)",
        "orange-light": "var(--orange-light)",
        "orange-dark": "var(--orange-dark)",
        "blue-dark": "var(--blue-dark)",
        "blue-darker": "var(--blue-darker)",
        "blue-navy": "var(--blue-navy)",
        black: "var(--black)",
        dark: "var(--dark)",
        white: "var(--white)",
        accent: "var(--accent)",
      },
    },
  },
  plugins: [],
};
