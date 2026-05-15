/* ─────────────────────────────────────────────────────────────────
   app/server-status/layout.jsx
   SEO metadata for the server status page
   ───────────────────────────────────────────────────────────────── */

export const metadata = {
  title: 'Game Server Status — Is Fortnite, Valorant, Steam Down?',
  description:
    'Check live server status for Fortnite, Valorant, CS2, Steam, PlayStation Network, Xbox Live and 100+ more. Real-time ping, uptime history and incident reports. Free, no sign-up.',
  keywords: [
    'fortnite server status', 'valorant server status', 'is steam down',
    'xbox live status', 'psn down', 'cs2 server status', 'apex legends servers',
    'game server status', 'is fortnite down', 'game outage tracker',
    'playstation network status', 'minecraft server status',
  ],
  alternates: {
    canonical: 'https://gamepulse.online/server-status',
  },
  openGraph: {
    title:       'Game Server Status — Live Monitoring | GamePulse',
    description: 'Is your game server down? Check live status for Fortnite, Valorant, Steam, PSN, Xbox Live and 100+ more.',
    url:         'https://gamepulse.online/server-status',
    images:      [{ url: '/og-server-status.png', width: 1200, height: 630 }],
  },
  twitter: {
    card:        'summary_large_image',
    title:       'Game Server Status — Is It Down? | GamePulse',
    description: 'Live server status for Fortnite, Valorant, Steam, PSN, Xbox Live and 100+ games.',
    images:      ['/og-server-status.png'],
  },
}

export default function ServerStatusLayout({ children }) {
  return (
    <>
      {/* JSON-LD: Service schema — helps Google understand this is a status tool */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type':    'WebPage',
            name:       'Game Server Status — GamePulse',
            description:'Live server status monitoring for popular games and gaming platforms.',
            url:        'https://gamepulse.online/server-status',
            mainEntity: {
              '@type':       'Service',
              name:          'GamePulse Server Status Monitor',
              serviceType:   'Game Server Monitoring',
              description:   'Real-time status checks for game servers including Fortnite, Valorant, CS2, Steam, PlayStation Network and Xbox Live.',
              provider: {
                '@type': 'Organization',
                name:    'GamePulse',
                url:     'https://gamepulse.online',
              },
              areaServed: 'Worldwide',
              availableChannel: {
                '@type':       'ServiceChannel',
                serviceUrl:    'https://gamepulse.online/server-status',
                serviceType:   'Web',
              },
            },
          }),
        }}
      />
      {children}
    </>
  )
}
