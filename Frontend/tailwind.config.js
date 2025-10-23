export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        'josefin': ['"Josefin Sans"', 'sans-serif'],
        'cedarville': ['"Cedarville Cursive"', 'cursive'],
      },
      colors: {
        // Beige background variations
        'beige': {
          50: '#fefcf9',
          100: '#f5f5dc',
          200: '#f0e68c',
          300: '#daa520',
        },
        // Dark text variations
        'dark': {
          100: '#8b7355',
          200: '#6b5b47',
          300: '#4a3c2a',
          400: '#3e2723',
          500: '#2d1b13',
        },
        // Accent colors
        'accent': {
          50: '#fff8f0',
          100: '#ffe4cc',
          200: '#ffb366',
          300: '#ff8c00',
          400: '#ff6b35',
          500: '#e55a2b',
        },
        // Additional colors for variety
        'warm': {
          100: '#f4e4bc',
          200: '#e8d5a3',
          300: '#d4b896',
        }
      },
      animation: {
        'marquee': 'marquee 20s linear infinite',
        'fade-in': 'fadeIn 1s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'bounce-gentle': 'bounceGentle 2s infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        bounceGentle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}
