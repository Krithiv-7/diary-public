/** Tailwind config for Astro diary */
import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx,vue,svelte}',
  ],
  theme: {
    extend: {
      colors: {
        bg: '#0b0d12',
        fg: '#e6edf3',
        muted: '#9da7b3',
        card: '#121621',
        brand: '#7aa2f7'
      }
    }
  },
  plugins: [typography]
};
