import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        background: {
          deep: '#0A0A0A',
          elevated: '#141414',
          overlay: 'rgba(10, 10, 10, 0.85)',
        },
        foreground: {
          primary: '#F5F0E8',
          muted: '#A89F93',
          inverse: '#0A0A0A',
        },
        accent: {
          gold: {
            primary: '#C9A84C',
            dim: '#9D7F2E',
            light: '#E8D4A0',
            glow: 'rgba(201, 168, 76, 0.4)',
          },
          saffron: {
            primary: '#E67E22',
            dim: '#C0651A',
            light: '#F39C12',
            glow: 'rgba(230, 126, 34, 0.3)',
          },
        },
        glass: {
          background: 'rgba(20, 20, 20, 0.72)',
          border: 'rgba(201, 168, 76, 0.18)',
          highlight: 'rgba(255, 255, 255, 0.03)',
          shadow: 'rgba(0, 0, 0, 0.4)',
        },
      },
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],
        body: ['DM Sans', 'system-ui', 'sans-serif'],
      },
      animation: {
        'shimmer': 'shimmer 2s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s ease-in-out infinite',
        'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.7s ease-out forwards',
      },
      keyframes: {
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      backdropBlur: {
        'xs': '2px',
        'xl': '24px',
        '2xl': '40px',
      },
      boxShadow: {
        'glow-gold': '0 0 40px rgba(201, 168, 76, 0.25)',
        'glow-saffron': '0 0 40px rgba(230, 126, 34, 0.2)',
        'inner-glow': 'inset 0 1px 0 rgba(255, 255, 255, 0.05)',
        'card': '0 20px 50px rgba(0, 0, 0, 0.5)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
    },
  },
  plugins: [],
}

export default config