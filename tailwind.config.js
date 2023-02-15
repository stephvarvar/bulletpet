/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,ts}'],
  safelist: ['bg-blue-400', 'bg-green-400', 'bg-red-400', "transition-all"],
  theme: {
    extend: {
      boxShadow: {
        '3xl': '0 35px 60px -15px rgba(0, 0, 0, 0.3)',
        'lg': '3px 0px 6px -3px rgb(0 0 0 / 1.0)',
        'inner-sm': 'inset 1px 2px 2px 1px rgb(0, 0, 0, 0.9)'
        
      },
      screens: {
        'sm': '548px',
      },
      colors: {
        'border-brown': 'rgb(71, 65, 65, 0.3)',
        'border-white': 'rgb(255, 255, 255, 0.1)',
      },
      maxWidth: {
        'ch': '30ch',
      },
      transitionProperty: {
        'transition-all': 'transform 1s ease-out',
        'spacing': 'margin, padding',
      }
    }
  },
  plugins: [],
}
