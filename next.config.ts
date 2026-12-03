import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Don't announce the framework in an X-Powered-By header.
  poweredByHeader: false,
  trailingSlash: false,
  
  // Configure external image domains
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.prod.website-files.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
  
  // i18n configuration for client-side routing
  async headers() {
    return [
      // Security headers on every page of both sites (found missing on receipters.com by the ZAP scan).
      {
        source: '/:path*',
        headers: [
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=(), interest-cohort=()' },
        ],
      },
      // receipters.com: only our own pages may frame it; links such as the WhatsApp chat may open new windows.
      {
        source: '/:path*',
        missing: [{ type: 'host', value: '(www\\.)?getstateproof\\.com' }],
        headers: [
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Content-Security-Policy', value: "frame-ancestors 'self'; base-uri 'self'; form-action 'self'; object-src 'none'; upgrade-insecure-requests" },
          { key: 'Cross-Origin-Opener-Policy', value: 'same-origin-allow-popups' },
        ],
      },
      // getstateproof.com loads nothing from other sites, so it gets a full Content Security Policy.
      // See the Security section of its cookie notice.
      {
        source: '/:path*',
        has: [{ type: 'host', value: '(www\\.)?getstateproof\\.com' }],
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline'",
              "style-src 'self' 'unsafe-inline'",
              "img-src 'self' data: blob:",
              "font-src 'self' data:",
              "connect-src 'self'",
              "manifest-src 'self'",
              "worker-src 'self'",
              "frame-src 'none'",
              "frame-ancestors 'none'",
              "base-uri 'self'",
              "form-action 'self'",
              "object-src 'none'",
              'upgrade-insecure-requests',
            ].join('; '),
          },
          { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
        ],
      },
      {
        source: '/locales/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },

  // Legal page aliases. App Store Connect / Play Console and the mobile apps
  // link the canonical paths below; these catch the other names people use.
  async redirects() {
    return [
      { source: '/terms-of-use', destination: '/terms-and-conditions', permanent: true },
      { source: '/terms', destination: '/terms-and-conditions', permanent: true },
      { source: '/eula', destination: '/terms-and-conditions', permanent: true },
      { source: '/privacy', destination: '/privacy-policy', permanent: true },
      // Feature detail pages are for signed-in users: send visitors to sign-in.
      { source: '/features', destination: '/login', permanent: false },
      { source: '/features/:path*', destination: '/login', permanent: false },
    ];
  },

  // Handle static assets serving for translations
  async rewrites() {
    return [
      {
        source: '/locales/:path*',
        destination: '/locales/:path*',
      },
    ];
  },

  // Ensure proper static file handling
  experimental: {
    esmExternals: true,
  },
};

export default nextConfig;