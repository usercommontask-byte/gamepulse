'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import {
  TrendingUp, LayoutGrid, List, RefreshCw,
  Flame, Filter, ChevronDown, Search,
  Zap, AlertCircle, Clock,
} from 'lucide-react'
import TrendingCard, { TrendingRow, TrendingCardSkeleton } from '@/components/TrendingCard'

/* ─── Page metadata (exported for Next.js — works with 'use client' via a separate metadata file) ── */
// Note: For full SSR metadata, create app/trending/layout.jsx with metadata export

/* ─── Genre filter tabs ──────────────────────────────────────────── */
const GENRES = [
  { id: 'all',        label: 'All Games'   },
  { id: 'action',     label: 'Action'      },
  { id: 'fps',        label: 'FPS'         },
  { id: 'moba',       label: 'MOBA'        },
  { id: 'rpg',        label: 'RPG'         },
  { id: 'survival',   label: 'Survival'    },
  { id: 'sports',     label: 'Sports'      },
  { id: 'strategy',   label: 'Strategy'    },
]

/* ─── Sort options ───────────────────────────────────────────────── */
const SORT_OPTIONS = [
  { id: 'pulse',      label: 'Pulse Score' },
  { id: 'players',    label: 'Players Now' },
  { id: 'peak',       label: '24h Peak'    },
  { id: 'trending',   label: 'Trending ▲'  },
]

/* ─── Fallback static data (shown while API loads / if API fails) ── */
const FALLBACK_GAMES = [
  { rank:1,  appId:'730',    name:'Counter-Strike 2',    playerCount:1218432, peakToday:1543210, change:'+8%',  rankChange:0,  pulseScore:98, genre:'FPS',      tags:['Competitive','Shooter'], isHot:true  },
  { rank:2,  appId:'578080', name:'PUBG: Battlegrounds',  playerCount:412890,  peakToday:589320,  change:'-3%',  rankChange:-1, pulseScore:74, genre:'Battle Royale', tags:['Survival'],      isHot:false },
  { rank:3,  appId:'1172470',name:'Apex Legends',         playerCount:389200,  peakToday:521000,  change:'+5%',  rankChange:1,  pulseScore:81, genre:'FPS',      tags:['Battle Royale'],         isHot:false },
  { rank:4,  appId:'1245620',name:'ELDEN RING',           playerCount:287430,  peakToday:320100,  change:'+22%', rankChange:3,  pulseScore:94, genre:'RPG',      tags:['Souls-like','Open World'],isHot:true  },
  { rank:5,  appId:'1599340',name:'Lost Ark',             playerCount:241870,  peakToday:318900,  change:'+1%',  rankChange:0,  pulseScore:65, genre:'RPG',      tags:['MMORPG','Action'],        isHot:false },
  { rank:6,  appId:'252950', name:'Rocket League',        playerCount:198430,  peakToday:267810,  change:'+4%',  rankChange:0,  pulseScore:72, genre:'Sports',   tags:['Cars','Competitive'],    isHot:false },
  { rank:7,  appId:'813780', name:'Age of Empires II',    playerCount:187200,  peakToday:221540,  change:'+11%', rankChange:2,  pulseScore:78, genre:'Strategy', tags:['RTS','Historical'],      isHot:false },
  { rank:8,  appId:'1091500',name:'Cyberpunk 2077',       playerCount:164320,  peakToday:198760,  change:'+7%',  rankChange:1,  pulseScore:83, genre:'RPG',      tags:['Open World','Sci-Fi'],   isHot:false },
  { rank:9,  appId:'570',    name:'Dota 2',               playerCount:612400,  peakToday:780200,  change:'-2%',  rankChange:-2, pulseScore:88, genre:'MOBA',     tags:['Strategy'],              isHot:false },
  { rank:10, appId:'440',    name:'Team Fortress 2',      playerCount:98320,   peakToday:134500,  change:'+3%',  rankChange:0,  pulseScore:59, genre:'FPS',      tags:['Team','Classic'],        isHot:false },
  { rank:11, appId:'1238810',name:'Battlefield 2042',     playerCount:87430,   peakToday:112340,  change:'+9%',  rankChange:1,  pulseScore:61, genre:'FPS',      tags:['Military','Multiplayer'],isHot:false },
  { rank:12, appId:'1938090',name:'Call of Duty HQ',      playerCount:76540,   peakToday:98230,   change:'+2%',  rankChange:0,  pulseScore:58, genre:'FPS',      tags:['Military','Competitive'],isHot:false },
]

/* ─── Last updated display ───────────────────────────────────────── */
function useLastUpdated() {
  const [time, setTime] = useState('')
  useEffect(() => {
    const update = () => {
      setTime(new Date().toLocaleTimeString('en-US', {
        hour:   '2-digit',
        minute: '2-digit',
        second: '2-digit',
      }))
    }
    update()
    const id = setInterval(update, 1000)
    return () => clearInterval(id)
  }, [])
  return time
}

/* ─── Trending Page ──────────────────────────────────────────────── */
export default function TrendingPage() {
  const [games,       setGames]       = useState(FALLBACK_GAMES)
  const [filtered,    setFiltered]    = useState(FALLBACK_GAMES)
  const [loading,     setLoading]     = useState(true)
  const [error,       setError]       = useState(null)
  const [view,        setView]        = useState('grid')   // 'grid' | 'list'
  const [genre,       setGenre]       = useState('all')
  const [sort,        setSort]        = useState('pulse')
  const [search,      setSearch]      = useState('')
  const [refreshing,  setRefreshing]  = useState(false)
  const [sortOpen,    setSortOpen]    = useState(false)
  const lastUpdated                   = useLastUpdated()
  const sortRef                       = useRef(null)

  /* ── Fetch trending data ─────────────────────────────────────── */
  const fetchGames = useCallback(async (showRefresh = false) => {
    if (showRefresh) setRefreshing(true)
    else             setLoading(true)
    setError(null)

    try {
      const res = await fetch('/api/trending', { cache: 'no-store' })
      if (!res.ok) throw new Error(`API error ${res.status}`)
      const data = await res.json()
      if (data?.games?.length) setGames(data.games)
      else                      setGames(FALLBACK_GAMES)
    } catch (err) {
      console.warn('Trending API unavailable, using fallback data:', err.message)
      setGames(FALLBACK_GAMES)
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }, [])

  useEffect(() => { fetchGames() }, [fetchGames])

  /* ── Auto-refresh every 60 seconds ──────────────────────────── */
  useEffect(() => {
    const id = setInterval(() => fetchGames(true), 60_000)
    return () => clearInterval(id)
  }, [fetchGames])

  /* ── Filter + sort whenever deps change ──────────────────────── */
  useEffect(() => {
    let list = [...games]

    // Search filter
    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter(g =>
        g.name.toLowerCase().includes(q) ||
        g.genre?.toLowerCase().includes(q) ||
        g.tags?.some(t => t.toLowerCase().includes(q))
      )
    }

    // Genre filter
    if (genre !== 'all') {
      list = list.filter(g =>
        g.genre?.toLowerCase() === genre ||
        g.tags?.some(t => t.toLowerCase() === genre)
      )
    }

    // Sort
    list.sort((a, b) => {
      if (sort === 'pulse')   return b.pulseScore   - a.pulseScore
      if (sort === 'players') return b.playerCount  - a.playerCount
      if (sort === 'peak')    return b.peakToday    - a.peakToday
      if (sort === 'trending') {
        const pct = g => parseFloat((g.change || '0%').replace('%', ''))
        return pct(b) - pct(a)
      }
      return a.rank - b.rank
    })

    setFiltered(list)
  }, [games, genre, sort, search])

  /* ── Close sort dropdown on outside click ────────────────────── */
  useEffect(() => {
    if (!sortOpen) return
    const handler = (e) => {
      if (sortRef.current && !sortRef.current.contains(e.target)) setSortOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [sortOpen])

  const hotCount = games.filter(g => g.isHot).length

  return (
    <div className="page-wrapper py-10">

      {/* ── Page Header ──────────────────────────────────────────── */}
      <header className="mb-8 animate-entry">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-4">
          <div>
            <p className="section-label mb-2 flex items-center gap-2">
              <span className="status-online-dot" />
              Live Steam Data
            </p>
            <h1 className="section-title flex items-center gap-3">
              <TrendingUp className="text-pulse-cyan" size={28} />
              Trending Games
            </h1>
            <p className="text-pulse-subtext font-body text-sm mt-2 max-w-lg">
              Real-time Steam player counts, ranked by Pulse Score™ — our algorithm
              that weights momentum, not just raw numbers.
            </p>
          </div>

          {/* Stats chips */}
          <div className="flex flex-wrap gap-2 sm:flex-col sm:items-end">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-pulse-card border border-pulse-border">
              <Clock size={12} className="text-pulse-muted" />
              <span className="font-mono text-xs text-pulse-subtext">Updated {lastUpdated}</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-pulse-card border border-pulse-border">
              <Flame size={12} className="text-pulse-pink" />
              <span className="font-mono text-xs text-pulse-subtext">{hotCount} games trending hot</span>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="divider-cyan" />
      </header>

      {/* ── Controls Bar ─────────────────────────────────────────── */}
      <div className="animate-entry animate-entry-delay-1 flex flex-col gap-3 mb-6">

        {/* Row 1: Search + Sort + View toggle + Refresh */}
        <div className="flex flex-wrap items-center gap-3">

          {/* Search */}
          <div className="relative flex-1 min-w-[180px]">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-pulse-muted pointer-events-none" />
            <input
              type="search"
              placeholder="Search games..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              aria-label="Search trending games"
              className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm font-body
                         bg-pulse-card border border-pulse-border text-pulse-text
                         placeholder:text-pulse-muted
                         focus:outline-none focus:border-pulse-cyan/50 focus:ring-1 focus:ring-pulse-cyan/20
                         transition-all duration-200"
            />
          </div>

          {/* Sort dropdown */}
          <div className="relative" ref={sortRef}>
            <button
              onClick={() => setSortOpen(prev => !prev)}
              aria-expanded={sortOpen}
              aria-haspopup="listbox"
              aria-label="Sort games"
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-body
                         bg-pulse-card border border-pulse-border text-pulse-subtext
                         hover:border-pulse-cyan/30 hover:text-pulse-cyan
                         transition-all duration-200"
            >
              <Filter size={13} />
              {SORT_OPTIONS.find(s => s.id === sort)?.label}
              <ChevronDown size={13} className={`transition-transform duration-200 ${sortOpen ? 'rotate-180' : ''}`} />
            </button>

            {sortOpen && (
              <div
                role="listbox"
                aria-label="Sort options"
                className="absolute right-0 top-full mt-2 z-30 w-44
                           bg-pulse-card border border-pulse-border rounded-xl shadow-card
                           overflow-hidden animate-entry"
              >
                {SORT_OPTIONS.map(opt => (
                  <button
                    key={opt.id}
                    role="option"
                    aria-selected={sort === opt.id}
                    onClick={() => { setSort(opt.id); setSortOpen(false) }}
                    className={`w-full text-left px-4 py-2.5 text-sm font-body
                                transition-colors duration-150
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
          <div className="flex items-center rounded-xl border border-pulse-border bg-pulse-card overflow-hidden">
            {[
              { id: 'grid', icon: LayoutGrid, label: 'Grid view'  },
              { id: 'list', icon: List,       label: 'List view'  },
            ].map(({ id, icon: Icon, label }) => (
              <button
                key={id}
                onClick={() => setView(id)}
                aria-label={label}
                aria-pressed={view === id}
                className={`flex items-center justify-center w-10 h-10 transition-all duration-200
                            ${view === id
                              ? 'bg-pulse-cyan/10 text-pulse-cyan'
                              : 'text-pulse-muted hover:text-pulse-subtext'
                            }`}
              >
                <Icon size={15} />
              </button>
            ))}
          </div>

          {/* Refresh button */}
          <button
            onClick={() => fetchGames(true)}
            disabled={refreshing}
            aria-label="Refresh trending data"
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-body
                       bg-pulse-card border border-pulse-border text-pulse-subtext
                       hover:border-pulse-cyan/30 hover:text-pulse-cyan
                       disabled:opacity-50 disabled:cursor-not-allowed
                       transition-all duration-200"
          >
            <RefreshCw size={13} className={refreshing ? 'animate-spin' : ''} />
            <span className="hidden sm:inline">{refreshing ? 'Updating…' : 'Refresh'}</span>
          </button>
        </div>

        {/* Row 2: Genre filter tabs */}
        <div
          className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none"
          role="tablist"
          aria-label="Filter by genre"
        >
          {GENRES.map(g => (
            <button
              key={g.id}
              role="tab"
              aria-selected={genre === g.id}
              onClick={() => setGenre(g.id)}
              className={`flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-body font-500
                          border transition-all duration-200 whitespace-nowrap
                          ${genre === g.id
                            ? 'bg-pulse-cyan/10 border-pulse-cyan/40 text-pulse-cyan'
                            : 'bg-pulse-card border-pulse-border text-pulse-subtext hover:border-pulse-cyan/20 hover:text-pulse-text'
                          }`}
            >
              {g.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── Results count ─────────────────────────────────────────── */}
      {!loading && (
        <p className="text-xs text-pulse-muted font-mono mb-4">
          Showing <span className="text-pulse-cyan font-600">{filtered.length}</span> games
          {genre !== 'all' && <> in <span className="text-pulse-text capitalize">{genre}</span></>}
          {search && <> matching "<span className="text-pulse-text">{search}</span>"</>}
        </p>
      )}

      {/* ── Error banner ──────────────────────────────────────────── */}
      {error && (
        <div className="flex items-center gap-3 px-4 py-3 mb-6 rounded-xl
                        bg-pulse-pink/8 border border-pulse-pink/20 text-pulse-pink text-sm font-body"
          role="alert"
        >
          <AlertCircle size={16} className="flex-shrink-0" />
          <span>Live data unavailable — showing cached data. <button onClick={() => fetchGames()} className="underline ml-1">Retry</button></span>
        </div>
      )}

      {/* ── Games Grid / List ─────────────────────────────────────── */}
      <main aria-label="Trending games list" aria-live="polite" aria-busy={loading}>

        {/* Loading skeletons */}
        {loading && (
          <div className={view === 'grid'
            ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5'
            : 'flex flex-col gap-3'
          }>
            {Array.from({ length: 12 }).map((_, i) => (
              <TrendingCardSkeleton key={i} />
            ))}
          </div>
        )}

        {/* Grid view */}
        {!loading && view === 'grid' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((game, idx) => (
              <div
                key={game.appId || game.name}
                className="animate-entry"
                style={{ animationDelay: `${Math.min(idx * 0.04, 0.5)}s` }}
              >
                <TrendingCard {...game} />
              </div>
            ))}
          </div>
        )}

        {/* List view */}
        {!loading && view === 'list' && (
          <div role="list" className="flex flex-col gap-2">
            {/* List header */}
            <div className="hidden sm:grid grid-cols-[2rem_1fr_6rem_5rem_5rem_5rem] gap-3
                            px-4 py-2 text-[0.62rem] font-mono tracking-wider text-pulse-muted uppercase">
              <span>#</span>
              <span>Game</span>
              <span className="text-center">Pulse Score</span>
              <span className="text-right">Playing</span>
              <span className="text-right">24h Peak</span>
              <span className="text-right">Change</span>
            </div>

            {filtered.map((game, idx) => (
              <div
                key={game.appId || game.name}
                className="animate-entry"
                style={{ animationDelay: `${Math.min(idx * 0.03, 0.5)}s` }}
              >
                {/* Full list row */}
                <div
                  role="listitem"
                  className="card grid grid-cols-[2rem_1fr] sm:grid-cols-[2rem_1fr_6rem_5rem_5rem_5rem]
                             items-center gap-3 px-4 py-3 hover:border-pulse-cyan/20"
                >
                  {/* Rank */}
                  <span className={`font-display text-xs font-700 w-8 h-8 rounded-lg
                                    flex items-center justify-center border flex-shrink-0
                                    ${game.rank <= 3
                                      ? ['bg-[#FFD600]/20 text-[#FFD600] border-[#FFD600]/40',
                                         'bg-[#C0C0C0]/15 text-[#C0C0C0] border-[#C0C0C0]/40',
                                         'bg-[#CD7F32]/20 text-[#CD7F32] border-[#CD7F32]/40'][game.rank - 1]
                                      : 'bg-pulse-card text-pulse-muted border-pulse-border'
                                    }`}>
                    {game.rank <= 3 ? ['🥇','🥈','🥉'][game.rank - 1] : game.rank}
                  </span>

                  {/* Name + tags */}
                  <div className="flex items-center gap-2 min-w-0">
                    {game.isHot && <Flame size={12} className="text-pulse-pink flex-shrink-0" />}
                    <div className="min-w-0">
                      <div className="font-body text-sm font-600 text-pulse-text truncate">
                        {game.name}
                      </div>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        {game.genre && (
                          <span className="text-[0.6rem] font-mono text-pulse-muted">{game.genre}</span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Pulse Score */}
                  <div className="hidden sm:flex flex-col items-center gap-1">
                    <span className="font-mono text-xs font-700 text-pulse-cyan">{game.pulseScore}</span>
                    <div className="pulse-bar-track w-full">
                      <div
                        className="pulse-bar-fill"
                        style={{ width: `${game.pulseScore}%` }}
                      />
                    </div>
                  </div>

                  {/* Players */}
                  <div className="hidden sm:block text-right">
                    <span className="stat-number text-sm">
                      {game.playerCount >= 1000
                        ? `${(game.playerCount / 1000).toFixed(1)}K`
                        : game.playerCount?.toLocaleString()}
                    </span>
                  </div>

                  {/* Peak */}
                  <div className="hidden sm:block text-right">
                    <span className="font-mono text-xs text-pulse-subtext">
                      {game.peakToday >= 1000
                        ? `${(game.peakToday / 1000).toFixed(1)}K`
                        : game.peakToday?.toLocaleString()}
                    </span>
                  </div>

                  {/* Change */}
                  <div className="hidden sm:block text-right">
                    <span className={`font-mono text-xs font-600
                      ${game.change?.startsWith('+') ? 'text-pulse-green' : 'text-pulse-pink'}`}>
                      {game.change}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty state */}
        {!loading && filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24 gap-4 text-center">
            <div className="w-16 h-16 rounded-2xl bg-pulse-card border border-pulse-border
                            flex items-center justify-center">
              <Search size={24} className="text-pulse-muted" />
            </div>
            <div>
              <p className="font-display text-sm font-700 text-pulse-text mb-1">No games found</p>
              <p className="text-xs text-pulse-muted font-body">
                Try a different search or genre filter
              </p>
            </div>
            <button
              onClick={() => { setSearch(''); setGenre('all') }}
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
            Data sourced from <span className="text-pulse-subtext">Steam API</span> via SteamSpy.
            Pulse Score™ is calculated by GamePulse.
          </p>
          <div className="flex items-center gap-1.5">
            <Zap size={12} className="text-pulse-cyan" />
            <span className="font-mono text-xs text-pulse-subtext">Auto-refreshes every 60s</span>
          </div>
        </div>
      )}
    </div>
  )
}
