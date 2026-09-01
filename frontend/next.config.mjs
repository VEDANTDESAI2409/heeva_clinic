/**
 * HEEVA Clinic — Next.js configuration
 *
 * Content Security Policy is ENVIRONMENT-AWARE:
 *  - PRODUCTION: strict CSP — script-src 'self' 'unsafe-inline'
 *    ('unsafe-inline' needed because Next injects inline scripts/styles).
 *    'unsafe-eval' is NOT allowed in production.
 *  - DEVELOPMENT: Next.js React Refresh / Webpack HMR uses `eval`, so
 *    'unsafe-eval' is added to script-src ONLY when NODE_ENV !== 'production'.
 *    HMR websocket (ws:) is also allowed only in dev.
 *
 * All other security headers (HSTS, COOP, X-Frame-Options, nosniff,
 * Referrer-Policy) are identical in both environments.
 */

const isDev = process.env.NODE_ENV !== 'production';

// The backend API origin (from NEXT_PUBLIC_API_URL) MUST be allowed in
// connect-src — otherwise every API call (login, dashboard, bookings) is
// blocked by the CSP in the browser. Works for dev AND production backends.
const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api/v1';
const apiOrigin = apiUrl.replace(/\/api\/v1$/, '');

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Hide the x-powered-by header (tiny SEO/security win)
  poweredByHeader: false,

  experimental: {
    // Tree-shakes lucide-react into per-icon modules — smaller bundles,
    // faster first-load evaluation (fewer modules parsed on main thread).
    optimizePackageImports: ['lucide-react'],
    // Respect .browserslistrc when transpiling with SWC — drops transforms
    // & polyfills for browsers we no longer target (IE11-era code removal).
    browsersListForSwc: true,
  },

  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '**' },
      // Backend uploads (dev) — production backend uses https (covered above)
      { protocol: 'http', hostname: 'localhost', port: '3001' },
    ],
  },

  async headers() {
    // ── CSP directives ──────────────────────────────────────────────
    // script-src: dev adds 'unsafe-eval' (React Refresh/HMR requirement)
    const scriptSrc = isDev
      ? "script-src 'self' 'unsafe-inline' 'unsafe-eval'"
      : "script-src 'self' 'unsafe-inline'";

    // connect-src: always includes the API origin (login/dashboard/bookings)
    // + EmailJS. Dev additionally allows HMR websockets.
    const connectSrc = isDev
      ? `connect-src 'self' ${apiOrigin} https://api.emailjs.com ws: http://localhost:*`
      : `connect-src 'self' ${apiOrigin} https://api.emailjs.com`;

    const csp = [
      "default-src 'self'",
      scriptSrc,
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob: https: http://localhost:3001",
      "font-src 'self' data:",
      connectSrc,
      "frame-src 'self' https://www.google.com",
      "base-uri 'self'",
      "form-action 'self'",
    ].join('; ');

    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          // HSTS — force HTTPS (safe once deployed behind TLS)
          { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains; preload' },
          // COOP — isolates the browsing context (bfcache-friendly)
          { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
          // CSP — environment-aware (see header comment)
          { key: 'Content-Security-Policy', value: csp },
        ],
      },
      // Long-lived cache for hashed static assets (immutable)
      {
        source: '/_next/static/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
    ];
  },
};

export default nextConfig;
