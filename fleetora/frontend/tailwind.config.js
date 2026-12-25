/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#10151D',
        slateDark: '#191F29',
        slateElevated: '#212936',
        gold: {
          DEFAULT: '#D5A64A',
          light: '#E4BF73',
          dark: '#B58932',
        },
        ivory: '#F4F4F0',
        muted: '#A7ADB7',
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        gold: '0 0 0 1px rgba(213, 166, 74, 0.28), 0 16px 40px -12px rgba(0, 0, 0, 0.65)',
        panel: '0 20px 50px -20px rgba(0, 0, 0, 0.7)',
      },
      letterSpacing: {
        ultra: '0.22em',
      },
    },
  },
  plugins: [],
};
