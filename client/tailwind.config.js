/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        condensed: ['"Barlow Condensed"', 'sans-serif'],
        body: ['Barlow', 'sans-serif'],
        mono: ['"Share Tech Mono"', 'monospace'],
      },
      colors: {
        navy: {
          DEFAULT: '#0b0f1a',
          2: '#111827',
          3: '#1a2235',
          4: '#1f2d42',
        },
        forest: {
          DEFAULT: '#1a4731',
          light: '#2d6b4a',
          deep: '#0f2e1f',
        },
        crimson: {
          DEFAULT: '#b91c1c',
          light: '#dc2626',
          dark: '#7f1d1d',
        },
        gold: {
          DEFAULT: '#c8941a',
          light: '#e6ab20',
          bright: '#f0c040',
          dim: '#a07514',
        },
        steel: {
          DEFAULT: '#94a3b8',
          2: '#64748b',
          3: '#475569',
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.8s ease forwards',
        'fade-in': 'fadeIn 1s ease forwards',
        'slide-right': 'slideRight 0.8s ease forwards',
        'truck-roll': 'truckRoll 20s linear infinite',
        'stripe-move': 'stripeMove 2s linear infinite',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(32px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        slideRight: {
          from: { opacity: '0', transform: 'translateX(-24px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
        truckRoll: {
          from: { transform: 'translateX(-120%)' },
          to: { transform: 'translateX(120vw)' },
        },
        stripeMove: {
          from: { backgroundPosition: '0 0' },
          to: { backgroundPosition: '40px 0' },
        },
      },
    },
  },
  plugins: [],
}
