/* ═══════════════════════════════════════════════════════════════════
   app/robots.js
   Auto-generates /robots.txt for all search engine crawlers
   Next.js 14 serves this at /robots.txt automatically
   ═══════════════════════════════════════════════════════════════════ */

export default function robots() {
  return {
    rules: [
      // ── Allow all crawlers full access ────────────────────────
      {
        userAgent: '*',
        allow: '/',
        // Block API routes from indexing (they return JSON, not pages)
        disallow: [
          '/api/',
          '/_next/',
          '/static/',
        ],
      },
      // ── Google specifically — be explicit ─────────────────────
      {
        userAgent: 'Googlebot',
        allow: '/',
        disallow: ['/api/', '/_next/'],
      },
      // ── Google Image bot — allow game images ──────────────────
      {
        userAgent: 'Googlebot-Image',
        allow: '/',
      },
      // ── Block AI training scrapers (optional, protects content) ─
      {
        userAgent: 'GPTBot',
        disallow: '/',
      },
      {
        userAgent: 'ChatGPT-User',
        disallow: '/',
      },
      {
        userAgent: 'CCBot',
        disallow: '/',
      },
      {
        userAgent: 'anthropic-ai',
        disallow: '/',
      },
    ],

    // ── Point crawlers to your sitemap ────────────────────────────
    sitemap: 'https://gamepulse.online/sitemap.xml',

    // ── Host (helps some crawlers) ────────────────────────────────
    host: 'https://gamepulse.online',
  }
}
