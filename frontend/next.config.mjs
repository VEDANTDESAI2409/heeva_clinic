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
    ],
  },
  async headers() {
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
          // CSP — allow self + inline styles (Next injects style tags),
          // EmailJS API + backend API for connect-src, Google Maps for frames
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline'",
              "style-src 'self' 'unsafe-inline'",
              "img-src 'self' data: blob: https:",
              "font-src 'self' data:",
              "connect-src 'self' http://localhost:3001 https://api.emailjs.com",
              "frame-src 'self' https://www.google.com",
              "base-uri 'self'",
              "form-action 'self'",
            ].join('; '),
          },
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
