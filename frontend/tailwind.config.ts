import type { Config } from 'tailwindcss';

/**
 * ═══════════════════════════════════════════════════════════════════════════
 *  HEEVA Clinic — Design Tokens (Volume 3 — Brand Guidelines)
 * ═══════════════════════════════════════════════════════════════════════════
 *  OFFICIAL BRAND PALETTE v2 (provided by clinic owner, Aug 2026):
 *
 *  Primary          #002966  → brand-800   (main CTA buttons, deep navy)
 *  Secondary/Accent #019F99  → brand-600   (links, icons, chips, highlights)
 *  Light Accent     #DDF7F2  → brand-100   (soft backgrounds, highlight fills)
 *  Background       #FFFFFF / #F5F9FA      (white / ink-50 page backgrounds)
 *  Text             #475569  → ink-600     (body/paragraph text)
 *
 *  Supporting (semantic, kept from v1):
 *  Warning #F59E0B (amber) — stars, special CTAs   ·  Error #EF4444
 *  Border #E5E7EB · Heading #1E293B · Footer/dark sections = deep navy (brand-950)
 *
 *  ⚠️ CHANGE COLORS HERE ONLY — the entire site updates instantly.
 * ═══════════════════════════════════════════════════════════════════════════
 */
const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#F2FBFA',
          100: '#DDF7F2', // Light Accent
          200: '#BCEDE4',
          300: '#8BDDD1',
          400: '#4CC6B8',
          500: '#1FB0A4',
          600: '#019F99', // Secondary / Accent
          700: '#027E79',
          800: '#002966', // Primary (navy)
          900: '#002253',
          950: '#001A41', // Footer & dark sections (deep navy)
        },
        accent: {
          50: '#FFFBEB',
          100: '#FEF3C7',
          400: '#FBBF24',
          500: '#F59E0B', // Warning
          600: '#D97706',
        },
        ink: {
          50: '#F5F9FA', // Background
          100: '#F1F5F9',
          200: '#E5E7EB', // Border
          300: '#CBD5E1',
          400: '#94A3B8',
          500: '#64748B',
          600: '#475569', // Text
          700: '#334155',
          800: '#1E293B', // Heading
          900: '#0F172A',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(15,23,42,.06), 0 8px 24px -12px rgba(15,23,42,.12)',
        lift: '0 2px 4px rgba(15,23,42,.05), 0 16px 40px -16px rgba(0,41,102,.25)',
      },
      borderRadius: { xl2: '1.25rem' },
      keyframes: {
        // NOTE: intentionally NO opacity change — text must paint instantly
        // for LCP. Animation is transform-only (visible from frame 0).
        'fade-up': {
          '0%': { transform: 'translateY(12px)' },
          '100%': { transform: 'translateY(0)' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      animation: {
        'fade-up': 'fade-up .5s ease-out both',
        float: 'float 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
export default config;
