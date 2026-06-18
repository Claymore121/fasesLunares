/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        space: ['Orbitron', 'sans-serif'],
      },
      colors: {
        space: {
          darkest: '#050816',
          dark: '#0a0e27',
          medium: '#111438',
          light: '#1a1f4e',
          accent: '#2a3a8a',
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        twinkle: 'twinkle 3s ease-in-out infinite',
        glow: 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        twinkle: {
          '0%, 100%': { opacity: '0.3' },
          '50%': { opacity: '1' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(100, 140, 255, 0.3)' },
          '100%': { boxShadow: '0 0 20px rgba(100, 140, 255, 0.6)' },
        },
      },
    },
  },
  plugins: [],
}
