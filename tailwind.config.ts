import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/scene/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: '#06080d',
          900: '#0b0e17',
          850: '#111624',
          800: '#171d2e',
        },
        walnut: {
          500: '#8b5a36',
          600: '#6e4528',
          700: '#52321c',
        },
        limestone: {
          100: '#f5f0e6',
          200: '#e8dfd1',
          300: '#cfc3b0',
        },
        champagne: {
          300: '#f3dfb9',
          400: '#e2c286',
          500: '#c9a259',
        },
        cyanGlow: '#5ce1e6',
        lavenderGlow: '#b8a4ff',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'Inter', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'Space Grotesk', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
};

export default config;
