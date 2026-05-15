/* ─────────────────────────────────────────────────────────────────
   app/trending/layout.jsx
   Provides SEO metadata for the trending page.
   Kept separate from page.jsx because page.jsx uses 'use client'.
   ───────────────────────────────────────────────────────────────── */

export const metadata = {
  title: 'Trending Games Right Now — Live Steam Player Counts',
  description:
    'See what games are trending on Steam right now. Live player counts, Pulse Scores, 24-hour peaks, and momentum rankings updated every 60 seconds. Free, no sign-up.',
  keywords: [
    'trending games', 'most played steam games', 'live steam player count',
    'what games are popular right now', 'steam trending 2025',
    'top steam games today', 'gaming trends live',
  ],
  alternates: {
    canonical: 'https://gamepulse.online/trending',
  },
  openGraph: {
    title:       'Trending Games Right Now | GamePulse',
    description: 'Live Steam player counts, Pulse Scores, and trending momentum — updated every 60 seconds.',
    url:         'https://gamepulse.online/trending',
    images:      [{ url: '/og-trending.png', width: 1200, height: 630 }],
  },
  twitter: {
    card:        'summary_large_image',
    title:       'Trending Games Right Now | GamePulse',
    description: 'Live Steam trending games with player counts and Pulse Scores.',
    images:      ['/og-trending.png'],
  },
}

export default function TrendingLayout({ children }) {
  return (
    <>
      {/* JSON-LD: ItemList schema — helps Google show game list in results */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type':    'CollectionPage',
            name:       'Trending Games — GamePulse',
            description:'Real-time trending Steam games ranked by Pulse Score™',
            url:        'https://gamepulse.online/trending',
            publisher: {
              '@type': 'Organization',
              name:    'GamePulse',
              url:     'https://gamepulse.online',
            },
            about: {
              '@type': 'VideoGame',
              name:    'Steam Games',
            },
          }),
        }}
      />
      {children}
    </>
  )
}
