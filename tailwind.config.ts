import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Mirox Brand Colors - Red/Black aggressive theme
        mirox: {
          // Backgrounds
          bg: '#050505',
          bgAlt: '#0a0a0a',
          surface: '#0f0f0f',
          surfaceHover: '#161616',
          surfaceAlt: '#1a1a1a',
          
          // Borders
          border: '#1f1f1f',
          borderLight: '#2a2a2a',
          borderHover: '#333333',
          
          // Text
          text: '#ffffff',
          textSecondary: '#e5e5e5',
          textMuted: '#888888',
          textDim: '#555555',
          
          // Primary - Crimson Red
          primary: '#dc2626',
          primaryHover: '#ef4444',
          primaryDim: '#b91c1c',
          primaryMuted: '#991b1b',
          
          // Accent - Ember Orange
          accent: '#f97316',
          accentHover: '#fb923c',
          accentDim: '#ea580c',
          
          // Secondary - Cool gray
          secondary: '#404040',
          secondaryHover: '#525252',
          
          // Status colors
          success: '#22c55e',
          warning: '#eab308',
          error: '#ef4444',
          info: '#3b82f6',
          
          // Special
          gold: '#fbbf24',
          glow: '#dc2626',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['var(--font-jetbrains)', 'JetBrains Mono', 'monospace'],
        display: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'mirox-glow': 'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(220, 38, 38, 0.15), transparent)',
        'mirox-glow-bottom': 'radial-gradient(ellipse 80% 50% at 50% 120%, rgba(220, 38, 38, 0.1), transparent)',
        'noise': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")",
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease-out forwards',
        'fade-in-up': 'fadeInUp 0.5s ease-out forwards',
        'fade-in-down': 'fadeInDown 0.3s ease-out forwards',
        'scale-in': 'scaleIn 0.2s ease-out forwards',
        'slide-in-right': 'slideInRight 0.3s ease-out forwards',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInDown: {
          '0%': { opacity: '0', transform: 'translateY(-8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.96)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(-16px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(220, 38, 38, 0.2)' },
          '50%': { boxShadow: '0 0 40px rgba(220, 38, 38, 0.4)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      boxShadow: {
        'glow-sm': '0 0 15px rgba(220, 38, 38, 0.15)',
        'glow': '0 0 30px rgba(220, 38, 38, 0.2)',
        'glow-lg': '0 0 50px rgba(220, 38, 38, 0.25)',
        'inner-glow': 'inset 0 0 20px rgba(220, 38, 38, 0.1)',
      },
    },
  },
  plugins: [],
};

export default config;
