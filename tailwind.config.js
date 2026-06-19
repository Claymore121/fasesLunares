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
        body: ['Outfit', 'sans-serif'],
      },
      colors: {
        space: {
          darkest: '#050816',
          dark: '#0a0e27',
          medium: '#111438',
          light: '#1a1f4e',
          accent: '#2a3a8a',
        },
        lunar: {
          glow: 'rgba(100, 140, 255, 0.15)',
          glass: 'rgba(10, 14, 39, 0.6)',
          border: 'rgba(255, 255, 255, 0.06)',
          text: 'rgba(200, 220, 255, 0.6)',
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        twinkle: 'twinkle 3s ease-in-out infinite',
        glow: 'glow 2s ease-in-out infinite alternate',
        'glow-strong': 'glowStrong 2s ease-in-out infinite alternate',
        'pulse-soft': 'pulseSoft 3s ease-in-out infinite',
        'drift': 'drift 8s ease-in-out infinite',
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'slide-up': 'slideUp 0.4s ease-out forwards',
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
        glowStrong: {
          '0%': { boxShadow: '0 0 15px rgba(100, 140, 255, 0.2), 0 0 30px rgba(100, 140, 255, 0.1)' },
          '100%': { boxShadow: '0 0 30px rgba(100, 140, 255, 0.4), 0 0 60px rgba(100, 140, 255, 0.15)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        },
        drift: {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '33%': { transform: 'translate(10px, -15px)' },
          '66%': { transform: 'translate(-5px, 10px)' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(10px) scale(0.98)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
      },
      backgroundImage: {
        'noise': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [],
}
