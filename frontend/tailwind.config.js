/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: 'hsl(var(--color-primary) / <alpha-value>)',
        'primary-bg': 'hsl(var(--color-primary-background) / <alpha-value>)',
        'primary-fg': 'hsl(var(--color-primary-foreground) / <alpha-value>)',
        'secondary-bg': 'hsl(var(--color-secondary-background) / <alpha-value>)',
        'card-bg': 'hsl(var(--color-card-background) / <alpha-value>)',
        'card-shade': 'hsl(var(--color-card-shade) / <alpha-value>)',
        subtitle: 'hsl(var(--color-subtitle) / <alpha-value>)',
        'subtitle-secondary': 'hsl(var(--color-subtitle-secondary) / <alpha-value>)',
        pure: 'hsl(var(--color-pure) / <alpha-value>)',
        icon: 'hsl(var(--color-icon) / <alpha-value>)',
        border: 'hsl(var(--color-border) / <alpha-value>)',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        arabic: ['var(--font-arabic)', 'serif'],
        'arabic-kfgq': ['KFGQ', '"QPC Hafs"', 'serif'],
        'arabic-amiri': ['"Amiri Quran"', 'serif'],
      },
      spacing: {
        'top-nav': 'var(--top-nav-size)',
        'side-nav': 'var(--side-nav-size)',
        'left-sidebar': 'var(--left-sidebar-size)',
        'right-sidebar': 'var(--right-sidebar-size)',
      },
    },
  },
  plugins: [],
};
