/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{html,js,ts,jsx,tsx}"] ,
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#06b6d4', 
          dark: '#0891b2',
          light: '#67e8f9',
        },
        secondary: {
          DEFAULT: '#7c3aed', 
          dark: '#6d28d9',
        },
        gold: '#f59e0b',
        neutral: {
          DEFAULT: '#111827',
        },
      },

      boxShadow: {
        'glow': '0 0 15px rgba(246, 234, 59, 0.6)',
        'glow-lg': '0 0 25px rgba(246, 159, 59, 0.8)',
      },

      keyframes: {
        float: {
          '0%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
          '100%': { transform: 'translateY(0px)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}

