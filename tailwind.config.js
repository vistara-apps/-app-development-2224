/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "hsl(240 80% 50%)",
        accent: "hsl(175 80% 45%)",
        bg: "hsla(220 15% 98% / 1)",
        surface: "hsl(0 0% 100%)",
        textPrimary: "hsl(220 15% 15%)",
        textSecondary: "hsl(220 15% 40%)",
      },
      fontSize: {
        display: ['3rem', { lineHeight: '1', fontWeight: '700' }],
        headline: ['1.875rem', { lineHeight: '2.25rem', fontWeight: '600' }],
        body: ['1rem', { lineHeight: '1.75rem', fontWeight: '400' }],
        caption: ['0.875rem', { lineHeight: '1', fontWeight: '500' }],
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '16px',
        'xl': '24px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '24px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(0, 0%, 80%, 0.2)',
      },
      animation: {
        'fade-in': 'fadeIn 200ms cubic-bezier(0.4, 0, 0.2, 1)',
        'slide-up': 'slideUp 400ms cubic-bezier(0.4, 0, 0.2, 1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}