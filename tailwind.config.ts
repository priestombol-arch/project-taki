import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter"', '"Geist"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        bg: {
          primary: 'var(--bg-primary)',
          secondary: 'var(--bg-secondary)',
          elevated: 'var(--bg-elevated)',
          card: 'var(--bg-secondary)',
        },
        text: {
          primary: 'var(--text-primary)',
          secondary: 'var(--text-secondary)',
          muted: 'var(--text-muted)',
        },
        accent: {
          blue: 'var(--accent-blue)',
          'blue-neon': 'var(--accent-blue-neon)',
          purple: 'var(--accent-purple)',
          violet: 'var(--accent-violet)',
          'purple-glow': 'var(--accent-violet)',
          'blue-glow': 'var(--accent-blue)',
        },
        border: {
          subtle: 'var(--border-subtle)',
          glass: 'var(--border-glass)',
        },
        status: {
          success: 'var(--status-success)',
          warning: 'var(--status-warning)',
          danger: 'var(--status-danger)',
        },
      },
      borderRadius: {
        card: '0.875rem', // 14px (within 12-18px BRD range)
        control: '0.625rem', // 10px (within 10-12px BRD range)
        pill: '9999px',
      },
      boxShadow: {
        surface: '0 4px 20px rgba(0, 0, 0, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.04)',
        elevated: '0 12px 32px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.06)',
        glass: '0 8px 28px rgba(0, 0, 0, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.06)',
      },
    },
  },
  plugins: [],
};

export default config;
