/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./app.vue",
    "./error.vue",
  ],
  theme: {
    extend: {
      fontFamily: {
        // Fallbacks keep the layout close if the web font can't load (e.g. SF Mono on Apple devices instead of Courier).
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
        sans: ['"IBM Plex Sans"', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      colors: {
        term: {
          bg:   'oklch(0.14 0.008 150)',
          deep: 'oklch(0.10 0.008 150)',
          card: 'oklch(0.17 0.008 150)',
          line: 'oklch(0.25 0.020 150)',
          rule: 'oklch(0.34 0.020 150)',
          control: 'oklch(0.50 0.020 150)',
          dim:  'oklch(0.59 0.010 150)',
          mid:  'oklch(0.72 0.010 150)',
          fg:   'oklch(0.93 0.006 150)',
          acc:  'oklch(0.82 0.170 150)',
          accHi:'oklch(0.90 0.170 150)',
          warn: 'oklch(0.72 0.090 90)',
        },
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
