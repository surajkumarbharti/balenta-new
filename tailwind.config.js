/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy:  '#0f1f3d',
        navy2: '#1e3a6e',
        navy3: '#2d5499',
        teal:  '#00b896',
        teal2: '#00c9a7',
        sky:   '#0ea5c9',
        gold:  '#f59e0b',
        bg:    '#ffffff',
        bg2:   '#f4f8ff',
        bg3:   '#eaf1fb',
      },
      fontFamily: {
        display: ['Syne', 'system-ui', 'sans-serif'],
        body:    ['DM Sans', 'system-ui', 'sans-serif'],
      },
      animation: {
        'ticker':    'ticker 30s linear infinite',
        'float':     'float 4s ease-in-out infinite',
        'pulse-dot': 'pulseDot 2s infinite',
        'fade-up':   'fadeUp 0.6s ease forwards',
      },
      keyframes: {
        ticker:   { to: { transform: 'translateX(-50%)' } },
        float:    { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } },
        pulseDot: { '0%,100%': { opacity: '1', transform: 'scale(1)' }, '50%': { opacity: '0.4', transform: 'scale(1.7)' } },
        fadeUp:   { from: { opacity: '0', transform: 'translateY(20px)' }, to: { opacity: '1', transform: 'none' } },
      },
    },
  },
  plugins: [],
}
