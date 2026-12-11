/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: {
          DEFAULT: '#FAF7F2',
          soft: '#F4EFE6',
          deep: '#EAE2D6',
        },
        indigo: {
          royal: '#231F42',
          deep: '#191633',
        },
        lilac: {
          soft: '#B8ADD2',
          mist: '#D9D2E9',
          dust: '#8F82B0',
        },
        gold: {
          champagne: '#C8A96E',
          antique: '#A6864B',
          pale: '#E3D3B3',
        },
        midnight: {
          navy: '#0B1021',
          sapphire: '#0F1C3F',
        },
        emerald: {
          moroccan: '#234237',
          jade: '#3A5A50',
        },
        amber: {
          desert: '#9E5B29',
          honey: '#C57B38',
        },
        charcoal: {
          ink: '#1A1822',
          muted: '#575264',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      letterSpacing: {
        maison: '0.28em',
        editorial: '0.16em',
        subtle: '0.08em',
      },
      opacity: {
        8: '0.08',
        12: '0.12',
        88: '0.88',
        92: '0.92',
      },
      backgroundImage: {
        'subtle-radial': 'radial-gradient(circle at center, var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
};
