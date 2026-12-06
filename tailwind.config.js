/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#070f1e',
          900: '#0B192C',
          850: '#0e2038',
          800: '#132845',
          700: '#1E3E62',
          600: '#2A5384',
          500: '#3D6F9E',
        },
        electric: {
          50: '#f0fdfa',
          100: '#ccfbf1',
          200: '#99f6e4',
          300: '#5eead4',
          400: '#2dd4bf',
          500: '#0d9488',
          600: '#0f766e',
          700: '#115e59',
        },
        accent: {
          cyan: '#2dd4bf',
          neon: '#5eead4',
          green: '#10B981',
          amber: '#F59E0B',
        },
        cyber: {
          950: '#060d0f',
          900: '#091316',
          850: '#0f1c20',
          800: '#134e4a',
          700: '#115e59',
          cyan: '#2dd4bf',
          blue: '#0d9488',
          teal: '#14b8a6',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'subtle': '0 1px 3px 0 rgba(9, 19, 22, 0.04), 0 4px 16px -2px rgba(9, 19, 22, 0.05)',
        'card': '0 4px 20px -2px rgba(9, 19, 22, 0.06), 0 12px 32px -4px rgba(9, 19, 22, 0.04)',
        'card-hover': '0 20px 40px -8px rgba(13, 148, 136, 0.16), 0 8px 18px -4px rgba(9, 19, 22, 0.06)',
        'glow': '0 0 25px rgba(13, 148, 136, 0.35)',
        'glow-cyan': '0 0 30px -4px rgba(45, 212, 191, 0.4), 0 0 10px -2px rgba(13, 148, 136, 0.25)',
        'glow-blue': '0 0 35px -5px rgba(13, 148, 136, 0.45), 0 0 15px -2px rgba(45, 212, 191, 0.3)',
        'glow-emerald': '0 0 25px -3px rgba(16, 185, 129, 0.4)',
        'cyber-border': 'inset 0 0 0 1px rgba(45, 212, 191, 0.25)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '1', filter: 'drop-shadow(0 0 12px rgba(0,229,255,0.6))' },
          '50%': { opacity: '0.75', filter: 'drop-shadow(0 0 4px rgba(0,229,255,0.25))' },
        },
        'radar-sweep': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        }
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 4s ease-in-out infinite',
        'float-slow': 'float-slow 6s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2.5s ease-in-out infinite',
        'radar-sweep': 'radar-sweep 8s linear infinite',
      }
    },
  },
  plugins: [],
}
