const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        canvas: token("canvas"),
        surface: token("surface"),
        line: token("line"),
        text: token("text"),
        muted: token("muted"),
        accent: token("accent"),
        onAccent: token("on-accent"),
        flag: token("flag"),
        band: token("band"),
      },
    },
  },
  plugins: [],
};
