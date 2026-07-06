import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: 'var(--background)',
        },
        surface: {
          DEFAULT: 'var(--surface)',
        },
        main: {
          DEFAULT: 'var(--text-main)',
        },
        muted: {
          DEFAULT: 'var(--text-muted)',
        },
        primary: {
          DEFAULT: 'var(--accent-primary)',
        },
        success: {
          DEFAULT: 'var(--accent-success)',
        },
        danger: {
          DEFAULT: 'var(--accent-danger)',
        },
      },
      spacing: {
        'base': '4px',
      },
      borderRadius: {
        'lg': '0.5rem',
      }
    },
  },
  plugins: [],
};
export default config;
