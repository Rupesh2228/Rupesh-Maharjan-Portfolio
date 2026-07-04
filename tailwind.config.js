/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0F172A',
        bg2: '#1E293B',
        card: '#334155',
        accent: '#3B82F6',
        accent2: '#22C55E',
        text: '#F8FAFC',
        text2: '#CBD5E1',
        border: '#475569',
      },
      fontFamily: {
        display: ['Outfit', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
