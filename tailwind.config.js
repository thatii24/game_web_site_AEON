/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        abyss: '#040713',
        nebula: '#0d1636',
        cyanGlow: '#86e8ff',
        portal: '#c4f6ff',
      },
      fontFamily: {
        display: ['Orbitron', 'Rajdhani', 'system-ui', 'sans-serif'],
        body: ['Rajdhani', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 35px rgba(134, 232, 255, 0.35)',
        card: '0 24px 48px rgba(5, 10, 30, 0.45)',
      },
      backgroundImage: {
        'space-grid':
          'radial-gradient(circle at 1px 1px, rgba(135,231,255,0.18) 1px, transparent 0)',
      },
    },
  },
  plugins: [],
}

