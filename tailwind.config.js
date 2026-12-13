/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    container: { center: true, padding: { DEFAULT: '1.25rem', lg: '2rem' }, screens: { '2xl': '1240px' } },
    extend: {
      colors: {
        navy: { 950: '#06111F', 900: '#0A1A30', 800: '#102643', 700: '#183358', 600: '#23446F' },
        steel: { 50: '#F5F7FA', 100: '#ECEFF3', 200: '#DCE1E8', 300: '#C2C9D3', 400: '#94A0B0', 500: '#6B7789', 600: '#4E596A', 700: '#3A4352' },
        accent: { DEFAULT: '#1F6FEB', dark: '#1557C0', light: '#E8F0FE' },
      },
      fontFamily: {
        sans: ['Inter', 'Noto Sans Devanagari', 'system-ui', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['Manrope', 'Noto Sans Devanagari', 'Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: { DEFAULT: '4px' },
      maxWidth: { prose: '68ch' },
    },
  },
  plugins: [],
}
