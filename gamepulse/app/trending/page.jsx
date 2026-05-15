'use client'

import { useState, useEffect } from 'react'
import {
  TrendingUp, LayoutGrid, List,
  Flame, Search, Zap, Clock, Users,
} from 'lucide-react'

/* ─── Fallback data — always renders even with no API ────────────── */
const FALLBACK_GAMES = [
  { rank:1,  appId:'730',     name:'Counter-Strike 2',      playerCount:1218432, peakToday:1543210, change:'+8%',  pulseScore:98, genre:'FPS',           isHot:true  },
  { rank:2,  appId:'570',     name:'Dota 2',                playerCount:612400,  peakToday:780200,  change:'-2%',  pulseScore:88, genre:'MOBA',          isHot:false },
  { rank:3,  appId:'578080',  name:'PUBG: Battlegrounds',   playerCount:412890,  peakToday:589320,  change:'-3%',  pulseScore:74, genre:'Battle Royale', isHot:false },
  { rank:4,  appId:'1172470', name:'Apex Legends',          playerCount:389200,  peakToday:521000,  change:'+5%',  pulseScore:81, genre:'FPS',           isHot:false },
  { rank:5,  appId:'1245620', name:'ELDEN RING',            playerCount:287430,  peakToday:320100,  change:'+22%', pulseScore:94, genre:'RPG',           isHot:true  },
  { rank:6,  appId:'1086940', name:"Baldur's Gate 3",       playerCount:241870,  peakToday:318900,  change:'+9%',  pulseScore:90, genre:'RPG',           isHot:true  },
  { rank:7,  appId:'252950',  name:'Rocket League',         playerCount:198430,  peakToday:267810,  change:'+4%',  pulseScore:72, genre:'Sports',        isHot:false },
  { rank:8,  appId:'1091500', name:'Cyberpunk 2077',        playerCount:164320,  peakToday:198760,  change:'+7%',  pulseScore:83, genre:'RPG',           isHot:false },
  { rank:9,  appId:'813780',  name:'Age of Empires II: DE', playerCount:187200,  peakToday:221540,  change:'+11%', pulseScore:78, genre:'Strategy',      isHot:false },
  { rank:10, appId:'440',     name:'Team Fortress 2',       playerCount:98320,   peakToday:134500,  change:'+3%',  pulseScore:59, genre:'FPS',           isHot:false },
  { rank:11, appId:'1599340', name:'Lost Ark',              playerCount:76540,   peakToday:98230,   change:'+2%',  pulseScore:58, genre:'RPG',           isHot:false },
  { rank:12, appId:'359550',  name:'Rainbow Six Siege',     playerCount:142000,  peakToday:189000,  change:'+7%',  pulseScore:71, genre:'FPS',           isHot:false },
]

const GENRES = ['All', 'FPS', 'RPG', 'MOBA', 'Battle Royale', 'Strategy', 'Sports']

/* ─── Format number helper ───────────────────────────────────────── */
function fmt(n) {
  if (!n) return '—'
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
  if (n >= 1_000)     return `${(n / 1_000).toFixed(1)}K`
  return n.toLocaleString()
}

/* ─── Single game card ───────────────────────────────────────────── */
function GameCard({ game }) {
  const [imgOk, setImgOk] = useState(true)
  const isPos = game.change?.startsWith('+')

  const barColor =
    game.pulseScore >= 85 ? '#00E5FF' :
    game.pulseScore >= 65 ? '#A855F7' :
    game.pulseScore >= 45 ? '#FFD600' : '#FF2D6B'

  const rankBadge =
    game.rank === 1 ? 'bg-yellow-400/20 border-yellow-400/40 text-yellow-400' :
    game.rank === 2 ? 'bg-gray-300/15  border-gray-300/40  text-gray-300'   :
    game.rank === 3 ? 'bg-orange-400/20 border-orange-400/40 text-orange-400' :
                      'bg-transparent  border-[#1A1A2E]     text-[#4A4A6A]'

  return (
    <article className="rounded-xl border border-[#1A1A2E] bg-[#0D0D1A] overflow-hidden
                        flex flex-col hover:-translate-y-1 hover:border-[#00E5FF]/25
                        hover:shadow-[0_8px_30px_rgba(0,0,0,0.5)] transition-all duration-300">

      {/* Cover */}
      <div className="relative h-36 bg-[#111122] overflow-hidden flex-shrink-0">
        {imgOk ? (
          <img
            src={`https://cdn.cloudflare.steamstatic.com/steam/apps/${game.appId}/header.jpg`}
            alt={game.name}
            className="w-full h-full object-cover"
            onError={() => setImgOk(false)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center"
               style={{ background: `linear-gradient(135deg, ${barColor}22, #0D0D1A)` }}>
            <TrendingUp size={28} style={{ color: barColor }} />
          </div>
        )}

        {/* Bottom gradient */}
        <div className="absolute inset-0 pointer-events-none"
             style={{ background: 'linear-gradient(to top, rgba(13,13,26,0.95) 0%, transparent 55%)' }} />

        {/* Rank badge */}
        <div className={`absolute bottom-2 left-2 w-8 h-8 rounded-lg flex items-center
                         justify-center text-xs font-bold border backdrop-blur-sm ${rankBadge}`}>
          {game.rank <= 3 ? ['🥇','🥈','🥉'][game.rank - 1] : `#${game.rank}`}
        </div>

        {/* Hot badge */}
        {game.isHot && (
          <div className="absolute top-2 right-2 flex items-center gap-1 px-2 py-0.5
                          rounded-md bg-[#FF2D6B]/20 border border-[#FF2D6B]/40 backdrop-blur-sm">
            <Flame size={10} style={{ color: '#FF2D6B' }} />
            <span className="text-[10px] font-bold text-[#FF2D6B] uppercase tracking-wide">Hot</span>
          </div>
        )}
      </div>

      {/* Body */}
      <div className="p-4 flex flex-col gap-3 flex-1">
        {game.genre && (
          <span className="text-[10px] font-mono text-[#4A4A6A] uppercase tracking-wider">
            {game.genre}
          </span>
        )}

        <h3 className="text-sm font-bold text-white leading-snug"
            style={{ fontFamily: "'Orbitron', monospace" }}>
          {game.name}
        </h3>

        {/* Pulse Score bar */}
        <div>
          <div className="flex justify-between mb-1.5">
            <span className="text-[10px] font-mono text-[#4A4A6A] uppercase tracking-wider">Pulse Score™</span>
            <span className="text-xs font-bold font-mono" style={{ color: barColor }}>{game.pulseScore}</span>
          </div>
          <div className="h-1 rounded-full bg-[#1A1A2E] overflow-hidden">
            <div className="h-full rounded-full transition-all duration-1000"
                 style={{ width: `${game.pulseScore}%`, background: `linear-gradient(90deg, ${barColor}88, ${barColor})` }} />
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-[#080814] rounded-lg p-2.5 border border-[#1A1A2E]">
            <div className="text-[9px] font-mono text-[#4A4A6A] uppercase tracking-wider mb-1">Playing Now</div>
            <div className="flex items-center gap-1">
              <Users size={10} style={{ color: '#00E5FF' }} />
              <span className="text-sm font-bold font-mono" style={{ color: '#00E5FF' }}>{fmt(game.playerCount)}</span>
            </div>
          </div>
          <div className="bg-[#080814] rounded-lg p-2.5 border border-[#1A1A2E]">
            <div className="text-[9px] font-mono text-[#4A4A6A] uppercase tracking-wider mb-1">Change</div>
            <span className="text-sm font-bold font-mono"
                  style={{ color: isPos ? '#39FF14' : '#FF2D6B' }}>
              {game.change}
            </span>
          </div>
        </div>
      </div>

      {/* Bottom glow line */}
      <div className="h-px flex-shrink-0"
           style={{ background: `linear-gradient(90deg, transparent, ${barColor}, transparent)`, opacity: 0.3 }} />
    </article>
  )
}

/* ─── Trending Page ──────────────────────────────────────────────── */
export default function TrendingPage() {
  const [games,    setGames]    = useState(FALLBACK_GAMES) // ← renders instantly
  const [filtered, setFiltered] = useState(FALLBACK_GAMES)
  const [apiLive,  setApiLive]  = useState(false)
  const [genre,    setGenre]    = useState('All')
  const [search,   setSearch]   = useState('')
  const [view,     setView]     = useState('grid')
  const [updated,  setUpdated]  = useState('Cached data')

  /* ── Try live API in background — never blocks rendering ──────── */
  useEffect(() => {
    const tryLive = async () => {
      try {
        const res = await fetch('/api/trending', {
          signal: AbortSignal.timeout(8000),
          cache: 'no-store',
        })
        if (!res.ok) return
        const data = await res.json()
        if (Array.isArray(data?.games) && data.games.length > 0) {
          setGames(data.games)
          setApiLive(true)
          setUpdated(new Date().toLocaleTimeString())
        }
      } catch {
        // Keep fallback data — no error shown to user
      }
    }

    tryLive()
    const id = setInterval(tryLive, 60_000)
    return () => clearInterval(id)
  }, [])

  /* ── Filter & search ─────────────────────────────────────────── */
  useEffect(() => {
    let list = [...games]
    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter(g =>
        g.name.toLowerCase().includes(q) ||
        g.genre?.toLowerCase().includes(q)
      )
    }
    if (genre !== 'All') {
      list = list.filter(g => g.genre === genre)
    }
    setFiltered(list)
  }, [games, genre, search])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10">

      {/* ── Header ────────────────────────────────────────────────── */}
      <header className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <span className="w-2 h-2 rounded-full animate-pulse"
                style={{ background: '#39FF14', boxShadow: '0 0 6px #39FF14' }} />
          <span className="text-[10px] font-mono tracking-widest uppercase"
                style={{ color: '#39FF14' }}>
            {apiLive ? 'Live Steam Data' : 'Cached Data · Loading live…'}
          </span>
        </div>

        <h1 className="text-3xl font-black text-white mb-2 flex items-center gap-3"
            style={{ fontFamily: "'Orbitron', monospace" }}>
          <TrendingUp style={{ color: '#00E5FF' }} size={28} />
          Trending Games
        </h1>

        <p className="text-sm max-w-lg" style={{ color: '#94A3B8' }}>
          Real-time Steam player counts ranked by Pulse Score™ — our algorithm
          that measures momentum, not just raw numbers.
        </p>

        <div className="flex items-center gap-1.5 mt-3">
          <Clock size={11} style={{ color: '#4A4A6A' }} />
          <span className="text-xs font-mono" style={{ color: '#4A4A6A' }}>
            Last updated: {updated}
          </span>
        </div>
      </header>

      {/* ── Controls ──────────────────────────────────────────────── */}
      <div className="flex flex-col gap-3 mb-6">
        {/* Search + view toggle */}
        <div className="flex gap-3">
          <div className="relative flex-1">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2"
                    style={{ color: '#4A4A6A', pointerEvents: 'none' }} />
            <input
              type="search"
              placeholder="Search games..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm text-white
                         placeholder:text-[#4A4A6A] outline-none transition-all duration-200"
              style={{
                background:   '#0D0D1A',
                border:       '1px solid #1A1A2E',
              }}
              onFocus={e  => e.target.style.borderColor = 'rgba(0,229,255,0.4)'}
              onBlur={e   => e.target.style.borderColor = '#1A1A2E'}
            />
          </div>

          {/* View toggle */}
          <div className="flex rounded-xl overflow-hidden border border-[#1A1A2E] bg-[#0D0D1A]">
            {[
              { id: 'grid', Icon: LayoutGrid },
              { id: 'list', Icon: List       },
            ].map(({ id, Icon }) => (
              <button
                key={id}
                onClick={() => setView(id)}
                className="px-4 py-2.5 transition-all duration-200"
                style={{
                  color:      view === id ? '#00E5FF' : '#4A4A6A',
                  background: view === id ? 'rgba(0,229,255,0.08)' : 'transparent',
                }}
              >
                <Icon size={15} />
              </button>
            ))}
          </div>
        </div>

        {/* Genre pills */}
        <div className="flex gap-2 overflow-x-auto pb-1">
          {GENRES.map(g => (
            <button
              key={g}
              onClick={() => setGenre(g)}
              className="flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-medium
                         border transition-all duration-200 whitespace-nowrap"
              style={{
                background:   genre === g ? 'rgba(0,229,255,0.08)' : '#0D0D1A',
                borderColor:  genre === g ? 'rgba(0,229,255,0.4)'  : '#1A1A2E',
                color:        genre === g ? '#00E5FF'               : '#94A3B8',
              }}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      {/* Count */}
      <p className="text-xs font-mono mb-4" style={{ color: '#4A4A6A' }}>
        Showing <span style={{ color: '#00E5FF' }}>{filtered.length}</span> games
      </p>

      {/* ── Grid ──────────────────────────────────────────────────── */}
      {view === 'grid' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map(game => (
            <GameCard key={`${game.appId}-${game.name}`} game={game} />
          ))}
        </div>
      )}

      {/* ── List ──────────────────────────────────────────────────── */}
      {view === 'list' && (
        <div className="flex flex-col gap-2">
          {filtered.map(game => {
            const isPos    = game.change?.startsWith('+')
            const barColor = game.pulseScore >= 85 ? '#00E5FF' :
                             game.pulseScore >= 65 ? '#A855F7' :
                             game.pulseScore >= 45 ? '#FFD600' : '#FF2D6B'
            return (
              <div
                key={`${game.appId}-${game.name}`}
                className="flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200"
                style={{ background: '#0D0D1A', border: '1px solid #1A1A2E' }}
                onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(0,229,255,0.2)'}
                onMouseLeave={e => e.currentTarget.style.borderColor = '#1A1A2E'}
              >
                {/* Rank */}
                <span className="w-7 text-center text-xs font-bold font-mono"
                      style={{ color: '#4A4A6A' }}>
                  #{game.rank}
                </span>
                {/* Flame */}
                {game.isHot
                  ? <Flame size={13} style={{ color: '#FF2D6B', flexShrink: 0 }} />
                  : <div style={{ width: 13 }} />
                }
                {/* Name */}
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-white truncate">{game.name}</div>
                  <div className="text-[10px] font-mono" style={{ color: '#4A4A6A' }}>{game.genre}</div>
                </div>
                {/* Pulse bar */}
                <div className="hidden sm:flex flex-col items-center gap-1 w-20">
                  <span className="text-xs font-bold font-mono" style={{ color: barColor }}>{game.pulseScore}</span>
                  <div className="h-1 w-full rounded-full" style={{ background: '#1A1A2E' }}>
                    <div className="h-full rounded-full" style={{ width: `${game.pulseScore}%`, background: barColor }} />
                  </div>
                </div>
                {/* Players */}
                <span className="hidden sm:block text-sm font-bold font-mono w-14 text-right"
                      style={{ color: '#00E5FF' }}>
                  {fmt(game.playerCount)}
                </span>
                {/* Change */}
                <span className="text-xs font-bold font-mono w-10 text-right"
                      style={{ color: isPos ? '#39FF14' : '#FF2D6B' }}>
                  {game.change}
                </span>
              </div>
            )
          })}
        </div>
      )}

      {/* Empty state */}
      {filtered.length === 0 && (
        <div className="flex flex-col items-center py-20 gap-4 text-center">
          <Search size={32} style={{ color: '#4A4A6A' }} />
          <p className="font-bold text-white">No games found</p>
          <p className="text-sm" style={{ color: '#4A4A6A' }}>Try a different search or genre</p>
          <button
            onClick={() => { setSearch(''); setGenre('All') }}
            className="px-4 py-2 rounded-xl text-sm transition-all duration-200"
            style={{ border: '1px solid rgba(0,229,255,0.4)', color: '#00E5FF' }}
          >
            Clear Filters
          </button>
        </div>
      )}

      {/* Footer */}
      <div className="mt-10 pt-6 flex justify-between items-center"
           style={{ borderTop: '1px solid #1A1A2E' }}>
        <p className="text-xs" style={{ color: '#4A4A6A' }}>
          Data from SteamSpy API · Pulse Score™ by GamePulse
        </p>
        <div className="flex items-center gap-1.5">
          <Zap size={12} style={{ color: '#00E5FF' }} />
          <span className="text-xs font-mono" style={{ color: '#94A3B8' }}>Auto-refreshes every 60s</span>
        </div>
      </div>
    </div>
  )
}
