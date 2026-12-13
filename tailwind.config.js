/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        coffee: {
          50: 'rgb(var(--coffee-50) / <alpha-value>)',
          100: 'rgb(var(--coffee-100) / <alpha-value>)',
          200: 'rgb(var(--coffee-200) / <alpha-value>)',
          300: 'rgb(var(--coffee-300) / <alpha-value>)',
          400: 'rgb(var(--coffee-400) / <alpha-value>)',
          500: 'rgb(var(--coffee-500) / <alpha-value>)',
          600: 'rgb(var(--coffee-600) / <alpha-value>)',
          700: 'rgb(var(--coffee-700) / <alpha-value>)',
          800: 'rgb(var(--coffee-800) / <alpha-value>)',
          900: 'rgb(var(--coffee-900) / <alpha-value>)',
        },
        terracotta: {
          50: 'rgb(var(--terracotta-50) / <alpha-value>)',
          100: 'rgb(var(--terracotta-100) / <alpha-value>)',
          200: 'rgb(var(--terracotta-200) / <alpha-value>)',
          300: 'rgb(var(--terracotta-300) / <alpha-value>)',
          400: 'rgb(var(--terracotta-400) / <alpha-value>)',
          500: 'rgb(var(--terracotta-500) / <alpha-value>)',
          600: 'rgb(var(--terracotta-600) / <alpha-value>)',
          700: 'rgb(var(--terracotta-700) / <alpha-value>)',
          800: 'rgb(var(--terracotta-800) / <alpha-value>)',
          900: 'rgb(var(--terracotta-900) / <alpha-value>)',
        },
        cream: 'rgb(var(--cream) / <alpha-value>)',
        beige: 'rgb(var(--beige) / <alpha-value>)',
        charcoal: 'rgb(var(--charcoal) / <alpha-value>)',
      },
      fontFamily: {
        display: ['Fraunces', '"Noto Sans Devanagari"', 'Georgia', 'serif'],
        body: ['"Plus Jakarta Sans"', '"Noto Sans Devanagari"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 8px 30px rgb(var(--shadow-color) / 0.08)',
        lift: '0 16px 44px rgb(var(--shadow-color) / 0.16)',
      },
      backgroundImage: {
        'hero-coffee':
          'linear-gradient(rgba(31, 18, 14, 0.55), rgba(31, 18, 14, 0.72))',
      },
    },
  },
  plugins: [],
};
