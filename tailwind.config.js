/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: {
          50: '#FDFBF7',
          100: '#FAF7F0',
          200: '#F3EDE1',
          300: '#EAE1CF',
        },
        champagne: {
          200: '#EFE0BE',
          300: '#E3CFA5',
          400: '#D4B87E',
          500: '#C9A96A',
          600: '#B08D57',
          700: '#8F6E3D',
        },
        charcoal: {
          700: '#3A362F',
          800: '#2A2722',
          900: '#1C1A17',
          950: '#121110',
        },
        beige: {
          100: '#F0E9DC',
          200: '#E8DFD0',
          300: '#DCCFB8',
        },
        royal: {
          800: '#641A24',
          900: '#49121A',
        },
        earth: {
          400: '#9C8B6E',
          500: '#7D6E52',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        crest: ['Cinzel', '"Cormorant Garamond"', 'serif'],
        body: ['Jost', 'Avenir', 'Helvetica', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.32em',
      },
      transitionTimingFunction: {
        luxe: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        slowZoom: {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.08)' },
        },
      },
      animation: {
        shimmer: 'shimmer 3s linear infinite',
        slowZoom: 'slowZoom 18s ease-out forwards',
      },
    },
  },
  plugins: [],
};
