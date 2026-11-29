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
      // Everything maps to semantic tokens (mm.tokens.css), never to raw values.
      colors: {
        surface: {
          page: 'var(--surface-page)',
          raised: 'var(--surface-raised)',
        },
        ink: {
          DEFAULT: 'var(--text-primary)',
          secondary: 'var(--text-secondary)',
          tertiary: 'var(--text-tertiary)',
        },
        line: {
          subtle: 'var(--border-subtle)',
          DEFAULT: 'var(--border-default)',
        },
        accent: {
          DEFAULT: 'var(--accent-fill)',
          text: 'var(--accent-text)',
        },
      },
      fontFamily: {
        serif: 'var(--font-serif)',
        sans: 'var(--font-sans)',
      },
      borderRadius: {
        container: 'var(--radius-container)',
      },
    },
  },
  plugins: [],
} satisfies Config;
