/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  // NOTE: Update this to include the paths to all of your component files.
  content: [
    './src/app/**/*.{js,jsx,ts,tsx}',
    './src/components/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      // Values come from src/constants/palette.ts through ThemeScope.
      colors: {
        page: 'rgb(var(--page) / <alpha-value>)',
        surface: 'rgb(var(--surface) / <alpha-value>)',
        raised: 'rgb(var(--raised) / <alpha-value>)',
        line: 'rgb(var(--line) / <alpha-value>)',
        ink: 'rgb(var(--ink) / <alpha-value>)',
        muted: 'rgb(var(--muted) / <alpha-value>)',
        brand: 'rgb(var(--brand) / <alpha-value>)',
        'on-brand': 'rgb(var(--on-brand) / <alpha-value>)',
        link: 'rgb(var(--link) / <alpha-value>)',
        positive: 'rgb(var(--positive) / <alpha-value>)',
        spend: 'rgb(var(--spend) / <alpha-value>)',
        'on-spend': 'rgb(var(--on-spend) / <alpha-value>)',
        warn: 'rgb(var(--warn) / <alpha-value>)',
        danger: 'rgb(var(--danger) / <alpha-value>)',
      },
      // Android needs one family name per weight, so weights are separate families.
      fontFamily: {
        sans: ['FamiljenGrotesk_400Regular'],
        'sans-md': ['FamiljenGrotesk_500Medium'],
        'sans-bd': ['FamiljenGrotesk_700Bold'],
      },
    },
  },
  plugins: [],
};
