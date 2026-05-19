/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./App.tsx', './src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: '#0A0A0A',
        card: '#1A1A1A',
        border: '#2A2A2A',
        accent: '#7C3AED',
        'accent-foreground': '#FFFFFF',
        foreground: '#FFFFFF',
        'muted-foreground': '#71717A',
        muted: '#A1A1AA',
        destructive: '#EF4444',
      },
    },
  },
  plugins: [],
};
