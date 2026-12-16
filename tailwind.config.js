/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        warm: {
          50: '#F7F2E9',
          100: '#F0E8DB',
          200: '#E5D7C2',
          300: '#D5C0A2',
          800: '#2A2723',
          900: '#1A1816',
          950: '#0F0E0D',
        },
        cobalt: {
          50: '#FDF2EC',
          100: '#FBE5D9',
          200: '#F4C9B2',
          300: '#E9A585',
          400: '#D97D58',
          500: '#CA6540',
          600: '#B84E2E',
          700: '#963B25',
          800: '#74301F',
          900: '#5E291D',
          950: '#35160F',
        },
        violetAccent: {
          50: '#F1F4EC',
          100: '#E3E9DA',
          200: '#CAD6BB',
          300: '#AFC196',
          400: '#8EA575',
          500: '#748C5D',
          600: '#5D744B',
          700: '#495D3D',
          800: '#394A32',
          900: '#2B3927',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
        display: ['Cal Sans', 'Plus Jakarta Sans', 'Inter', 'sans-serif'],
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        }
      },
      boxShadow: {
        'subtle-lift': '0 10px 30px -10px rgba(0, 0, 0, 0.08), 0 4px 6px -2px rgba(0, 0, 0, 0.04)',
        'cobalt-glow': '0 0 25px -5px rgba(184, 78, 46, 0.24)',
        'card-hover': '0 20px 40px -15px rgba(184, 78, 46, 0.12), 0 0 0 1px rgba(184, 78, 46, 0.15)',
      }
    },
  },
  plugins: [],
}
