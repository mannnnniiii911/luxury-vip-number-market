import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          cyan: '#06C3DF',
          orange: '#FF4B0A',
          black: '#080808',
          offwhite: '#F6F4EE',
          white: '#FFFFFF',
        },
      },
      fontFamily: {
        display: ['var(--font-anton)', 'Impact', 'sans-serif'],
        sans: ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        'editorial-sm': '0 1px 3px rgba(8, 8, 8, 0.06)',
        'editorial': '0 6px 20px rgba(8, 8, 8, 0.08)',
        'editorial-lg': '0 14px 36px rgba(8, 8, 8, 0.14)',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/container-queries'),
  ],
};

export default config;
