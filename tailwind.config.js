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
        lilac: {
          50: '#f8f7f9',
          100: '#f0eef3',
          200: '#e8e4ed',
          300: '#c8b8d4',
          400: '#b49ec7',
          500: '#9b84ba',
          600: '#8269ad',
        },
        sage: {
          DEFAULT: '#9ba180',
          dark: '#7d8463',
        },
        cream: {
          DEFAULT: '#f5f0ea',
          light: '#faf8f5',
        },
        olive: {
          DEFAULT: '#8b8c5c',
          dark: '#6d6e47',
        },
      },
      fontFamily: {
        heading: ['var(--font-heading)'],
        body: ['var(--font-body)'],
      },
      transitionTimingFunction: {
        'signature': 'cubic-bezier(0.22, 0.61, 0.36, 1)',
        'bounce': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
    },
  },
  plugins: [],
}
