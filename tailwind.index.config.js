/** Tailwind config for index.html (was inline with the Tailwind CDN) */
module.exports = {
  content: ['./index.html'],
  theme: {
    extend: {
      fontFamily: { sans: ['Inter', 'sans-serif'] },
      colors: {
        primary: '#1E40AF',
        secondary: '#F59E0B',
        accent: '#FBBF24',
        'dark-bg': '#0F172A',
        'light-bg': '#F8FAFC',
      },
      animation: {
        gradient: 'gradient 8s linear infinite',
        float: 'float 6s ease-in-out infinite',
        glow: 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        gradient: {
          '0%, 100%': { 'background-size': '200% 200%', 'background-position': 'left center' },
          '50%': { 'background-size': '200% 200%', 'background-position': 'right center' },
        },
        float: { '0%, 100%': { transform: 'translateY(0px)' }, '50%': { transform: 'translateY(-20px)' } },
        glow: {
          '0%': { 'box-shadow': '0 0 20px rgba(245, 158, 11, 0.5)' },
          '100%': { 'box-shadow': '0 0 40px rgba(245, 158, 11, 0.8), 0 0 60px rgba(30, 64, 175, 0.5)' },
        },
      },
    },
  },
};
