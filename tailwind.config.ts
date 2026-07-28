import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        ink: '#050505',
        charcoal: '#101010',
        graphite: '#191919',
        gold: '#d4af37',
        pearl: '#e6e6e6',
        glass: 'rgba(255,255,255,0.08)',
        glow: '#c99d4d'
      },
      boxShadow: {
        luxe: '0 30px 90px rgba(0,0,0,0.35)',
        glow: '0 0 45px rgba(212,175,55,0.18)'
      },
      backgroundImage: {
        radialGlow: 'radial-gradient(circle at top, rgba(212,175,55,0.15), transparent 35%)',
        softGradient: 'linear-gradient(135deg, rgba(29,29,29,0.95) 0%, rgba(12,12,12,0.95) 100%)'
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Inter', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
};

export default config;
