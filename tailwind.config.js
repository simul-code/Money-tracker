/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: '#0a0908',
        panel: '#151214',
        surface: '#1d181a',
        gold: {
          DEFAULT: '#f5c518',
          light: '#ffe566',
          dark: '#b8860b',
        },
        crimson: {
          DEFAULT: '#e01b3c',
          dark: '#9f0f28',
          light: '#ff4d65',
        },
        neon: '#22ff88',
      },
      fontFamily: {
        display: ['Impact', 'Arial Black', 'Haettenschweiler', 'sans-serif'],
        sans: ['Segoe UI', 'system-ui', '-apple-system', 'Noto Sans Bengali', 'sans-serif'],
      },
      boxShadow: {
        gold: '0 0 24px rgba(245, 197, 24, 0.35)',
        'gold-lg': '0 0 44px rgba(245, 197, 24, 0.5)',
        crimson: '0 0 24px rgba(224, 27, 60, 0.4)',
        neon: '0 0 20px rgba(34, 255, 136, 0.4)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        floaty: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 18px rgba(245,197,24,0.35)' },
          '50%': { boxShadow: '0 0 40px rgba(245,197,24,0.75)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        marquee: 'marquee 26s linear infinite',
        shimmer: 'shimmer 2.2s linear infinite',
        floaty: 'floaty 3.5s ease-in-out infinite',
        pulseGlow: 'pulseGlow 2.2s ease-in-out infinite',
        slideUp: 'slideUp 0.4s ease-out both',
      },
    },
  },
  plugins: [],
};
