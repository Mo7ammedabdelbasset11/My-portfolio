/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#0A0A0A',
        'bg-secondary': '#111111',
        'bg-card': 'rgba(255,255,255,0.04)',
        accent: '#C0152A',
        'accent-hover': '#E8192F',
        'accent-muted': 'rgba(192,21,42,0.15)',
        foreground: '#FFFFFF',
        muted: 'rgba(255,255,255,0.55)',
        border: 'rgba(255,255,255,0.09)',
      },
      fontFamily: {
        display: ['Fraunces', 'serif'],
        body: ['DM Sans', 'sans-serif'],
        sans: ['DM Sans', 'sans-serif'],
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
        'slide-in-blur': 'slideInBlur 1.1s ease-out forwards',
        'fade-in-scale': 'fadeInScale 0.8s ease-out forwards',
        'pulse-red': 'pulseRed 2s ease-in-out infinite',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-hero': 'linear-gradient(135deg, #0A0A0A 0%, #1a0508 50%, #0A0A0A 100%)',
      },
    },
  },
  plugins: [],
};