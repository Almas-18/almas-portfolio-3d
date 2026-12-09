/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#05050a',
        violet: { 400: '#a78bfa', 500: '#8b5cf6', 600: '#7c3aed' },
        electric: { 400: '#38bdf8', 500: '#0ea5e9' },
      },
      fontFamily: {
        display: ['Sora', 'system-ui', 'sans-serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        orbit: { to: { transform: 'rotate(360deg)' } },
        pulseDot: { '0%,100%': { opacity: 1, transform: 'scale(1)' }, '50%': { opacity: 0.4, transform: 'scale(1.6)' } },
        marquee: { to: { transform: 'translateX(-50%)' } },
      },
      animation: {
        orbit: 'orbit 28s linear infinite',
        'orbit-rev': 'orbit 28s linear infinite reverse',
        pulseDot: 'pulseDot 1.8s ease-in-out infinite',
        marquee: 'marquee 30s linear infinite',
      },
    },
  },
  plugins: [],
}
