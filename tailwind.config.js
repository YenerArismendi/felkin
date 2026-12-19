/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
        hand: ['"Caveat"', 'cursive'],
      },
      colors: {
        midnight: {
          950: '#07090F',
          900: '#0B101B',
          800: '#131B2E',
          700: '#1E2942',
        },
        warm: {
          gold: '#F6C46D',
          peach: '#FFAD85',
          coral: '#FF7D6B',
          rose: '#F4729A',
          cream: '#FFF6EB',
        },
      },
    },
  },
  plugins: [],
};

