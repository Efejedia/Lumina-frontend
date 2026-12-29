import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#F7F3EA',
          50: '#FCFAF5',
          100: '#F7F3EA',
          200: '#EFE8D8',
          300: '#E4DBC5',
        },
        ink: { DEFAULT: '#1A1A17', soft: '#4A4A43', muted: '#85837A' },
        line: '#E5DECC',
        bottle: {
          DEFAULT: '#134634',
          50: '#EDF4F0',
          100: '#D3E5DB',
          200: '#A8CBB8',
          300: '#79AB92',
          400: '#4A8A6D',
          500: '#2A6B50',
          600: '#1B5640',
          700: '#134634',
          800: '#0E3727',
          900: '#0A271C',
        },
        amber: { 50: '#FBF3E1', 100: '#F3E2B6', 500: '#C98A2B', 700: '#8F5F14' },
        clay: { 50: '#FBEFEA', 100: '#F3D4C8', 500: '#B5522F', 700: '#8A3A1F' },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'Georgia', 'serif'],
      },
      boxShadow: {
        soft: '0 1px 2px rgba(26,26,23,.04), 0 8px 24px -12px rgba(26,26,23,.12)',
        lift: '0 2px 4px rgba(26,26,23,.05), 0 18px 40px -16px rgba(19,70,52,.35)',
      },
      keyframes: {
        blink: { '0%, 80%, 100%': { opacity: '.25', transform: 'translateY(0)' }, '40%': { opacity: '1', transform: 'translateY(-2px)' } },
        float: { '0%, 100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-6px)' } },
        fadeUp: { '0%': { opacity: '0', transform: 'translateY(14px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        pulseRing: { '0%': { transform: 'scale(1)', opacity: '.5' }, '100%': { transform: 'scale(2.2)', opacity: '0' } },
      },
      animation: {
        blink: 'blink 1.2s infinite ease-in-out',
        float: 'float 6s ease-in-out infinite',
        'fade-up': 'fadeUp .7s cubic-bezier(.22,1,.36,1) both',
        'pulse-ring': 'pulseRing 1.8s ease-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
