/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        terminal: {
          bg:        '#0a0a0a',
          surface:   '#111111',
          raised:    '#161616',
          border:    '#1f1f1f',
          text:      '#d4d4d4',
          muted:     '#6b7280',
          green:     '#22c55e',
          'green-dim': '#16a34a',
          red:       '#ef4444',
          amber:     '#f59e0b',
        },
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', '"Fira Code"', 'ui-monospace', 'monospace'],
      },
      animation: {
        blink: 'blink 1s step-end infinite',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%':      { opacity: '0' },
        },
      },
    },
  },
  plugins: [],
};
