export const metadata = {
  title: 'Game Releases 2025 — Upcoming Games Calendar & Hype Scores',
  description:
    'Complete 2025 game release calendar with hype scores, platform info and countdowns. GTA VI, Doom: The Dark Ages, Death Stranding 2, Fable, Ghost of Yotei and every major 2025 game launch.',
  keywords: [
    'game releases 2025', 'upcoming games 2025', 'new games 2025',
    'GTA 6 release date', 'doom the dark ages release', 'death stranding 2 release',
    'fable 2025', 'ghost of yotei release date', 'games coming out 2025',
    'ps5 games 2025', 'xbox games 2025', 'pc games 2025',
  ],
  alternates: { canonical: 'https://gamepulse.online/releases' },
  openGraph: {
    title:       'Game Releases 2025 — Full Calendar | GamePulse',
    description: 'Every major game launch of 2025 with hype scores, countdown timers and platform info.',
    url:         'https://gamepulse.online/releases',
    images:      [{ url: '/og-releases.png', width: 1200, height: 630 }],
  },
  twitter: {
    card:        'summary_large_image',
    title:       'Game Releases 2025 — Full Calendar | GamePulse',
    description: 'GTA VI, Doom, Fable, Ghost of Yotei and every 2025 game release with hype scores.',
    images:      ['/og-releases.png'],
  },
}

export default function ReleasesLayout({ children }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type':    'CollectionPage',
            name:       'Game Releases 2025 — GamePulse',
            description:'Complete 2025 video game release calendar with hype scores and platform info.',
            url:        'https://gamepulse.online/releases',
            about:      { '@type': 'VideoGame' },
            publisher: {
              '@type': 'Organization',
              name:    'GamePulse',
              url:     'https://gamepulse.online',
            },
          }),
        }}
      />
      {children}
    </>
  )
}
