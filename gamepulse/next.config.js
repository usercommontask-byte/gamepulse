/** @type {import('next').NextConfig} */
const nextConfig = {

  // ─── SEO & Crawling ───────────────────────────────────────────────
  // Generates /sitemap.xml and /robots.txt automatically from app/sitemap.js & app/robots.js
  // No extra config needed — Next.js 14 handles it natively

  // ─── Image Optimization ───────────────────────────────────────────
  images: {
    remotePatterns: [
      // Steam game cover images
      {
        protocol: 'https',
        hostname: 'cdn.cloudflare.steamstatic.com',
        pathname: '/steam/apps/**',
      },
      {
        protocol: 'https',
        hostname: 'steamcdn-a.akamaihd.net',
        pathname: '/steam/apps/**',
      },
      // Twitch CDN for streamer thumbnails
      {
        protocol: 'https',
        hostname: 'static-cdn.jtvnw.net',
        pathname: '/**',
      },
      // IGDB / game database images
      {
        protocol: 'https',
        hostname: 'images.igdb.com',
        pathname: '/igdb/image/upload/**',
      },
      // Generic game assets
      {
        protocol: 'https',
        hostname: 'www.igdb.com',
        pathname: '/**',
      },
    ],
    // Image formats for best performance & Core Web Vitals
    formats: ['image/avif', 'image/webp'],
    // Cache optimized images for 60 seconds (good balance for live data)
    minimumCacheTTL: 60,
  },

  // ─── HTTP Security & SEO Headers ─────────────────────────────────
  async headers() {
    return [
      {
        // Apply to all routes
        source: '/:path*',
        headers: [
          // Prevent clickjacking — protects SEO trust signals
          { key: 'X-Frame-Options',         value: 'DENY' },
          // Prevent MIME sniffing — security + trust
          { key: 'X-Content-Type-Options',  value: 'nosniff' },
          // Control referrer info sent to other sites
          { key: 'Referrer-Policy',          value: 'strict-origin-when-cross-origin' },
          // Permissions policy — limit browser feature access
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
          // Content Security Policy — helps Google trust your site
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-eval' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com",
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              "font-src 'self' https://fonts.gstatic.com",
              "img-src 'self' data: blob: https://cdn.cloudflare.steamstatic.com https://steamcdn-a.akamaihd.net https://static-cdn.jtvnw.net https://images.igdb.com",
              "connect-src 'self' https://api.steampowered.com https://store.steampowered.com https://steamspy.com https://api.twitch.tv https://www.google-analytics.com",
              "frame-ancestors 'none'",
            ].join('; '),
          },
        ],
      },
      // ── Cache static assets aggressively for performance ──────────
      {
        source: '/static/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      // ── API routes — no cache (live data) ────────────────────────
      {
        source: '/api/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'no-store, max-age=0',
          },
        ],
      },
    ]
  },

  // ─── Redirects for SEO (canonical URLs, no duplicate content) ────
  async redirects() {
    return [
      // Redirect www → non-www (or flip — pick ONE canonical form)
      // Uncomment after deploying with your domain:
      // {
      //   source: '/:path*',
      //   has: [{ type: 'host', value: 'www.gamepulse.online' }],
      //   destination: 'https://gamepulse.online/:path*',
      //   permanent: true,   // 301 redirect — passes SEO juice
      // },

      // Legacy / short URLs → full pages
      { source: '/trending',       destination: '/trending',       permanent: false },
      { source: '/status',         destination: '/server-status',  permanent: true  },
      { source: '/servers',        destination: '/server-status',  permanent: true  },
      { source: '/games',          destination: '/trending',       permanent: true  },
      { source: '/calendar',       destination: '/releases',       permanent: true  },
      { source: '/upcoming',       destination: '/releases',       permanent: true  },
      { source: '/new-releases',   destination: '/releases',       permanent: true  },
    ]
  },

  // ─── Compiler Options ─────────────────────────────────────────────
  compiler: {
    // Remove console.log in production (cleaner, faster)
    removeConsole: process.env.NODE_ENV === 'production'
      ? { exclude: ['error', 'warn'] }
      : false,
  },

  // ─── Performance ──────────────────────────────────────────────────
  // Compress responses — faster load = better Core Web Vitals = better SEO
  compress: true,

  // Power header removed — minor security improvement
  poweredByHeader: false,

  // Enable React strict mode — catches bugs early
  reactStrictMode: true,

  // ─── Experimental ─────────────────────────────────────────────────
  experimental: {
    // Faster package imports — better LCP (Largest Contentful Paint)
    optimizePackageImports: ['lucide-react', 'framer-motion'],
  },
}

module.exports = nextConfig
