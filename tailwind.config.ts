import type { Config } from 'tailwindcss';

/**
 * Skyline design tokens — light, professional, architectural (anthracite + warm white).
 * Monochrome-luxe: depth comes from layered surfaces, editorial type and soft shadows,
 * with a single restrained warm accent (`ember`) used only in micro-doses.
 * Token names are semantic by usage: `void` = page background, `chalk` = primary text.
 */
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#F5F3EF',        // warm white — page background
        'void-deep': '#EEEAE3', // slightly deeper page wash for gradients
        anthracite: '#EAE6DF',  // alternating section band (warm light grey)
        steel: '#FFFFFF',       // cards / raised surfaces
        concrete: '#DCD6CC',    // borders / dividers
        fog: '#71747B',          // muted text
        mist: '#3C3E44',         // secondary text (darker grey)
        chalk: '#131417',        // primary text / near-black (anthracite)
        copper: '#131417',       // accent = anthracite (CTA on light)
        'copper-bright': '#2C2F35',
        sky: '#3A3E44',          // neutral dark-slate secondary
        ember: '#A47E4B',        // restrained warm bronze — micro-accents only
        'ember-soft': '#C9A876',
      },
      fontFamily: {
        display: ['var(--font-display)', 'Space Grotesk', 'system-ui', 'sans-serif'],
        sans: ['var(--font-sans)', 'Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        giga: ['clamp(3.5rem, 15vw, 16rem)', { lineHeight: '0.82', letterSpacing: '-0.05em' }],
        mega: ['clamp(3rem, 11vw, 12rem)', { lineHeight: '0.86', letterSpacing: '-0.045em' }],
        display: ['clamp(2.5rem, 7.5vw, 7rem)', { lineHeight: '0.92', letterSpacing: '-0.035em' }],
        hero: ['clamp(2rem, 5.2vw, 4.5rem)', { lineHeight: '1.0', letterSpacing: '-0.025em' }],
        'title': ['clamp(1.6rem, 3vw, 2.6rem)', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
      },
      transitionTimingFunction: {
        silk: 'cubic-bezier(0.22, 1, 0.36, 1)',
        elastic: 'cubic-bezier(0.16, 1.4, 0.3, 1)',
        expo: 'cubic-bezier(0.16, 1, 0.3, 1)',
        power: 'cubic-bezier(0.65, 0, 0.35, 1)',
      },
      boxShadow: {
        luxe: '0 50px 100px -40px rgba(19,20,23,0.40), 0 12px 32px -16px rgba(19,20,23,0.18)',
        float: '0 26px 60px -30px rgba(19,20,23,0.30)',
        soft: '0 14px 40px -24px rgba(19,20,23,0.22)',
        hair: 'inset 0 1px 0 0 rgba(255,255,255,0.65), inset 0 0 0 1px rgba(19,20,23,0.04)',
      },
      transitionDuration: { 400: '400ms', 600: '600ms', 800: '800ms', 1200: '1200ms' },
      keyframes: {
        'fade-up': { '0%': { opacity: '0', transform: 'translateY(28px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        shimmer: { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
        floaty: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        marquee: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
        'draw-check': { '0%': { strokeDashoffset: '32' }, '100%': { strokeDashoffset: '0' } },
        'ring-in': { '0%': { transform: 'scale(0.4)', opacity: '0' }, '100%': { transform: 'scale(1)', opacity: '1' } },
      },
      animation: {
        'fade-up': 'fade-up 0.9s cubic-bezier(0.22,1,0.36,1) both',
        shimmer: 'shimmer 2.4s linear infinite',
        floaty: 'floaty 6s ease-in-out infinite',
        marquee: 'marquee 34s linear infinite',
        'draw-check': 'draw-check 0.6s cubic-bezier(0.65,0,0.35,1) 0.15s forwards',
      },
    },
  },
  plugins: [],
};
export default config;
