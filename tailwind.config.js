/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        dusk: { DEFAULT: '#0F1623', raised: '#162032', deep: '#0A0F18' },
        sand: { DEFAULT: '#EFE4D2', dim: '#A9A59C' },
        ember: { DEFAULT: '#F4B860', soft: '#F8D7A0' },
        horizon: 'rgb(239 228 210 / 0.16)',
      },
      fontFamily: {
        sans: ['"Alexandria Variable"', 'Alexandria', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
