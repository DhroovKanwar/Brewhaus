/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#FAF4E9',
          deep: '#F0E3C8',
          dark: '#1D1410',
        },
        espresso: {
          50: '#F4EDE8',
          100: '#E3D2C4',
          200: '#C7A688',
          300: '#A87C5C',
          400: '#7A5540',
          500: '#5C3E2E',
          600: '#432D22',
          700: '#2E1F18',
          800: '#221712',
          900: '#160E0B',
        },
        coffee: '#6F4B3A',
        caramel: '#B9773F',
        gold: {
          DEFAULT: '#C89B4A',
          light: '#E4C687',
          dark: '#9C7530',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Manrope"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      borderRadius: {
        xl2: '1.25rem',
        '4xl': '2rem',
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(34, 23, 18, 0.25)',
        card: '0 4px 24px -6px rgba(34, 23, 18, 0.15)',
        glow: '0 0 0 1px rgba(200, 155, 74, 0.25), 0 8px 30px -8px rgba(200, 155, 74, 0.35)',
      },
      backgroundImage: {
        grain: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E\")",
      },
      animation: {
        'steam': 'steam 4s ease-in-out infinite',
        'float-slow': 'floaty 6s ease-in-out infinite',
        'marquee': 'marquee 28s linear infinite',
      },
      keyframes: {
        steam: {
          '0%, 100%': { transform: 'translateY(0) scaleY(1)', opacity: '0.0' },
          '15%': { opacity: '0.55' },
          '50%': { transform: 'translateY(-22px) scaleY(1.15)', opacity: '0.35' },
          '85%': { opacity: '0.1' },
        },
        floaty: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};
