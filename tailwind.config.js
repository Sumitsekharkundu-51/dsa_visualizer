/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        mono: ['"JetBrains Mono"', 'monospace'],
        display: ['"Syne"', 'sans-serif'],
        body: ['"DM Sans"', 'sans-serif'],
      },
      colors: {
        bg: { primary: '#0a0a0f', secondary: '#0f0f1a', card: '#13131f', hover: '#1a1a2e' },
        accent: { cyan: '#00d4ff', purple: '#8b5cf6', green: '#10d97a', yellow: '#fbbf24', red: '#f43f5e', orange: '#fb923c' },
        border: { dim: '#1e1e3a', bright: '#2d2d5a' },
      },
    },
  },
  plugins: [],
};
