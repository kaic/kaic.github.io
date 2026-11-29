import type { Config } from 'tailwindcss';

export default {
  // Utilities must beat the design-system base reset (`.mm p { margin: 0 }`).
  important: '.mm',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        surface: {
          page: 'var(--surface-page)',
          raised: 'var(--surface-raised)',
          sunken: 'var(--surface-sunken)',
          strong: 'var(--surface-strong)',
          inverse: 'var(--surface-inverse)',
        },
        ink: {
          DEFAULT: 'var(--text-primary)',
          secondary: 'var(--text-secondary)',
          tertiary: 'var(--text-tertiary)',
          inverse: 'var(--text-inverse)',
        },
        line: {
          subtle: 'var(--border-subtle)',
          DEFAULT: 'var(--border-default)',
          strong: 'var(--border-strong)',
          control: 'var(--border-control)',
        },
        accent: {
          DEFAULT: 'var(--accent-fill)',
          text: 'var(--accent-text)',
          subtle: 'var(--accent-subtle)',
          on: 'var(--accent-on-fill)',
        },
        action: {
          primary: 'var(--action-primary-bg)',
          'primary-hover': 'var(--action-primary-bg-hover)',
          'primary-text': 'var(--action-primary-text)',
        },
        link: {
          DEFAULT: 'var(--link)',
          hover: 'var(--link-hover)',
        },
      },
      fontFamily: {
        serif: 'var(--font-serif)',
        sans: 'var(--font-sans)',
        condensed: 'var(--font-condensed)',
        mono: 'var(--font-mono)',
      },
      borderRadius: {
        control: 'var(--radius-control)',
        container: 'var(--radius-container)',
      },
    },
  },
  plugins: [],
} satisfies Config;
