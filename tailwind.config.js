/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Palet Neo-Brutalist Cream / Offbrand
        cream: {
          50: '#f4efe6',  // Offbrand Cream
          100: '#e8e2d7', // Slightly darker cream
        },
        offbrand: {
          green: '#4ade80',
          blue: '#38bdf8',
          orange: '#f97316',
          dark: '#1c1c1c',
        },
        slate: {
          900: '#111827', // Gray 900
          800: '#374151', // Gray 700
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Tourney', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      transitionTimingFunction: {
        expo: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
}
