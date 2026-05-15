import Link from 'next/link'
import {
  TrendingUp, Server, CalendarDays, Zap, ArrowRight,
  Users, Activity, Clock, ChevronRight, Star,
  Flame, Wifi, WifiOff, CheckCircle2,
} from 'lucide-react'

/* ─── Page-level SEO metadata ────────────────────────────────────── */
export const metadata = {
  title: 'GamePulse — Real-Time Gaming Trends, Server Status & Game Releases',
  description:
    'Track trending Steam games live, check server status for Fortnite, Valorant, CS2 & more, and browse the complete game release calendar. GamePulse — the real-time heartbeat of gaming.',
  alternates: { canonical: 'https://gamepulse.online' },
  openGraph: {
    title:       'GamePulse — The Real-Time Heartbeat of Gaming',
    description: 'Live trending games, server status tracker & game release calendar — all in one place.',
    url:         'https://gamepulse.online',
    images:      [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
}

/* ─── Static data for hero ticker ───────────────────────────────── */
const TICKER_ITEMS = [
  { label: 'CS2',        players: '1.2M',  change: '+8%',  hot: true  },
  { label: 'Fortnite',   players: '890K',  change: '+12%', hot: true  },
  { label: 'Dota 2',     players: '612K',  change: '-2%',  hot: false },
  { label: 'Apex',       players: '480K',  change: '+5%',  hot: false },
  { label: 'Minecraft',  players: '376K',  change: '+3%',  hot: false },
  { label: 'Valorant',   players: '298K',  change: '+19%', hot: true  },
  { label: 'PUBG',       players: '201K',  change: '-4%',  hot: false },
  { label: 'GTA V',      players: '185K',  change: '+1%',  hot: false },
  { label: 'R6 Siege',   players: '142K',  change: '+7%',  hot: false },
  { label: 'Elden Ring', players: '98K',   change: '+22%', hot: true  },
]

/* ─── Server status preview data ────────────────────────────────── */
const SERVER_PREVIEW = [
  { name: 'Fortnite',        status: 'online',  ping: '24ms'  },
  { name: 'Valorant',        status: 'online',  ping: '18ms'  },
  { name: 'Steam',           status: 'online',  ping: '12ms'  },
  { name: 'PlayStation Net', status: 'warning', ping: '210ms' },
  { name: 'Xbox Live',       status: 'online',  ping: '31ms'  },
  { name: 'CS2',             status: 'online',  ping: '22ms'  },
]

/* ─── Upcoming releases preview ─────────────────────────────────── */
const RELEASES_PREVIEW = [
  { title: 'GTA VI',           date: 'May 26, 2025',  genre: 'Action',    hype: 99 },
  { title: 'Death Stranding 2',date: 'Jun 5, 2025',   genre: 'Adventure', hype: 91 },
  { title: 'Split Fiction',    date: 'Mar 6, 2025',   genre: 'Co-op',     hype: 87 },
  { title: 'Doom: The Dark Ages',date:'May 15, 2025', genre: 'FPS',       hype: 94 },
]

/* ─── Stats ──────────────────────────────────────────────────────── */
const STATS = [
  { value: '50K+',  label: 'Games Tracked',   icon: Activity  },
  { value: '120+',  label: 'Servers Monitored',icon: Server    },
  { value: '24/7',  label: 'Live Updates',     icon: Clock     },
  { value: '500K+', label: 'Monthly Visitors', icon: Users     },
]

/* ─── Status dot helper ──────────────────────────────────────────── */
function StatusDot({ status }) {
  if (status === 'online')  return <span className="status-online-dot"  aria-hidden="true" />
  if (status === 'warning') return <span className="status-warning-dot" aria-hidden="true" />
  return                           <span className="status-offline-dot" aria-hidden="true" />
}

/* ─── Homepage ───────────────────────────────────────────────────── */
export default function HomePage() {
  return (
    <>
      {/* ════════════════════════════════════════════════════════════
          HERO SECTION
          ════════════════════════════════════════════════════════════ */}
      <section
        aria-labelledby="hero-heading"
        className="relative min-h-[90vh] flex flex-col items-center justify-center text-center px-4 overflow-hidden"
      >
        {/* Background elements */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          {/* Large cyan glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px]"
            style={{ background: 'radial-gradient(ellipse, rgba(0,229,255,0.06) 0%, transparent 65%)' }}
          />
          {/* Pink glow bottom-right */}
          <div className="absolute bottom-10 right-10 w-[300px] h-[300px]"
            style={{ background: 'radial-gradient(ellipse, rgba(255,45,107,0.06) 0%, transparent 70%)' }}
          />
          {/* Decorative corner lines */}
          <div className="absolute top-8 left-8 w-16 h-16 border-t-2 border-l-2 border-pulse-cyan/20 rounded-tl-xl" />
          <div className="absolute top-8 right-8 w-16 h-16 border-t-2 border-r-2 border-pulse-cyan/20 rounded-tr-xl" />
          <div className="absolute bottom-8 left-8 w-16 h-16 border-b-2 border-l-2 border-pulse-cyan/20 rounded-bl-xl" />
          <div className="absolute bottom-8 right-8 w-16 h-16 border-b-2 border-r-2 border-pulse-cyan/20 rounded-br-xl" />
        </div>

        <div className="relative z-10 flex flex-col items-center gap-6 max-w-4xl mx-auto">
          {/* Live badge */}
          <div className="animate-entry flex items-center gap-2 px-4 py-2 rounded-full
                          bg-pulse-card border border-pulse-border
                          text-xs font-mono tracking-widest uppercase">
            <span className="w-2 h-2 rounded-full bg-pulse-pink animate-pulse" />
            <span className="text-pulse-subtext">Live Data ·</span>
            <span className="text-pulse-cyan">Updated Every 60s</span>
          </div>

          {/* Main heading — keyword-rich for SEO */}
          <h1
            id="hero-heading"
            className="animate-entry animate-entry-delay-1 font-display font-900
                       leading-[1.08] tracking-tight"
          >
            <span className="block text-white">The Real-Time</span>
            <span className="block text-gradient-cyan">Heartbeat of</span>
            <span className="block text-white">Gaming.</span>
          </h1>

          {/* Subheading */}
          <p className="animate-entry animate-entry-delay-2 max-w-2xl text-base sm:text-lg
                        text-pulse-subtext font-body leading-relaxed">
            Track <strong className="text-pulse-text">trending Steam games</strong>, monitor{' '}
            <strong className="text-pulse-text">live server status</strong> for your favourite games,
            and never miss a <strong className="text-pulse-text">new game release</strong> —
            all in one place, always live.
          </p>

          {/* CTA buttons */}
          <div className="animate-entry animate-entry-delay-3 flex flex-wrap items-center justify-center gap-3">
            <Link href="/trending" className="btn-primary gap-2 text-sm px-6 py-3">
              <TrendingUp size={16} />
              View Trending Games
              <ArrowRight size={14} />
            </Link>
            <Link href="/server-status" className="btn-outline gap-2 text-sm px-6 py-3">
              <Server size={16} />
              Check Server Status
            </Link>
          </div>

          {/* Quick nav pills */}
          <div className="animate-entry animate-entry-delay-4 flex flex-wrap justify-center gap-2 mt-2">
            {[
              { href: '/releases',      label: '📅 New Releases'    },
              { href: '/trending?game=cs2',     label: '🎯 CS2 Stats'       },
              { href: '/trending?game=fortnite', label: '⚡ Fortnite Stats'  },
              { href: '/server-status#valorant', label: '🟢 Valorant Status' },
            ].map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="px-3 py-1.5 rounded-full text-xs font-body text-pulse-subtext
                           border border-pulse-border bg-pulse-card
                           hover:border-pulse-cyan/30 hover:text-pulse-cyan
                           transition-all duration-200"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════
          LIVE TICKER
          ════════════════════════════════════════════════════════════ */}
      <section aria-label="Live game player counts ticker" className="relative py-3 border-y border-pulse-border overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'linear-gradient(90deg, #050508 0%, transparent 8%, transparent 92%, #050508 100%)' }}
          aria-hidden="true"
        />

        {/* Label */}
        <div className="absolute left-0 top-0 bottom-0 z-10 flex items-center px-4
                        bg-gradient-to-r from-[#050508] via-[#050508] to-transparent pr-8">
          <span className="live-dot font-mono text-[0.65rem] tracking-widest whitespace-nowrap">LIVE</span>
        </div>

        {/* Scrolling ticker */}
        <div className="ticker-wrap pl-24" role="marquee" aria-live="off">
          <div className="ticker-track">
            {/* Doubled for seamless loop */}
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
              <div
                key={i}
                className="inline-flex items-center gap-3 px-6 border-r border-pulse-border/40 last:border-r-0"
              >
                {item.hot && <Flame size={12} className="text-pulse-pink flex-shrink-0" />}
                <span className="font-mono font-600 text-sm text-pulse-text whitespace-nowrap">
                  {item.label}
                </span>
                <span className="font-mono text-xs text-pulse-subtext">{item.players}</span>
                <span className={`font-mono text-xs font-600 ${item.change.startsWith('+') ? 'text-pulse-green' : 'text-pulse-pink'}`}>
                  {item.change}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════
          STATS ROW
          ════════════════════════════════════════════════════════════ */}
      <section aria-label="GamePulse platform statistics" className="page-wrapper py-14">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {STATS.map(({ value, label, icon: Icon }) => (
            <div key={label} className="card p-5 flex flex-col items-center text-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-pulse-cyan/10 border border-pulse-cyan/20
                              flex items-center justify-center mb-1">
                <Icon size={18} className="text-pulse-cyan" />
              </div>
              <div className="stat-number text-2xl sm:text-3xl">{value}</div>
              <div className="text-xs text-pulse-subtext font-body">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════
          3 FEATURE CARDS
          ════════════════════════════════════════════════════════════ */}
      <section aria-labelledby="features-heading" className="page-wrapper pb-20">
        <div className="text-center mb-10">
          <p className="section-label mb-2">What We Track</p>
          <h2 id="features-heading" className="section-title">
            Three tools. One dashboard.
          </h2>
          <p className="text-pulse-subtext font-body text-sm mt-3 max-w-xl mx-auto">
            Everything a gamer needs — trending games, server health, and upcoming launches.
            No sign-up. Always free.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* ── Card 1: Trending Games ──────────────────────────── */}
          <article
            aria-labelledby="feature-trending"
            className="card p-0 overflow-hidden flex flex-col group"
          >
            {/* Card header */}
            <div className="p-6 pb-4 flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-9 h-9 rounded-xl bg-pulse-cyan/10 border border-pulse-cyan/20 flex items-center justify-center">
                    <TrendingUp size={17} className="text-pulse-cyan" />
                  </div>
                  <span className="badge badge-cyan">Live</span>
                </div>
                <h3 id="feature-trending" className="font-display text-base font-700 text-pulse-text leading-snug">
                  Trending Games
                </h3>
                <p className="text-xs text-pulse-subtext font-body mt-1.5 leading-relaxed">
                  Real-time Steam player counts, Pulse scores, and trending momentum.
                </p>
              </div>
            </div>

            {/* Mini game list */}
            <div className="px-4 flex-1">
              <div className="rounded-xl border border-pulse-border overflow-hidden">
                {TICKER_ITEMS.slice(0, 5).map((game, i) => (
                  <div
                    key={game.label}
                    className="flex items-center justify-between px-3 py-2.5
                               border-b border-pulse-border/60 last:border-b-0
                               hover:bg-white/2 transition-colors"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-xs text-pulse-muted w-4 text-right">{i + 1}</span>
                      {game.hot && <Flame size={11} className="text-pulse-pink" />}
                      <span className="font-body text-xs font-500 text-pulse-text">{game.label}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-pulse-subtext">{game.players}</span>
                      <span className={`font-mono text-xs font-600 w-10 text-right
                        ${game.change.startsWith('+') ? 'text-pulse-green' : 'text-pulse-pink'}`}>
                        {game.change}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="p-4 pt-3">
              <Link
                href="/trending"
                className="w-full flex items-center justify-center gap-2
                           py-2.5 rounded-xl text-xs font-display font-700 tracking-wider uppercase
                           bg-pulse-cyan/8 border border-pulse-cyan/20 text-pulse-cyan
                           hover:bg-pulse-cyan/15 hover:border-pulse-cyan/40
                           transition-all duration-200"
              >
                View All Trending <ChevronRight size={14} />
              </Link>
            </div>
          </article>

          {/* ── Card 2: Server Status ───────────────────────────── */}
          <article
            aria-labelledby="feature-status"
            className="card p-0 overflow-hidden flex flex-col group"
          >
            <div className="p-6 pb-4 flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-9 h-9 rounded-xl bg-pulse-green/10 border border-pulse-green/20 flex items-center justify-center">
                    <Server size={17} className="text-pulse-green" />
                  </div>
                  <span className="badge badge-green">Monitoring</span>
                </div>
                <h3 id="feature-status" className="font-display text-base font-700 text-pulse-text leading-snug">
                  Server Status
                </h3>
                <p className="text-xs text-pulse-subtext font-body mt-1.5 leading-relaxed">
                  Live health checks for 120+ game servers. Know before you launch.
                </p>
              </div>
            </div>

            {/* Server list */}
            <div className="px-4 flex-1">
              <div className="rounded-xl border border-pulse-border overflow-hidden">
                {SERVER_PREVIEW.map((server) => (
                  <div
                    key={server.name}
                    className="flex items-center justify-between px-3 py-2.5
                               border-b border-pulse-border/60 last:border-b-0
                               hover:bg-white/2 transition-colors"
                  >
                    <div className="flex items-center gap-2.5">
                      <StatusDot status={server.status} />
                      <span className="font-body text-xs font-500 text-pulse-text">{server.name}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`font-mono text-[0.65rem] font-600 capitalize
                        ${server.status === 'online'  ? 'text-pulse-green'  : ''}
                        ${server.status === 'warning' ? 'text-pulse-yellow' : ''}
                        ${server.status === 'offline' ? 'text-pulse-pink'   : ''}`}>
                        {server.status}
                      </span>
                      <span className="font-mono text-[0.65rem] text-pulse-muted">{server.ping}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 pt-3">
              <Link
                href="/server-status"
                className="w-full flex items-center justify-center gap-2
                           py-2.5 rounded-xl text-xs font-display font-700 tracking-wider uppercase
                           bg-pulse-green/8 border border-pulse-green/20 text-pulse-green
                           hover:bg-pulse-green/15 hover:border-pulse-green/40
                           transition-all duration-200"
              >
                Check All Servers <ChevronRight size={14} />
              </Link>
            </div>
          </article>

          {/* ── Card 3: Game Releases ───────────────────────────── */}
          <article
            aria-labelledby="feature-releases"
            className="card p-0 overflow-hidden flex flex-col group"
          >
            <div className="p-6 pb-4 flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-9 h-9 rounded-xl bg-pulse-purple/10 border border-pulse-purple/20 flex items-center justify-center">
                    <CalendarDays size={17} className="text-pulse-purple" />
                  </div>
                  <span className="badge badge-purple">Calendar</span>
                </div>
                <h3 id="feature-releases" className="font-display text-base font-700 text-pulse-text leading-snug">
                  Game Releases
                </h3>
                <p className="text-xs text-pulse-subtext font-body mt-1.5 leading-relaxed">
                  Upcoming launches with hype scores so you know what to watch.
                </p>
              </div>
            </div>

            {/* Releases list */}
            <div className="px-4 flex-1">
              <div className="rounded-xl border border-pulse-border overflow-hidden">
                {RELEASES_PREVIEW.map((game) => (
                  <div
                    key={game.title}
                    className="px-3 py-2.5 border-b border-pulse-border/60 last:border-b-0
                               hover:bg-white/2 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-body text-xs font-600 text-pulse-text truncate pr-2">{game.title}</span>
                      <span className="badge badge-muted text-[0.6rem] flex-shrink-0">{game.genre}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[0.65rem] text-pulse-muted">{game.date}</span>
                      {/* Hype bar */}
                      <div className="flex items-center gap-1.5">
                        <div className="pulse-bar-track w-16">
                          <div
                            className="pulse-bar-fill"
                            style={{ width: `${game.hype}%` }}
                            role="meter"
                            aria-valuenow={game.hype}
                            aria-valuemin={0}
                            aria-valuemax={100}
                            aria-label={`Hype score ${game.hype}%`}
                          />
                        </div>
                        <span className="font-mono text-[0.65rem] text-pulse-cyan font-600">{game.hype}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 pt-3">
              <Link
                href="/releases"
                className="w-full flex items-center justify-center gap-2
                           py-2.5 rounded-xl text-xs font-display font-700 tracking-wider uppercase
                           bg-pulse-purple/8 border border-pulse-purple/20 text-pulse-purple
                           hover:bg-pulse-purple/15 hover:border-pulse-purple/40
                           transition-all duration-200"
              >
                Full Release Calendar <ChevronRight size={14} />
              </Link>
            </div>
          </article>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════
          WHY GAMEPULSE — SEO Content Section
          ════════════════════════════════════════════════════════════ */}
      <section
        aria-labelledby="why-heading"
        className="border-t border-pulse-border"
        style={{ background: 'linear-gradient(180deg, transparent 0%, rgba(0,229,255,0.02) 100%)' }}
      >
        <div className="page-wrapper py-20">
          <div className="text-center mb-12">
            <p className="section-label mb-2">Why GamePulse</p>
            <h2 id="why-heading" className="section-title">
              Built for real gamers
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon:  Zap,
                color: 'cyan',
                title: 'Always Live',
                desc:  'Data refreshes every 60 seconds. Steam player counts, server pings, and release dates are never stale.',
              },
              {
                icon:  CheckCircle2,
                color: 'green',
                title: 'No Account Needed',
                desc:  'Jump straight in — no sign-up, no paywall. All core features are permanently free.',
              },
              {
                icon:  Star,
                color: 'yellow',
                title: 'Pulse Score™',
                desc:  'Our exclusive algorithm ranks games by momentum, not just raw player count. Discover what\'s actually blowing up.',
              },
              {
                icon:  Wifi,
                color: 'green',
                title: '120+ Servers Monitored',
                desc:  'We check Fortnite, Valorant, Steam, PSN, Xbox Live, and 115+ more every minute.',
              },
              {
                icon:  CalendarDays,
                color: 'purple',
                title: 'Never Miss a Launch',
                desc:  'Full release calendar with hype scores, genre tags, and platform info for every upcoming game.',
              },
              {
                icon:  Activity,
                color: 'pink',
                title: 'Esports Ready',
                desc:  'Track CS2, Valorant, Dota 2 and more with stats that matter to competitive players.',
              },
            ].map(({ icon: Icon, color, title, desc }) => (
              <div key={title} className="card p-5 flex flex-col gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center
                  ${color === 'cyan'   ? 'bg-pulse-cyan/10   border border-pulse-cyan/20'   : ''}
                  ${color === 'green'  ? 'bg-pulse-green/10  border border-pulse-green/20'  : ''}
                  ${color === 'yellow' ? 'bg-pulse-yellow/10 border border-pulse-yellow/20' : ''}
                  ${color === 'purple' ? 'bg-pulse-purple/10 border border-pulse-purple/20' : ''}
                  ${color === 'pink'   ? 'bg-pulse-pink/10   border border-pulse-pink/20'   : ''}
                `}>
                  <Icon size={18} className={`
                    ${color === 'cyan'   ? 'text-pulse-cyan'   : ''}
                    ${color === 'green'  ? 'text-pulse-green'  : ''}
                    ${color === 'yellow' ? 'text-pulse-yellow' : ''}
                    ${color === 'purple' ? 'text-pulse-purple' : ''}
                    ${color === 'pink'   ? 'text-pulse-pink'   : ''}
                  `} />
                </div>
                <h3 className="font-display text-sm font-700 text-pulse-text">{title}</h3>
                <p className="text-xs text-pulse-subtext font-body leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════
          CTA BANNER
          ════════════════════════════════════════════════════════════ */}
      <section aria-labelledby="cta-heading" className="page-wrapper py-16">
        <div
          className="relative rounded-2xl overflow-hidden border border-pulse-cyan/20 p-8 sm:p-12 text-center"
          style={{ background: 'linear-gradient(135deg, rgba(0,229,255,0.05) 0%, rgba(168,85,247,0.05) 100%)' }}
        >
          {/* Decorative glows */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-1 bg-gradient-to-r from-transparent via-pulse-cyan to-transparent opacity-50" aria-hidden="true" />
          <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-64 h-24 rounded-full blur-3xl"
            style={{ background: 'rgba(0,229,255,0.08)' }} aria-hidden="true" />

          <Zap size={32} className="text-pulse-cyan mx-auto mb-4" fill="currentColor" />
          <h2 id="cta-heading" className="font-display text-2xl sm:text-3xl font-800 text-white mb-3">
            The pulse is live.<br />Are you watching?
          </h2>
          <p className="text-pulse-subtext font-body text-sm mb-6 max-w-md mx-auto">
            Bookmark GamePulse and be the first to know when your game servers go down,
            what's trending, and what drops next.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/trending"      className="btn-primary">
              <TrendingUp size={15} /> Trending Games
            </Link>
            <Link href="/server-status" className="btn-outline">
              <Server size={15} /> Server Status
            </Link>
            <Link href="/releases"      className="btn-ghost border border-pulse-border">
              <CalendarDays size={15} /> Releases
            </Link>
          </div>
        </div>
      </section>

      {/* ── JSON-LD: FAQPage schema — helps Google show FAQ rich results ── */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: [
              {
                '@type': 'Question',
                name: 'What is GamePulse?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'GamePulse is a free real-time gaming dashboard that tracks trending Steam games, monitors live server status for popular games like Fortnite, Valorant, and CS2, and provides a game release calendar with hype scores.',
                },
              },
              {
                '@type': 'Question',
                name: 'Is Fortnite server status available on GamePulse?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Yes. GamePulse monitors Fortnite server status in real time and shows live ping, uptime, and any active outages. Visit gamepulse.online/server-status to check.',
                },
              },
              {
                '@type': 'Question',
                name: 'What are the most played Steam games right now?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'GamePulse tracks live Steam player counts updated every 60 seconds. Visit gamepulse.online/trending to see current top Steam games by active players.',
                },
              },
              {
                '@type': 'Question',
                name: 'When is the next big game releasing?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'GamePulse has a full game release calendar at gamepulse.online/releases with upcoming titles, release dates, genres, and community hype scores.',
                },
              },
            ],
          }),
        }}
      />
    </>
  )
}
