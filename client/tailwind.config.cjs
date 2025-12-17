module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0ea5e9',
          dark: '#0369a1',
        },
        accent: '#7c3aed',
        success: '#10b981',
        danger: '#ef4444',
        muted: '#64748b',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
      },
      container: {
        center: true,
        padding: '2rem',
        screens: {
          '2xl': '1280px',
        },
      },
      boxShadow: {
        sm: '0 1px 2px rgba(2,6,23,0.04)',
      },
    },
  },
  plugins: [],
}
