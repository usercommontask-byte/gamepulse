/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Core brand palette
        pulse: {
          bg:       '#050508',   // deep dark background
          card:     '#0D0D1A',   // card background
          border:   '#1A1A2E',   // subtle border
          cyan:     '#00E5FF',   // primary accent — "pulse" neon cyan
          pink:     '#FF2D6B',   // alert / danger / trending hot
          green:    '#39FF14',   // online / live / status ok
          yellow:   '#FFD600',   // warning / scheduled
          purple:   '#A855F7',   // secondary accent
          muted:    '#4A4A6A',   // muted text
          text:     '#E2E8F0',   // primary text
          subtext:  '#94A3B8',   // secondary text
        },
      },
      fontFamily: {
        // Display / headings — techy gaming font
        display: ['var(--font-orbitron)', 'monospace'],
        // Body — clean readable
        body:    ['var(--font-exo2)', 'sans-serif'],
        // Mono — for stats/numbers
        mono:    ['var(--font-rajdhani)', 'monospace'],
      },
      backgroundImage: {
        'grid-pattern':
          'linear-gradient(rgba(0,229,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,255,0.03) 1px, transparent 1px)',
        'pulse-gradient':
          'linear-gradient(135deg, #00E5FF22 0%, transparent 50%, #FF2D6B11 100%)',
        'card-gradient':
          'linear-gradient(135deg, #0D0D1A 0%, #0A0A14 100%)',
        'hero-glow':
          'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(0,229,255,0.15) 0%, transparent 70%)',
        'cyan-glow':
          'radial-gradient(circle at center, rgba(0,229,255,0.2) 0%, transparent 70%)',
        'pink-glow':
          'radial-gradient(circle at center, rgba(255,45,107,0.2) 0%, transparent 70%)',
      },
      backgroundSize: {
        'grid': '40px 40px',
      },
      boxShadow: {
        'cyan':      '0 0 20px rgba(0,229,255,0.25), 0 0 60px rgba(0,229,255,0.08)',
        'cyan-sm':   '0 0 10px rgba(0,229,255,0.3)',
        'pink':      '0 0 20px rgba(255,45,107,0.25)',
        'green':     '0 0 12px rgba(57,255,20,0.4)',
        'card':      '0 4px 24px rgba(0,0,0,0.4)',
        'card-hover':'0 8px 40px rgba(0,0,0,0.6), 0 0 20px rgba(0,229,255,0.1)',
      },
      animation: {
        'pulse-slow':    'pulse 3s cubic-bezier(0.4,0,0.6,1) infinite',
        'pulse-fast':    'pulse 1s cubic-bezier(0.4,0,0.6,1) infinite',
        'glow':          'glow 2s ease-in-out infinite alternate',
        'scanline':      'scanline 8s linear infinite',
        'float':         'float 6s ease-in-out infinite',
        'slide-up':      'slideUp 0.5s ease-out',
        'fade-in':       'fadeIn 0.6s ease-out',
        'ticker':        'ticker 30s linear infinite',
        'ping-slow':     'ping 2s cubic-bezier(0,0,0.2,1) infinite',
      },
      keyframes: {
        glow: {
          '0%':   { boxShadow: '0 0 5px rgba(0,229,255,0.2)' },
          '100%': { boxShadow: '0 0 20px rgba(0,229,255,0.5), 0 0 40px rgba(0,229,255,0.2)' },
        },
        scanline: {
          '0%':   { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-10px)' },
        },
        slideUp: {
          '0%':   { opacity: 0, transform: 'translateY(20px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%':   { opacity: 0 },
          '100%': { opacity: 1 },
        },
        ticker: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      borderRadius: {
        'xl2': '1rem',
        'xl3': '1.5rem',
      },
    },
  },
  plugins: [],
}
