/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        lavender: {
          50: '#F5F3FF',
          100: '#EEEAFE',
          200: '#DDD6FE',
          300: '#C9C1FF',
          400: '#A78BFA',
          500: '#8F7CFF',
          600: '#6F5CE7',
          700: '#5844D1',
          800: '#4633B0',
          900: '#2E1065',
        },
        brand: {
          lavender: '#8F7CFF',
          deep: '#6F5CE7',
          soft: '#C9C1FF',
          pale: '#EEEAFE',
          black: '#0B0B0D',
          nearBlack: '#141417',
          surfaceDark: '#1A1A1F',
          borderDark: '#27272F',
          mutedDark: '#202026',
          white: '#FFFFFF',
          offWhite: '#F7F7F9',
          borderLight: '#E7E7EB',
          mutedLight: '#F0F0F4',
          gray: '#8B8B95',
          textMuted: '#6B7280',
          success: '#2D9B68',
          warning: '#D99727',
          error: '#D94B5B',
          info: '#5475D6',
        }
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        'subtle': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        'card': '0 1px 3px 0 rgba(0, 0, 0, 0.06), 0 1px 2px -1px rgba(0, 0, 0, 0.06)',
        'dropdown': '0 4px 16px -2px rgba(0, 0, 0, 0.12), 0 2px 6px -1px rgba(0, 0, 0, 0.08)',
        'modal': '0 10px 30px -4px rgba(0, 0, 0, 0.2), 0 4px 12px -2px rgba(0, 0, 0, 0.1)',
        'lavender-glow': '0 0 20px -5px rgba(143, 124, 255, 0.25)',
      },
      borderRadius: {
        'sm': '4px',
        'DEFAULT': '6px',
        'md': '8px',
        'lg': '10px',
        'xl': '12px',
        '2xl': '16px',
      }
    },
  },
  plugins: [],
}
