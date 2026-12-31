import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        card: 'var(--card)',
        'card-foreground': 'var(--card-foreground)',
        border: 'var(--border)',
        surface: 'var(--surface)',
        elevated: 'var(--elevated)',
        primary: {
          DEFAULT: 'var(--primary)',
          hover: 'var(--primary-hover)',
          light: '#FF8C35',
          dark: '#CC5500',
        },
        copper: {
          50: '#FFF5EC',
          100: '#FFE8D1',
          200: '#FFD0A3',
          300: '#FFB36A',
          400: '#FF8C35',
          500: '#FF7900',
          600: '#E56A00',
          700: '#CC5500',
          800: '#A34300',
          900: '#7A3200',
        },
        graphite: {
          50: '#F6F5F2',
          100: '#ECEAE4',
          200: '#DFDDD7',
          700: '#383838',
          800: '#222325',
          900: '#181818',
          950: '#101112',
        },
        accent: {
          copper: '#FF8C35',
          slate: '#8E95A0',
          success: '#3EA27A',
          warning: '#D7A23B',
          error: '#D05D58',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        heading: ['var(--font-space)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-jetbrains)', 'monospace'],
      },
      boxShadow: {
        'editorial-sm': '0 4px 16px rgba(0, 0, 0, 0.24)',
        'editorial-md': '0 12px 32px rgba(0, 0, 0, 0.36)',
      },
      animation: {
        'shimmer': 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
      },
      backgroundImage: {
        'radial-gradient': 'radial-gradient(var(--tw-gradient-stops))',
        'conic-gradient': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
};

export default config;
