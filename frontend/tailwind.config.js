/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        atlas: {
          bg: '#0B0E14',
          surface: '#141923',
          surfaceElevated: '#1A202E',
          border: '#252D3F',
          accent: '#A78BFA',
          accentGlow: '#8B5CF6',
          connection: '#E05252',
          parchment: '#F4EFE6',
          parchmentMuted: '#E5DEC9',
          ink: '#1E1B18',
          gold: '#F59E0B',
          emerald: '#34D399',
          sky: '#38BDF8',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Newsreader"', 'Georgia', 'serif'],
        editorial: ['"Playfair Display"', 'Georgia', 'serif'],
        typewriter: ['"Special Elite"', '"Courier New"', 'monospace'],
        hand: ['"Caveat"', 'cursive'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        'atlas-card': '0 12px 40px -12px rgba(0, 0, 0, 0.7), 0 0 0 1px rgba(255, 255, 255, 0.06)',
        'atlas-glow': '0 0 30px -5px rgba(167, 139, 250, 0.35)',
        'red-glow': '0 0 24px -4px rgba(224, 82, 82, 0.45)',
      },
      animation: {
        'pulse-slow': 'pulse 3.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-4px)' },
        },
      },
    },
  },
  plugins: [],
};
