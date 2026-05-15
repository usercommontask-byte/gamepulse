'use client'

import { useState, useEffect, useMemo } from 'react'
import {
  CalendarDays, Flame, Search, Filter,
  LayoutGrid, List, RefreshCw, Clock,
  Star, Zap, Trophy, Monitor, Gamepad2,
  ChevronDown, ChevronUp, AlertCircle,
} from 'lucide-react'
import ReleaseCard, { ReleaseRow, ReleaseCardSkeleton } from '@/components/ReleaseCard'

/* ─── Platform filter options ────────────────────────────────────── */
const PLATFORMS = [
  { id: 'all',         label: 'All Platforms' },
  { id: 'PC',          label: 'PC'            },
  { id: 'PS5',         label: 'PS5'           },
  { id: 'Xbox',        label: 'Xbox'          },
  { id: 'Switch',      label: 'Switch'        },
  { id: 'Mobile',      label: 'Mobile'        },
]

/* ─── Sort options ───────────────────────────────────────────────── */
const SORT_OPTIONS = [
  { id: 'date',  label: 'Release Date'  },
  { id: 'hype',  label: 'Hype Score'    },
  { id: 'alpha', label: 'A → Z'         },
]

/* ─── Full releases data ─────────────────────────────────────────── */
const RELEASES_DATA = [
  /* ── 2025 ── */
  {
    id: 'doom-dark-ages',
    title:       'DOOM: The Dark Ages',
    developer:   'id Software',
    publisher:   'Bethesda Softworks',
    releaseDate: '2025-05-15',
    platforms:   ['PC', 'PS5', 'Xbox'],
    genre:       'FPS',
    tags:        ['Action', 'Shooter', 'Single-player'],
    hypeScore:   94,
    description: 'The prequel to DOOM 2016. Brutal medieval combat with shield mechanics, mechs, and dragons.',
    coverImage:  '',
    steamUrl:    'https://store.steampowered.com/app/2422450/',
    trailerUrl:  'https://www.youtube.com/watch?v=JBoHDRqI8hk',
    isFeatured:  true,
  },
  {
    id: 'gta-6',
    title:       'Grand Theft Auto VI',
    developer:   'Rockstar Games',
    publisher:   'Rockstar Games',
    releaseDate: '2025-05-26',
    platforms:   ['PS5', 'Xbox'],
    genre:       'Action',
    tags:        ['Open World', 'Crime', 'Story-rich'],
    hypeScore:   99,
    description: 'Return to Vice City. The most anticipated game ever made — dual protagonists, massive open world.',
    coverImage:  '',
    steamUrl:    '',
    trailerUrl:  'https://www.youtube.com/watch?v=QdBZExpgErs',
    isFeatured:  true,
  },
  {
    id: 'death-stranding-2',
    title:       'Death Stranding 2: On the Beach',
    developer:   'Kojima Productions',
    publisher:   'Sony Interactive Entertainment',
    releaseDate: '2025-06-05',
    platforms:   ['PS5'],
    genre:       'Action',
    tags:        ['Adventure', 'Story-rich', 'Atmospheric'],
    hypeScore:   91,
    description: 'Hideo Kojima returns. Sam Porter Bridges embarks on a new journey in a post-apocalyptic world.',
    coverImage:  '',
    steamUrl:    '',
    trailerUrl:  'https://www.youtube.com/watch?v=6C7bBjXGwis',
    isFeatured:  false,
  },
  {
    id: 'fable',
    title:       'Fable',
    developer:   'Playground Games',
    publisher:   'Xbox Game Studios',
    releaseDate: '2025-07-20',
    platforms:   ['PC', 'Xbox'],
    genre:       'RPG',
    tags:        ['Fantasy', 'Open World', 'Action RPG'],
    hypeScore:   88,
    description: 'A reimagining of the beloved RPG franchise. Return to Albion in a stunning new open world.',
    coverImage:  '',
    steamUrl:    '',
    trailerUrl:  '',
    isFeatured:  false,
  },
  {
    id: 'borderlands-4',
    title:       'Borderlands 4',
    developer:   'Gearbox Software',
    publisher:   '2K Games',
    releaseDate: '2025-09-12',
    platforms:   ['PC', 'PS5', 'Xbox'],
    genre:       'Shooter',
    tags:        ['Looter Shooter', 'Co-op', 'Comedy'],
    hypeScore:   79,
    description: 'More loot, more mayhem. New planet, new Vault Hunters, and billions of guns.',
    coverImage:  '',
    steamUrl:    'https://store.steampowered.com/app/2328561/',
    trailerUrl:  '',
    isFeatured:  false,
  },
  {
    id: 'ghost-of-yotei',
    title:       'Ghost of Yōtei',
    developer:   'Sucker Punch Productions',
    publisher:   'Sony Interactive Entertainment',
    releaseDate: '2025-10-02',
    platforms:   ['PS5'],
    genre:       'Action',
    tags:        ['Open World', 'Stealth', 'Historical'],
    hypeScore:   93,
    description: 'Set in Hokkaido, 1603. A new samurai epic from Sucker Punch in the Ghost of Tsushima universe.',
    coverImage:  '',
    steamUrl:    '',
    trailerUrl:  '',
    isFeatured:  false,
  },
  {
    id: 'monster-hunter-wilds',
    title:       'Monster Hunter Wilds',
    developer:   'Capcom',
    publisher:   'Capcom',
    releaseDate: '2025-02-28',
    platforms:   ['PC', 'PS5', 'Xbox'],
    genre:       'Action RPG',
    tags:        ['Co-op', 'Hunting', 'Open World'],
    hypeScore:   96,
    description: 'The next evolution of Monster Hunter. Dynamic ecosystems, seamless open world, and new biomes.',
    coverImage:  '',
    steamUrl:    'https://store.steampowered.com/app/2246340/',
    trailerUrl:  '',
    isFeatured:  true,
  },
  {
    id: 'mafia-old-country',
    title:       'Mafia: The Old Country',
    developer:   'Hangar 13',
    publisher:   '2K Games',
    releaseDate: '2025-08-08',
    platforms:   ['PC', 'PS5', 'Xbox'],
    genre:       'Action',
    tags:        ['Crime', 'Story-rich', 'Third-person'],
    hypeScore:   77,
    description: 'Return to the origins of the Mafia. Set in 1900s Sicily — the birthplace of organized crime.',
    coverImage:  '',
    steamUrl:    '',
    trailerUrl:  '',
    isFeatured:  false,
  },
  {
    id: 'metroid-prime-4',
    title:       'Metroid Prime 4: Beyond',
    developer:   'Retro Studios',
    publisher:   'Nintendo',
    releaseDate: '2025-07-04',
    platforms:   ['Switch'],
    genre:       'Action',
    tags:        ['Sci-Fi', 'Exploration', 'First-person'],
    hypeScore:   89,
    description: 'Samus returns in the long-awaited fourth entry in the Prime series. Built for Nintendo Switch 2.',
    coverImage:  '',
    steamUrl:    '',
    trailerUrl:  '',
    isFeatured:  false,
  },
  {
    id: 'assassins-creed-shadows',
    title:       "Assassin's Creed Shadows",
    developer:   'Ubisoft Quebec',
    publisher:   'Ubisoft',
    releaseDate: '2025-03-20',
    platforms:   ['PC', 'PS5', 'Xbox'],
    genre:       'Action RPG',
    tags:        ['Open World', 'Stealth', 'Historical', 'Japan'],
    hypeScore:   82,
    description: 'Experience feudal Japan through the eyes of two protagonists — a shinobi and a samurai.',
    coverImage:  '',
    steamUrl:    '',
    trailerUrl:  '',
    isFeatured:  false,
  },
  {
    id: 'split-fiction',
    title:       'Split Fiction',
    developer:   'Hazelight Studios',
    publisher:   'EA',
    releaseDate: '2025-03-06',
    platforms:   ['PC', 'PS5', 'Xbox'],
    genre:       'Co-op',
    tags:        ['Adventure', 'Story-rich', 'Platformer'],
    hypeScore:   87,
    description: "From the creators of It Takes Two. A genre-bending co-op adventure. 2025's best co-op game.",
    coverImage:  '',
    steamUrl:    'https://store.steampowered.com/app/2001120/',
    trailerUrl:  '',
    isFeatured:  false,
  },
  {
    id: 'civilization-7',
    title:       'Sid Meier\'s Civilization VII',
    developer:   'Firaxis Games',
    publisher:   '2K Games',
    releaseDate: '2025-02-11',
    platforms:   ['PC', 'PS5', 'Xbox', 'Switch', 'Mobile'],
    genre:       'Strategy',
    tags:        ['Turn-based', '4X', 'Historical'],
    hypeScore:   85,
    description: 'Build an empire to stand the test of time. New ages, leaders, and civilizational mechanics.',
    coverImage:  '',
    steamUrl:    'https://store.steampowered.com/app/1295660/',
    trailerUrl:  '',
    isFeatured:  false,
  },
  {
    id: 'naughty-dog-new',
    title:       'Intergalactic: The Heretic Prophet',
    developer:   'Naughty Dog',
    publisher:   'Sony Interactive Entertainment',
    releaseDate: '2025-11-15',
    platforms:   ['PS5'],
    genre:       'Action',
    tags:        ['Sci-Fi', 'Story-rich', 'Third-person'],
    hypeScore:   90,
    description: 'New IP from Naughty Dog. A bounty hunter stranded on a planet cut off from the rest of the universe.',
    coverImage:  '',
    steamUrl:    '',
    trailerUrl:  '',
    isFeatured:  false,
  },
  {
    id: 'star-wars-zero-company',
    title:       'Star Wars: Zero Company',
    developer:   'Bit Reactor',
    publisher:   'EA',
    releaseDate: '2025-Q3',
    platforms:   ['PC', 'PS5', 'Xbox'],
    genre:       'Strategy',
    tags:        ['Turn-based', 'Tactical', 'Star Wars'],
    hypeScore:   76,
    description: 'A brand-new Star Wars tactical RPG. Lead a squad of unlikely heroes in the Clone Wars era.',
    coverImage:  '',
    steamUrl:    '',
    trailerUrl:  '',
    isFeatured:  false,
  },
  {
    id: 'hollow-knight-silksong',
    title:       'Hollow Knight: Silksong',
    developer:   'Team Cherry',
    publisher:   'Team Cherry',
    releaseDate: 'TBA',
    platforms:   ['PC', 'Switch'],
    genre:       'Metroidvania',
    tags:        ['Indie', 'Platformer', 'Action'],
    hypeScore:   92,
    description: 'Hornet embarks on her own journey in a vast new kingdom. One of the most anticipated indie games ever.',
    coverImage:  '',
    steamUrl:    'https://store.steampowered.com/app/1030300/',
    trailerUrl:  '',
    isFeatured:  false,
  },
]

/* ─── Group games by month ───────────────────────────────────────── */
function groupByMonth(games) {
  const groups = {}
  const tba    = []

  games.forEach(game => {
    if (!game.releaseDate || game.releaseDate === 'TBA' || game.releaseDate.includes('Q')) {
      tba.push(game)
      return
    }
    try {
      const date = new Date(game.releaseDate)
      const key  = date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
      if (!groups[key]) groups[key] = { label: key, date, games: [] }
      groups[key].games.push(game)
    } catch {
      tba.push(game)
    }
  })

  const sorted = Object.values(groups).sort((a, b) => a.date - b.date)
  if (tba.length) sorted.push({ label: 'TBA / Coming Soon', date: null, games: tba })
  return sorted
}

/* ─── Releases Page ──────────────────────────────────────────────── */
export default function ReleasesPage() {
  const [releases,   setReleases]   = useState(RELEASES_DATA)
  const [loading,    setLoading]    = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [search,     setSearch]     = useState('')
  const [platform,   setPlatform]   = useState('all')
  const [sort,       setSort]       = useState('date')
  const [view,       setView]       = useState('grid')
  const [sortOpen,   setSortOpen]   = useState(false)
  const [lastUpdate, setLastUpdate] = useState('')

  /* ── Fetch releases ─────────────────────────────────────────── */
  const fetchReleases = async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true)
    else           setLoading(true)
    try {
      const res = await fetch('/api/releases', { cache: 'no-store' })
      if (!res.ok) throw new Error('API unavailable')
      const data = await res.json()
      if (data?.releases?.length) setReleases(data.releases)
    } catch {
      setReleases(RELEASES_DATA)
    } finally {
      setLoading(false)
      setRefreshing(false)
      setLastUpdate(new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }))
    }
  }

  useEffect(() => { fetchReleases() }, [])

  /* ── Filter + sort ──────────────────────────────────────────── */
  const filtered = useMemo(() => {
    let list = [...releases]

    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter(g =>
        g.title.toLowerCase().includes(q)        ||
        g.developer?.toLowerCase().includes(q)   ||
        g.genre?.toLowerCase().includes(q)       ||
        g.tags?.some(t => t.toLowerCase().includes(q))
      )
    }

    if (platform !== 'all') {
      list = list.filter(g => g.platforms?.includes(platform))
    }

    list.sort((a, b) => {
      if (sort === 'hype')  return b.hypeScore - a.hypeScore
      if (sort === 'alpha') return a.title.localeCompare(b.title)
      // date sort — TBA goes last
      const aDate = a.releaseDate === 'TBA' || a.releaseDate?.includes('Q') ? Infinity : new Date(a.releaseDate)
      const bDate = b.releaseDate === 'TBA' || b.releaseDate?.includes('Q') ? Infinity : new Date(b.releaseDate)
      return aDate - bDate
    })

    return list
  }, [releases, search, platform, sort])

  /* Derived stats */
  const monthGroups  = useMemo(() => groupByMonth(filtered), [filtered])
  const hotCount     = filtered.filter(g => g.hypeScore >= 90).length
  const thisMonthCount = filtered.filter(g => {
    if (!g.releaseDate || g.releaseDate === 'TBA') return false
    const d = new Date(g.releaseDate)
    const n = new Date()
    return d.getMonth() === n.getMonth() && d.getFullYear() === n.getFullYear()
  }).length

  return (
    <div className="page-wrapper py-10">

      {/* ── Page Header ──────────────────────────────────────────── */}
      <header className="mb-8 animate-entry">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="section-label mb-2 flex items-center gap-2">
              <CalendarDays size={12} className="text-pulse-cyan" />
              Release Calendar 2025
            </p>
            <h1 className="section-title flex items-center gap-3">
              <CalendarDays className="text-pulse-purple" size={28} />
              Game Releases
            </h1>
            <p className="text-pulse-subtext font-body text-sm mt-2 max-w-lg">
              Every major game launch of 2025 with hype scores, platform info,
              and live countdowns. Never miss a release.
            </p>
          </div>

          {/* Stats + refresh */}
          <div className="flex flex-col items-end gap-2">
            <div className="flex items-center gap-2">
              {lastUpdate && (
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-pulse-card border border-pulse-border">
                  <Clock size={11} className="text-pulse-muted" />
                  <span className="font-mono text-xs text-pulse-subtext">{lastUpdate}</span>
                </div>
              )}
              <button
                onClick={() => fetchReleases(true)}
                disabled={refreshing}
                aria-label="Refresh releases"
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm
                           bg-pulse-card border border-pulse-border text-pulse-subtext
                           hover:border-pulse-cyan/30 hover:text-pulse-cyan
                           disabled:opacity-50 transition-all duration-200"
              >
                <RefreshCw size={13} className={refreshing ? 'animate-spin' : ''} />
              </button>
            </div>
          </div>
        </div>

        {/* ── Stat chips row ──────────────────────────────────────── */}
        <div className="flex flex-wrap gap-3 mb-6">
          {[
            { icon: CalendarDays, color: 'text-pulse-purple', bg: 'bg-pulse-purple/8 border-pulse-purple/20', label: `${filtered.length} Games`, sub: 'tracked' },
            { icon: Flame,        color: 'text-pulse-pink',   bg: 'bg-pulse-pink/8   border-pulse-pink/20',   label: `${hotCount} Mega Hype`, sub: '90+ score' },
            { icon: Clock,        color: 'text-pulse-cyan',   bg: 'bg-pulse-cyan/8   border-pulse-cyan/20',   label: `${thisMonthCount} This Month`, sub: 'releasing' },
            { icon: Trophy,       color: 'text-pulse-yellow', bg: 'bg-pulse-yellow/8 border-pulse-yellow/20', label: 'GTA VI', sub: 'Most anticipated' },
          ].map(({ icon: Icon, color, bg, label, sub }) => (
            <div key={label} className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl border ${bg}`}>
              <Icon size={15} className={color} />
              <div>
                <div className={`font-display text-xs font-700 ${color}`}>{label}</div>
                <div className="font-body text-[0.62rem] text-pulse-muted">{sub}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="divider-cyan" />
      </header>

      {/* ── Controls ─────────────────────────────────────────────── */}
      <div className="flex flex-col gap-3 mb-6 animate-entry animate-entry-delay-1">

        {/* Row 1: search + sort + view */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Search */}
          <div className="relative flex-1 min-w-[180px]">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-pulse-muted pointer-events-none" />
            <input
              type="search"
              placeholder="Search games, genres, developers..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              aria-label="Search game releases"
              className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm font-body
                         bg-pulse-card border border-pulse-border text-pulse-text
                         placeholder:text-pulse-muted
                         focus:outline-none focus:border-pulse-cyan/50 focus:ring-1 focus:ring-pulse-cyan/20
                         transition-all duration-200"
            />
          </div>

          {/* Sort dropdown */}
          <div className="relative">
            <button
              onClick={() => setSortOpen(p => !p)}
              aria-expanded={sortOpen}
              aria-haspopup="listbox"
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-body
                         bg-pulse-card border border-pulse-border text-pulse-subtext
                         hover:border-pulse-cyan/30 hover:text-pulse-cyan
                         transition-all duration-200"
            >
              <Filter size={13} />
              {SORT_OPTIONS.find(s => s.id === sort)?.label}
              <ChevronDown size={13} className={`transition-transform ${sortOpen ? 'rotate-180' : ''}`} />
            </button>
            {sortOpen && (
              <div
                role="listbox"
                className="absolute right-0 top-full mt-2 z-30 w-44
                           bg-pulse-card border border-pulse-border rounded-xl shadow-card overflow-hidden"
              >
                {SORT_OPTIONS.map(opt => (
                  <button
                    key={opt.id}
                    role="option"
                    aria-selected={sort === opt.id}
                    onClick={() => { setSort(opt.id); setSortOpen(false) }}
                    className={`w-full text-left px-4 py-2.5 text-sm font-body transition-colors
                                ${sort === opt.id
                                  ? 'text-pulse-cyan bg-pulse-cyan/8'
                                  : 'text-pulse-subtext hover:text-pulse-text hover:bg-white/4'
                                }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* View toggle */}
          <div className="flex rounded-xl border border-pulse-border bg-pulse-card overflow-hidden">
            {[
              { id: 'grid',     label: 'Grid',     icon: '⊞' },
              { id: 'list',     label: 'List',      icon: '☰' },
              { id: 'timeline', label: 'Timeline',  icon: '⊟' },
            ].map(({ id, label, icon }) => (
              <button
                key={id}
                onClick={() => setView(id)}
                aria-label={`${label} view`}
                aria-pressed={view === id}
                className={`px-3.5 py-2.5 text-sm font-body transition-all duration-200
                            ${view === id
                              ? 'bg-pulse-cyan/10 text-pulse-cyan'
                              : 'text-pulse-muted hover:text-pulse-subtext'
                            }`}
              >
                {icon}
              </button>
            ))}
          </div>
        </div>

        {/* Row 2: Platform filter pills */}
        <div
          className="flex items-center gap-2 overflow-x-auto pb-1"
          role="tablist"
          aria-label="Filter by platform"
        >
          {PLATFORMS.map(({ id, label }) => (
            <button
              key={id}
              role="tab"
              aria-selected={platform === id}
              onClick={() => setPlatform(id)}
              className={`flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-body font-500 border
                          transition-all duration-200 whitespace-nowrap
                          ${platform === id
                            ? 'bg-pulse-purple/10 border-pulse-purple/40 text-pulse-purple'
                            : 'bg-pulse-card border-pulse-border text-pulse-subtext hover:border-pulse-purple/20 hover:text-pulse-text'
                          }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* ── Results count ─────────────────────────────────────────── */}
      {!loading && (
        <p className="text-xs text-pulse-muted font-mono mb-4">
          <span className="text-pulse-cyan font-600">{filtered.length}</span> games
          {platform !== 'all' && <> on <span className="text-pulse-text">{platform}</span></>}
          {search && <> matching "<span className="text-pulse-text">{search}</span>"</>}
        </p>
      )}

      {/* ── Content ───────────────────────────────────────────────── */}
      <main aria-label="Game release calendar" aria-live="polite" aria-busy={loading}>

        {/* Loading */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {Array.from({ length: 8 }).map((_, i) => <ReleaseCardSkeleton key={i} />)}
          </div>
        )}

        {/* ── Grid view ───────────────────────────────────────────── */}
        {!loading && view === 'grid' && (
          sort === 'date' ? (
            /* Grouped by month */
            <div className="flex flex-col gap-10">
              {monthGroups.map(group => (
                <section key={group.label} aria-labelledby={`month-${group.label}`}>
                  {/* Month header */}
                  <div className="flex items-center gap-3 mb-5">
                    <div className="flex items-center gap-2">
                      <CalendarDays size={14} className="text-pulse-purple" />
                      <h2
                        id={`month-${group.label}`}
                        className="font-display text-sm font-700 text-pulse-text"
                      >
                        {group.label}
                      </h2>
                    </div>
                    <div className="flex-1 h-px bg-pulse-border" />
                    <span className="font-mono text-xs text-pulse-muted">
                      {group.games.length} release{group.games.length !== 1 ? 's' : ''}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                    {group.games.map((game, i) => (
                      <div
                        key={game.id}
                        className="animate-entry"
                        style={{ animationDelay: `${Math.min(i * 0.05, 0.4)}s` }}
                      >
                        <ReleaseCard {...game} />
                      </div>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          ) : (
            /* Flat grid for hype/alpha sort */
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filtered.map((game, i) => (
                <div
                  key={game.id}
                  className="animate-entry"
                  style={{ animationDelay: `${Math.min(i * 0.04, 0.5)}s` }}
                >
                  <ReleaseCard {...game} />
                </div>
              ))}
            </div>
          )
        )}

        {/* ── List view ───────────────────────────────────────────── */}
        {!loading && view === 'list' && (
          <div role="list" className="flex flex-col gap-2">
            {/* Header */}
            <div className="hidden sm:grid grid-cols-[1fr_4rem_4rem_8rem_8rem] gap-4
                            px-4 py-2 text-[0.62rem] font-mono tracking-wider text-pulse-muted uppercase">
              <span>Game</span>
              <span className="text-center">Platforms</span>
              <span className="text-center">Hype</span>
              <span className="text-right">Genre</span>
              <span className="text-right">Release Date</span>
            </div>
            {filtered.map((game, i) => (
              <div
                key={game.id}
                className="animate-entry"
                style={{ animationDelay: `${Math.min(i * 0.03, 0.5)}s` }}
              >
                <ReleaseRow {...game} />
              </div>
            ))}
          </div>
        )}

        {/* ── Timeline view ────────────────────────────────────────── */}
        {!loading && view === 'timeline' && (
          <div className="relative flex flex-col gap-0">
            {/* Vertical line */}
            <div
              className="absolute left-[5.5rem] top-0 bottom-0 w-px pointer-events-none"
              style={{ background: 'linear-gradient(180deg, transparent, rgba(0,229,255,0.2) 5%, rgba(0,229,255,0.2) 95%, transparent)' }}
              aria-hidden="true"
            />

            {monthGroups.map(group => (
              <div key={group.label} className="flex gap-6 mb-8">
                {/* Month label */}
                <div className="w-20 flex-shrink-0 pt-1 text-right">
                  {group.date ? (
                    <>
                      <div className="font-display text-[0.68rem] font-700 text-pulse-cyan uppercase tracking-wider">
                        {new Date(group.date).toLocaleDateString('en-US', { month: 'short' })}
                      </div>
                      <div className="font-mono text-[0.6rem] text-pulse-muted">
                        {new Date(group.date).getFullYear()}
                      </div>
                    </>
                  ) : (
                    <div className="font-display text-[0.68rem] font-700 text-pulse-muted uppercase tracking-wider">
                      TBA
                    </div>
                  )}
                </div>

                {/* Dot on timeline */}
                <div className="relative flex-shrink-0 mt-1.5">
                  <div className="w-3 h-3 rounded-full bg-pulse-cyan border-2 border-pulse-bg
                                  shadow-[0_0_8px_rgba(0,229,255,0.6)]"
                    aria-hidden="true"
                  />
                </div>

                {/* Games list */}
                <div className="flex-1 flex flex-col gap-2 pb-2">
                  {group.games.map((game, i) => (
                    <div
                      key={game.id}
                      className="animate-entry"
                      style={{ animationDelay: `${i * 0.05}s` }}
                    >
                      <ReleaseRow {...game} />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty state */}
        {!loading && filtered.length === 0 && (
          <div className="flex flex-col items-center py-24 gap-4 text-center">
            <div className="w-16 h-16 rounded-2xl bg-pulse-card border border-pulse-border
                            flex items-center justify-center">
              <Search size={24} className="text-pulse-muted" />
            </div>
            <div>
              <p className="font-display text-sm font-700 text-pulse-text mb-1">No games found</p>
              <p className="text-xs text-pulse-muted font-body">
                Try a different search term or platform filter
              </p>
            </div>
            <button
              onClick={() => { setSearch(''); setPlatform('all') }}
              className="btn-outline text-xs py-2"
            >
              Clear Filters
            </button>
          </div>
        )}
      </main>

      {/* ── Footer note ───────────────────────────────────────────── */}
      {!loading && filtered.length > 0 && (
        <div className="mt-10 pt-6 border-t border-pulse-border flex flex-col sm:flex-row
                        items-center justify-between gap-3">
          <p className="text-xs text-pulse-muted font-body">
            Release dates subject to change. Hype scores based on community sentiment and wishlist data.
          </p>
          <div className="flex items-center gap-1.5">
            <Zap size={12} className="text-pulse-cyan" />
            <span className="font-mono text-xs text-pulse-subtext">Updated daily</span>
          </div>
        </div>
      )}
    </div>
  )
}
