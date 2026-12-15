import type { Config } from 'tailwindcss';

// The game's own palette (ImpostorGame app/globals.css @theme), kept in sync by hand
// since this is a separate project: a card table at night, paper cards, coral for the impostor.
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        night: '#17130f',
        table: '#231e19',
        line: '#3a332c',
        paper: '#f3ebdd',
        chalk: '#a69a8b',
        coral: '#ff5a47',
        sage: '#9fd3c1',
      },
      fontFamily: {
        sans: ['var(--font-bricolage)', 'system-ui', 'sans-serif'],
      },
      transitionTimingFunction: {
        'out-soft': 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};

export default config;
