/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(240, 10%, 3.9%)',
        text: 'hsl(0, 0%, 98%)',
        error: 'hsl(0, 72%, 51%)',
        accent: 'hsl(142, 76%, 36%)',
        border: 'hsl(240, 5%, 26%)',
        primary: 'hsl(262, 83%, 58%)',
        success: 'hsl(142, 76%, 36%)',
        surface: 'hsl(240, 5.9%, 10%)',
        warning: 'hsl(38, 92%, 50%)',
        'text-muted': 'hsl(240, 5%, 64.9%)',
        'accent-hover': 'hsl(142, 76%, 28%)',
        'primary-hover': 'hsl(262, 83%, 48%)',
        'surface-hover': 'hsl(240, 5.9%, 15%)',
      },
      borderRadius: {
        lg: '16px',
        md: '12px',
        sm: '8px',
        full: '9999px',
      },
      boxShadow: {
        card: '0 8px 24px hsla(262, 83%, 58%, 0.12)',
        glow: '0 0 32px hsla(262, 83%, 58%, 0.4)',
        'card-hover': '0 12px 32px hsla(262, 83%, 58%, 0.18)',
      },
      spacing: {
        xs: '4px',
        sm: '8px',
        md: '16px',
        lg: '24px',
        xl: '32px',
        '2xl': '48px',
      },
      animation: {
        'glow-pulse': 'glow-pulse 2s ease-in-out infinite alternate',
        'count-up': 'count-up 1.5s ease-out',
        'slide-up': 'slide-up 0.4s ease-out',
      },
      keyframes: {
        'glow-pulse': {
          '0%': { boxShadow: '0 0 20px hsla(262, 83%, 58%, 0.4)' },
          '100%': { boxShadow: '0 0 32px hsla(262, 83%, 58%, 0.6)' },
        },
        'count-up': {
          '0%': { transform: 'scale(0.8)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}