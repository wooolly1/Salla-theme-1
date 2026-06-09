/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/views/**/*.twig',
    './src/assets/js/**/*.js',
  ],
  theme: {
    extend: {
      colors: {
        // Luxury jewelry palette
        gold: {
          DEFAULT: '#C9A24B',
          light: '#E2C883',
          dark: '#9C7A2E',
        },
        charcoal: {
          DEFAULT: '#1A1714',
          light: '#2C2722',
        },
        ivory: '#FAF7F1',
        primary: 'var(--color-primary, #C9A24B)',
      },
      fontFamily: {
        display: ['var(--font-display, "Playfair Display")', 'serif'],
        main: ['var(--font-main)', 'sans-serif'],
      },
      boxShadow: {
        luxe: '0 18px 40px -12px rgba(26, 23, 20, 0.35)',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
};
