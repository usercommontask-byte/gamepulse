import './globals.css'
import { Orbitron, Exo_2, Rajdhani } from 'next/font/google'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

/* ─── Google Fonts (Next.js font optimization — zero layout shift) ── */
const orbitron = Orbitron({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-orbitron',
  display: 'swap',   // swap = text visible immediately, no FOIT
  preload: true,
})

const exo2 = Exo_2({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-exo2',
  display: 'swap',
  preload: true,
})

const rajdhani = Rajdhani({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-rajdhani',
  display: 'swap',
  preload: false,   // secondary font — lazy load is fine
})

/* ─── Site-wide SEO Metadata ─────────────────────────────────────── */
export const metadata = {
  /* ── Core ───────────────────────────────────────────────────────── */
  metadataBase: new URL('https://gamepulse.online'),

  title: {
    // Each page sets its own title — falls back to this template
    template: '%s | GamePulse',
    default:  'GamePulse — Real-Time Gaming Trends, Server Status & Game Releases',
  },

  description:
    'GamePulse is the real-time heartbeat of gaming. Track trending games on Steam, check live server status for Fortnite, Valorant & more, and browse the latest game release calendar — all in one place.',

  // Keywords — helps with Search Console categorisation
  keywords: [
    'trending games', 'steam trending', 'game server status', 'game releases 2025',
    'fortnite server status', 'valorant server status', 'most played steam games',
    'live player count', 'gaming trends', 'esports live', 'new game releases',
    'game outage tracker', 'steam player count', 'gaming news', 'gamepulse',
  ],

  // Canonical — prevents duplicate content penalty
  alternates: {
    canonical: 'https://gamepulse.online',
  },

  /* ── Robots / Crawling ───────────────────────────────────────────── */
  robots: {
    index:             true,
    follow:            true,
    nocache:           false,
    googleBot: {
      index:                  true,
      follow:                 true,
      noimageindex:           false,
      'max-video-preview':    -1,
      'max-image-preview':    'large',
      'max-snippet':          -1,
    },
  },

  /* ── Open Graph (Facebook, LinkedIn, Discord, WhatsApp) ──────────── */
  openGraph: {
    type:        'website',
    locale:      'en_US',
    url:         'https://gamepulse.online',
    siteName:    'GamePulse',
    title:       'GamePulse — Real-Time Gaming Trends & Server Status',
    description: 'Track trending Steam games, live server status, and upcoming game releases. The real-time heartbeat of gaming.',
    images: [
      {
        url:    '/og-image.png',   // create a 1200×630 image in /public
        width:  1200,
        height: 630,
        alt:    'GamePulse — The Real-Time Heartbeat of Gaming',
        type:   'image/png',
      },
    ],
  },

  /* ── Twitter / X Cards ───────────────────────────────────────────── */
  twitter: {
    card:        'summary_large_image',
    site:        '@GamePulseGG',       // your Twitter handle
    creator:     '@GamePulseGG',
    title:       'GamePulse — Real-Time Gaming Trends & Server Status',
    description: 'Track trending Steam games, live server status, and upcoming game releases.',
    images:      ['/og-image.png'],
  },

  /* ── App / PWA Metadata ──────────────────────────────────────────── */
  applicationName: 'GamePulse',
  generator:       'Next.js',
  referrer:        'origin-when-cross-origin',

  /* ── Author & Publisher ──────────────────────────────────────────── */
  authors:   [{ name: 'GamePulse', url: 'https://gamepulse.online' }],
  publisher: 'GamePulse',
  creator:   'GamePulse',

  /* ── Icons ───────────────────────────────────────────────────────── */
  icons: {
    icon: [
      { url: '/favicon-16x16.png',  sizes: '16x16',  type: 'image/png' },
      { url: '/favicon-32x32.png',  sizes: '32x32',  type: 'image/png' },
      { url: '/favicon-96x96.png',  sizes: '96x96',  type: 'image/png' },
    ],
    apple:   [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
    other:   [{ rel: 'mask-icon', url: '/safari-pinned-tab.svg', color: '#00E5FF' }],
  },

  /* ── Manifest (PWA) ──────────────────────────────────────────────── */
  manifest: '/site.webmanifest',

  /* ── Verification (add these after registering) ─────────────────── */
  verification: {
    google: 'YOUR_GOOGLE_SEARCH_CONSOLE_TOKEN',   // replace after verifying
    // yandex: 'YOUR_YANDEX_TOKEN',
    // bing:   'YOUR_BING_TOKEN',
  },

  /* ── Category ────────────────────────────────────────────────────── */
  category: 'gaming',
}

/* ─── JSON-LD Structured Data ────────────────────────────────────── */
// Helps Google understand your site and enables rich results
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    // Website entity
    {
      '@type':            'WebSite',
      '@id':              'https://gamepulse.online/#website',
      url:                'https://gamepulse.online',
      name:               'GamePulse',
      description:        'The real-time heartbeat of gaming — trending games, server status, and release calendar.',
      publisher:          { '@id': 'https://gamepulse.online/#organization' },
      potentialAction:    {
        '@type':        'SearchAction',
        target:         { '@type': 'EntryPoint', urlTemplate: 'https://gamepulse.online/search?q={search_term_string}' },
        'query-input':  'required name=search_term_string',
      },
      inLanguage: 'en-US',
    },
    // Organization entity
    {
      '@type':     'Organization',
      '@id':       'https://gamepulse.online/#organization',
      name:        'GamePulse',
      url:         'https://gamepulse.online',
      logo: {
        '@type':      'ImageObject',
        url:          'https://gamepulse.online/logo.png',
        width:        512,
        height:       512,
      },
      sameAs: [
        'https://twitter.com/GamePulseGG',
        // Add Reddit, YouTube, Discord links here
      ],
    },
    // WebApplication entity (helps rank for gaming tool queries)
    {
      '@type':           'WebApplication',
      '@id':             'https://gamepulse.online/#webapp',
      name:              'GamePulse',
      url:               'https://gamepulse.online',
      applicationCategory: 'GameApplication',
      operatingSystem:   'Web',
      description:       'Real-time gaming dashboard: trending Steam games, server status tracker, and game release calendar.',
      offers: {
        '@type':    'Offer',
        price:      '0',
        priceCurrency: 'USD',
      },
      featureList: [
        'Real-time Steam trending games',
        'Live game server status tracker',
        'Upcoming game releases calendar',
        'Pulse score popularity ranking',
      ],
    },
  ],
}

/* ─── Root Layout ────────────────────────────────────────────────── */
export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${orbitron.variable} ${exo2.variable} ${rajdhani.variable}`}
    >
      <head>
        {/* ── JSON-LD Structured Data ── */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        {/* ── Preconnect to external domains (performance + LCP) ── */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://cdn.cloudflare.steamstatic.com" />
        <link rel="preconnect" href="https://steamspy.com" />

        {/* ── DNS prefetch for APIs ── */}
        <link rel="dns-prefetch" href="https://api.steampowered.com" />
        <link rel="dns-prefetch" href="https://api.twitch.tv" />

        {/* ── Theme color (browser tab / mobile chrome) ── */}
        <meta name="theme-color" content="#00E5FF" />
        <meta name="msapplication-TileColor" content="#050508" />
        <meta name="msapplication-config" content="/browserconfig.xml" />

        {/* ── Mobile viewport ── */}
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />

        {/* ── Geo tags (optional, helps local SEO) ── */}
        <meta name="geo.region" content="IN-GJ" />

        {/* ── Language ── */}
        <meta httpEquiv="content-language" content="en" />
      </head>

      <body className="font-body antialiased">
        {/* Skip to main content — accessibility (also good for SEO audits) */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 btn-primary"
        >
          Skip to main content
        </a>

        {/* ── Navigation ── */}
        <Navbar />

        {/* ── Main content ── */}
        <main id="main-content" className="min-h-screen pt-[68px]">
          {children}
        </main>

        {/* ── Footer ── */}
        <Footer />
      </body>
    </html>
  )
}
