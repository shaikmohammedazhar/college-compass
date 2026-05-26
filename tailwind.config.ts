import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eef6ff',
          100: '#dbeafd',
          200: '#b8d8fb',
          300: '#8db8f6',
          400: '#5d8ef0',
          500: '#3268e7',
          600: '#274fcc',
          700: '#223f9f',
          800: '#1f3a88',
          900: '#1e3375'
        }
      },
      boxShadow: {
        card: '0 20px 50px rgba(15, 23, 42, 0.08)'
      }
    }
  },
  plugins: []
};

export default config;
