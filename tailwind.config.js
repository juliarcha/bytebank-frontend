const defaultTheme = require('tailwindcss/defaultTheme');

/** @type {import('tailwindcss').Config} */

module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          background: '#E4EDE3',
          'primary-dark': '#004D61',
          'primary-light': '#C7CFC6',
          text: {
            primary: '#000000',
            secondary: '#FFFFFF',
            'green-highlight': '#47A138',
            'red-highlight': '#FF5031',
          },
        },
      },
      fontFamily: {
        sans: ['"League Spartan"', 'var(--font-league-spartan)', ...defaultTheme.fontFamily.sans],
      },
      fontSize: {
        'heading': ['28px', { fontWeight: '700' }],
        'body': ['20px', { fontWeight: '400' }],
        'small': ['16px', { fontWeight: '400' }],
      },
      borderRadius: {
        'brand': '24px',
      },
    },
  },
  plugins: [],
}