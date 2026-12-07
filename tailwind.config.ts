import type { Config } from 'tailwindcss';

export default {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Fraunces Variable"', 'Georgia', 'serif'],
        sans: ['"Outfit Variable"', 'system-ui', 'sans-serif'],
      },
      colors: {
        night: '#0a0c13',
        petal: { 300: '#fcd34d', 400: '#fbbf24', 500: '#f59e0b', 600: '#ea580c' },
      },
      keyframes: {
        popIn: {
          '0%': { opacity: '0', transform: 'scale(0.4)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        pulseFast: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.08)' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(-6px)' },
          '75%': { transform: 'translateX(6px)' },
        },
        nudge: {
          '0%, 100%': { transform: 'translate(0,0)', opacity: '0.35' },
          '50%': { transform: 'translate(var(--nx,0), var(--ny,0))', opacity: '1' },
        },
        bob: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(8px)' },
        },
        rise: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'pop-in': 'popIn 0.18s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards',
        'pulse-fast': 'pulseFast 0.25s ease-in-out forwards',
        'spin-slow': 'spin 24s linear infinite',
        shake: 'shake 0.3s ease-in-out',
        nudge: 'nudge 1.4s ease-in-out infinite',
        bob: 'bob 1.8s ease-in-out infinite',
        rise: 'rise 0.5s ease-out both',
      },
    },
  },
  plugins: [],
} satisfies Config;
