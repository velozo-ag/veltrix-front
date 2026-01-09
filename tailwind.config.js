/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['"Playfair Display"', 'serif'],
      },
      // PALETA DE COLORES VELTRIX BASADA EN REFERENCIAS
      colors: {
        brand: {
          light: '#4facfe', // Azul claro vibrante para brillos y hovers
          DEFAULT: '#005bea', // Azul eléctrico principal
          dark: '#0042a8',  // Azul profundo para sombras y estados inactivos
          metal: '#1e3c72', // Azul metálico oscuro y rico para fondos y bordes
        },
        accent: {
          DEFAULT: '#ffaa00ff', // Dorado intenso para destacar
          light: '#ffd07fff', // Dorado claro para brillos
          glow: 'rgba(255, 174, 0, 0.5)', // Resplandor dorado
        },
        dark: {
          bg: '#02040a',      // Negro absoluto
          surface: '#040a16ff', // Azul muy oscuro para superficies
          border: 'rgba(30, 60, 114, 0.3)', // Bordes sutiles azul metálico
        },
        text: {
          main: '#e2e8f0', // Blanco hueso
          muted: '#94a3b8', // Gris azulado claro
        }
      },
      animation: {
        'drift-slow': 'drift 15s infinite alternate ease-in-out',
        'drift-medium': 'drift 10s infinite alternate-reverse ease-in-out',
        'drift-fast': 'drift 8s infinite alternate ease-in-out',
        'pulse-slow': 'pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'text-shine': 'text-shine 2.5s ease-in-out infinite alternate',
      },
      keyframes: {
        drift: {
          '0%': { transform: 'translate(0, 0) rotate(0deg)' },
          '100%': { transform: 'translate(50px, -50px) rotate(5deg)' },
        },
        'text-shine': {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '100% 50%' },
        }
      },
      backgroundImage: {
        // GRADIENTE AZUL METÁLICO MÁS RICO Y PROFUNDO
        'metallic-blue': 'linear-gradient(to right, #1e3c72, #4183bdff, #1c6dcfff, #1e3c72)',
      }
    },
  },
  plugins: [],
}