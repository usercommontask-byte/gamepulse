/* ═══════════════════════════════════════════════════════════════════
   app/sitemap.js
   Auto-generates /sitemap.xml for Google Search Console
   Next.js 14 handles the route automatically
   ═══════════════════════════════════════════════════════════════════ */

export default function sitemap() {
  const baseUrl = 'https://gamepulse.online'

  // Current date for lastModified
  const now = new Date()

  return [
    // ── Homepage — highest priority ──────────────────────────────
    {
      url:             `${baseUrl}`,
      lastModified:    now,
      changeFrequency: 'hourly',   // live data changes constantly
      priority:        1.0,
    },

    // ── Trending Games ───────────────────────────────────────────
    {
      url:             `${baseUrl}/trending`,
      lastModified:    now,
      changeFrequency: 'hourly',
      priority:        0.9,
    },

    // ── Server Status ────────────────────────────────────────────
    {
      url:             `${baseUrl}/server-status`,
      lastModified:    now,
      changeFrequency: 'always',   // status changes in real time
      priority:        0.9,
    },

    // ── Game Releases ────────────────────────────────────────────
    {
      url:             `${baseUrl}/releases`,
      lastModified:    now,
      changeFrequency: 'daily',
      priority:        0.8,
    },
  ]
}
