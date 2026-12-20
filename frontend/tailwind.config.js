/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: '#fff4df',
        ink: '#1d1a2b',
        sun: '#ffcf3f',
        tomato: '#ff6b5b',
        grass: '#9be7a8',
        'grass-dark': '#2f9e52',
        sky: '#9fc9ff',
        cloud: '#e8e2d4',
        bubblegum: '#ff9ec7',
        panel: 'var(--panel)',
        line: 'var(--line)',
        muted: 'var(--muted)',
      },
      fontFamily: {
        display: ['"Bagel Fat One"', '"Arial Rounded MT Bold"', 'sans-serif'],
        sans: ['Gabarito', '"Trebuchet MS"', 'sans-serif'],
        mono: ['"Courier Prime"', 'ui-monospace', 'monospace'],
      },
      animation: {
        'flood-in': 'floodIn 0.9s ease-out forwards',
        'score-tick': 'scoreTick 0.7s cubic-bezier(0.2, 0.8, 0.2, 1) forwards',
        'panel-expand': 'panelExpand 0.25s ease-out forwards',
      },
      keyframes: {
        floodIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scoreTick: {
          '0%': { opacity: '0', transform: 'translateY(0.4em)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        panelExpand: {
          '0%': { opacity: '0', maxHeight: '0' },
          '100%': { opacity: '1', maxHeight: '40rem' },
        },
      },
    },
  },
  plugins: [],
}
