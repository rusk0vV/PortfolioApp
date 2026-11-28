/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  corePlugins: {
    preflight: false,
    textColor: false,
    backgroundColor: false,
    borderColor: false,
    fontFamily: false,
    fontSize: false,
    fontWeight: false,
    letterSpacing: false,
    lineHeight: false,
    boxShadow: false,
  },
  theme: {
    extend: {},
  },
  plugins: [],
};
