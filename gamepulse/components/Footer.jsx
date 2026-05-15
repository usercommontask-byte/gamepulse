'use client'

import Link from 'next/link'
import {
  Zap,
  TrendingUp,
  Server,
  CalendarDays,
  Twitter,
  Github,
  Youtube,
  MessageCircle,
  ExternalLink,
  Heart,
  ArrowUpRight,
} from 'lucide-react'

/* ─── Footer Link Data ───────────────────────────────────────────── */
const FOOTER_SECTIONS = [
  {
    title: 'Tools',
    links: [
      { href: '/trending',      label: 'Trending Games',    icon: TrendingUp  },
      { href: '/server-status', label: 'Server Status',     icon: Server      },
      { href: '/releases',      label: 'Game Releases',     icon: CalendarDays },
    ],
  },
  {
    title: 'Trending Now',
    links: [
      { href: '/trending?game=fortnite',   label: 'Fortnite Stats',   external: false },
      { href: '/trending?game=valorant',   label: 'Valorant Stats',   external: false },
      { href: '/trending?game=cs2',        label: 'CS2 Stats',        external: false },
      { href: '/trending?game=dota2',      label: 'Dota 2 Stats',     external: false },
      { href: '/trending?game=minecraft',  label: 'Minecraft Stats',  external: false },
    ],
  },
  {
    title: 'Server Status',
    links: [
      { href: '/server-status#fortnite',   label: 'Fortnite Servers'   },
      { href: '/server-status#valorant',   label: 'Valorant Servers'   },
      { href: '/server-status#steam',      label: 'Steam Network'      },
      { href: '/server-status#psn',        label: 'PlayStation Network' },
      { href: '/server-status#xbox',       label: 'Xbox Live'          },
    ],
  },
  {
    title: 'Company',
    links: [
      { href: '/about',      label: 'About GamePulse' },
      { href: '/contact',    label: 'Contact Us'      },
      { href: '/privacy',    label: 'Privacy Policy'  },
      { href: '/terms',      label: 'Terms of Use'    },
      { href: '/sitemap.xml', label: 'Sitemap', external: true },
    ],
  },
]

const SOCIAL_LINKS = [
  {
    href:  'https://twitter.com/GamePulseGG',
    label: 'GamePulse on Twitter / X',
    icon:  Twitter,
    color: 'hover:text-[#1DA1F2]',
  },
  {
    href:  'https://youtube.com/@GamePulseGG',
    label: 'GamePulse on YouTube',
    icon:  Youtube,
    color: 'hover:text-[#FF0000]',
  },
  {
    href:  'https://discord.gg/gamepulse',
    label: 'GamePulse Discord Server',
    icon:  MessageCircle,
    color: 'hover:text-[#5865F2]',
  },
  {
    href:  'https://github.com/gamepulse-gg',
    label: 'GamePulse on GitHub',
    icon:  Github,
    color: 'hover:text-white',
  },
]

/* ─── SEO Keywords shown as footer tags (helps indexing) ─────────── */
const SEO_TAGS = [
  'Trending Games', 'Steam Player Count', 'Server Status',
  'Game Releases 2025', 'Fortnite Status', 'Valorant Status',
  'CS2 Stats', 'Live Player Count', 'Gaming Trends', 'Esports Live',
]

/* ─── Footer Component ───────────────────────────────────────────── */
export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer
      role="contentinfo"
      aria-label="GamePulse site footer"
      className="relative mt-20 border-t border-pulse-border overflow-hidden"
    >
      {/* ── Background ambient glow ──────────────────────────────── */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at bottom, rgba(0,229,255,0.05) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      {/* ── Top divider glow ─────────────────────────────────────── */}
      <div className="divider-cyan" aria-hidden="true" />

      {/* ── Main Footer Content ───────────────────────────────────── */}
      <div className="page-wrapper relative z-10">

        {/* ── Top section: Brand + Links ──────────────────────────── */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10">

          {/* Brand column — spans 2 cols on large */}
          <div className="lg:col-span-2 flex flex-col gap-5">

            {/* Logo */}
            <Link
              href="/"
              aria-label="GamePulse home"
              className="flex items-center gap-2.5 group w-fit"
            >
              <div className="relative w-9 h-9 flex items-center justify-center">
                <div
                  className="absolute inset-0 rounded-xl bg-pulse-cyan/10 border border-pulse-cyan/30
                             group-hover:bg-pulse-cyan/20 transition-all duration-300"
                />
                <Zap size={17} className="relative z-10 text-pulse-cyan" fill="currentColor" />
                <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-pulse-pink border-2 border-[#050508] animate-pulse" />
              </div>
              <div>
                <div className="font-display font-800 text-lg tracking-wide leading-none">
                  <span className="text-white">GAME</span>
                  <span className="text-gradient-cyan">PULSE</span>
                </div>
                <div className="text-[0.6rem] font-mono tracking-[0.18em] text-pulse-muted uppercase mt-0.5">
                  The Heartbeat of Gaming
                </div>
              </div>
            </Link>

            {/* Description — SEO-rich paragraph */}
            <p className="text-sm text-pulse-subtext font-body leading-relaxed max-w-xs">
              GamePulse is your real-time gaming dashboard — track{' '}
              <Link href="/trending" className="text-pulse-cyan hover:underline">
                trending Steam games
              </Link>
              , monitor{' '}
              <Link href="/server-status" className="text-pulse-cyan hover:underline">
                live server status
              </Link>
              , and browse the{' '}
              <Link href="/releases" className="text-pulse-cyan hover:underline">
                game release calendar
              </Link>
              . The pulse of gaming, always live.
            </p>

            {/* Social links */}
            <div className="flex items-center gap-2" role="list" aria-label="Social media links">
              {SOCIAL_LINKS.map(({ href, label, icon: Icon, color }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  role="listitem"
                  className={`
                    w-9 h-9 rounded-lg flex items-center justify-center
                    bg-pulse-card border border-pulse-border
                    text-pulse-muted transition-all duration-200
                    hover:border-pulse-cyan/30 hover:bg-white/4
                    ${color}
                  `}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>

            {/* Live status chip */}
            <div className="flex items-center gap-2 w-fit px-3 py-1.5 rounded-lg bg-pulse-card border border-pulse-border">
              <span className="status-online-dot" />
              <span className="font-mono text-xs text-pulse-subtext">All systems operational</span>
            </div>
          </div>

          {/* Link columns */}
          {FOOTER_SECTIONS.map((section) => (
            <div key={section.title} className="flex flex-col gap-4">
              <h3 className="font-display text-[0.7rem] font-700 tracking-[0.15em] text-pulse-cyan uppercase">
                {section.title}
              </h3>
              <nav aria-label={`${section.title} links`}>
                <ul className="flex flex-col gap-2.5" role="list">
                  {section.links.map(({ href, label, icon: Icon, external }) => (
                    <li key={href} role="listitem">
                      {external ? (
                        <a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center gap-2 text-sm text-pulse-subtext
                                     hover:text-pulse-cyan transition-colors duration-150 font-body"
                        >
                          {Icon && <Icon size={13} className="text-pulse-muted group-hover:text-pulse-cyan transition-colors" />}
                          {label}
                          <ExternalLink size={10} className="text-pulse-muted opacity-0 group-hover:opacity-100 transition-opacity" />
                        </a>
                      ) : (
                        <Link
                          href={href}
                          className="group flex items-center gap-2 text-sm text-pulse-subtext
                                     hover:text-pulse-cyan transition-colors duration-150 font-body"
                        >
                          {Icon && <Icon size={13} className="text-pulse-muted group-hover:text-pulse-cyan transition-colors" />}
                          {label}
                          <ArrowUpRight
                            size={11}
                            className="text-pulse-muted opacity-0 group-hover:opacity-60 transition-opacity ml-auto"
                          />
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          ))}
        </div>

        {/* ── SEO Tags Row ─────────────────────────────────────────── */}
        {/* These keyword tags help with search indexing */}
        <div className="py-4 border-t border-pulse-border/50">
          <p className="text-[0.65rem] text-pulse-muted font-mono tracking-wide mb-2 uppercase">
            Popular Searches:
          </p>
          <div className="flex flex-wrap gap-2" role="list" aria-label="Popular search topics">
            {SEO_TAGS.map((tag) => (
              <span
                key={tag}
                role="listitem"
                className="px-2 py-0.5 rounded text-[0.65rem] font-body text-pulse-muted
                           border border-pulse-border/60 bg-pulse-card/50"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* ── Bottom bar ────────────────────────────────────────────── */}
        <div className="py-5 border-t border-pulse-border/50 flex flex-col sm:flex-row items-center justify-between gap-3">

          {/* Copyright */}
          <p className="text-xs text-pulse-muted font-body text-center sm:text-left">
            © {currentYear}{' '}
            <Link href="/" className="text-pulse-subtext hover:text-pulse-cyan transition-colors">
              GamePulse.online
            </Link>
            {' '}— All rights reserved.
          </p>

          {/* Made with love */}
          <p className="flex items-center gap-1.5 text-xs text-pulse-muted font-body">
            Built with
            <Heart size={11} className="text-pulse-pink fill-pulse-pink" />
            for gamers worldwide
          </p>

          {/* Legal links */}
          <div className="flex items-center gap-4" role="navigation" aria-label="Legal links">
            {[
              { href: '/privacy', label: 'Privacy' },
              { href: '/terms',   label: 'Terms'   },
              { href: '/sitemap.xml', label: 'Sitemap' },
            ].map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="text-xs text-pulse-muted hover:text-pulse-subtext transition-colors font-body"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* ── Structured data for footer (SEO) ─────────────────────── */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'SiteLinksSearchBox',
            url: 'https://gamepulse.online',
            potentialAction: {
              '@type': 'SearchAction',
              target: 'https://gamepulse.online/search?q={search_term_string}',
              'query-input': 'required name=search_term_string',
            },
          }),
        }}
      />
    </footer>
  )
}
