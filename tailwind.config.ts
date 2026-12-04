import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  safelist: [
    'aligncenter',
    'alignleft',
    'alignright',
    'alignnone',
    'wp-block-image',
    'wp-caption',
    'wp-caption-text',
    'wp-element-caption',
    'has-text-align-center',
    'has-text-align-right',
    'has-text-align-left',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          950: '#144523', // Deep botanical green (Footer base only — never pitch black)
          900: '#18522a', // Rich evergreen
          850: '#1b5e2e', // Fresh vibrant forest green for Headings (AAA contrast on white)
          800: '#236f38',
          700: '#2d8244',
          600: '#389650',
          leaf: '#368e42', // Bright, energetic leaf green for Active Tabs, Stepper, Icons & Secondary CTAs
          leafHover: '#2b7636',
          200: '#cde8d1',
          100: '#e3f3e6',
          50: '#f2faf4',
        },
        cream: {
          50: '#f7fbf8',
          100: '#f5faf6',
          200: '#dfe9e1',
          300: '#c7d8cb',
          400: '#94ad9a',
          500: '#647a69',
        },
        surface: {
          base: '#ffffff',
          tint: '#f5faf6',   // Airy leaf-white alternating section background (Option A)
          muted: '#edf6ef',  // Soft botanical highlight surface
          border: '#dfe9e1', // Clean botanical-neutral hairline border
          card: '#ffffff',
        },
        accent: {
          gold: '#c28d2e',
          goldLight: '#f5e3b3',
          mango: '#f59e0b',
          mangoHover: '#d97706',
        },
      },
      fontFamily: {
        sans: [
          'var(--font-be-vietnam-pro)',
          'Be Vietnam Pro',
          'Noto Sans SC',
          'PingFang SC',
          'Microsoft YaHei',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'sans-serif',
        ],
      },
      borderRadius: {
        sm: '4px',
        DEFAULT: '8px',
        md: '10px',
        lg: '12px',
        xl: '14px',
        '2xl': '18px',
        '3xl': '22px',
        full: '9999px',
      },
      maxWidth: {
        container: '1240px',
      },
      boxShadow: {
        soft: '0 2px 12px -2px rgba(27, 94, 46, 0.06), 0 1px 3px 0 rgba(15, 23, 42, 0.03)',
        card: '0 6px 20px -4px rgba(27, 94, 46, 0.08)',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};

export default config;
