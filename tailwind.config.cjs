module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx,html}'
  ],
  theme: {
    extend: {
      colors: {
        metallic: '#D4AF37',
        zinc900: '#0b0b0c'
      },
      fontFamily: {
        serif: ['Playfair Display', 'ui-serif', 'Georgia'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui']
      },
      backgroundImage: {
        'mesh': 'radial-gradient(ellipse at 10% 20%, rgba(212,175,55,0.06), transparent 10%), radial-gradient(ellipse at 90% 80%, rgba(34,197,94,0.03), transparent 8%)'
      }
    }
  },
  plugins: []
}
