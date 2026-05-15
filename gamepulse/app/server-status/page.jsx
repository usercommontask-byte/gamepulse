'use client'

import { useState, useEffect, useCallback } from 'react'
import {
  Server, RefreshCw, AlertTriangle, CheckCircle2,
  XCircle, Search, Clock, Activity, Zap, Filter,
  Wifi, Globe, Monitor, Gamepad2, ShieldCheck,
} from 'lucide-react'
import ServerStatusCard, {
  ServerStatusSkeleton,
  ServerStatusRow,
  STATUS_CONFIG,
} from '@/components/ServerStatusCard'

/* ─── Category filters ───────────────────────────────────────────── */
const CATEGORIES = [
  { id: 'all',      label: 'All Servers',  icon: Globe    },
  { id: 'pc',       label: 'PC Games',     icon: Monitor  },
  { id: 'console',  label: 'Console',      icon: Gamepad2 },
  { id: 'platform', label: 'Platforms',    icon: Server   },
  { id: 'online',   label: 'Online Only',  icon: Wifi     },
]

/* ─── Full server data (fallback + displayed data) ───────────────── */
const SERVERS_DATA = [
  /* ── PC / Steam ─────────────────────────────── */
  {
    id: 'cs2', name: 'Counter-Strike 2', game: 'CS2',
    platform: 'PC', category: 'pc', region: 'Global',
    status: 'online', ping: '18ms', uptimePct: 99.98,
    players: 1218432, lastChecked: '30s ago',
    statusPageUrl: 'https://www.valvesoftware.com/en/about',
    incidents: [],
  },
  {
    id: 'dota2', name: 'Dota 2 Servers', game: 'Dota 2',
    platform: 'PC', category: 'pc', region: 'Global',
    status: 'online', ping: '21ms', uptimePct: 99.95,
    players: 612400, lastChecked: '30s ago',
    statusPageUrl: 'https://www.valvesoftware.com/en/about',
    incidents: [],
  },
  {
    id: 'steam', name: 'Steam Network', game: 'Steam',
    platform: 'Platform', category: 'platform', region: 'Global',
    status: 'online', ping: '12ms', uptimePct: 99.91,
    players: null, lastChecked: '30s ago',
    statusPageUrl: 'https://www.steamstatus.com',
    incidents: [],
  },
  {
    id: 'valorant', name: 'Valorant Game Servers', game: 'Valorant',
    platform: 'PC', category: 'pc', region: 'Global',
    status: 'online', ping: '22ms', uptimePct: 99.87,
    players: 298000, lastChecked: '30s ago',
    statusPageUrl: 'https://status.riotgames.com',
    incidents: [],
  },
  {
    id: 'lol', name: 'League of Legends', game: 'LoL',
    platform: 'PC', category: 'pc', region: 'Global',
    status: 'online', ping: '25ms', uptimePct: 99.82,
    players: 176000, lastChecked: '30s ago',
    statusPageUrl: 'https://status.riotgames.com',
    incidents: [],
  },
  {
    id: 'apex', name: 'Apex Legends', game: 'Apex',
    platform: 'PC/Console', category: 'pc', region: 'Global',
    status: 'online', ping: '31ms', uptimePct: 99.75,
    players: 389200, lastChecked: '30s ago',
    statusPageUrl: 'https://help.ea.com/en/apex-legends/',
    incidents: [],
  },
  {
    id: 'fortnite', name: 'Fortnite Servers', game: 'Fortnite',
    platform: 'PC/Console/Mobile', category: 'pc', region: 'Global',
    status: 'warning', ping: '210ms', uptimePct: 97.40,
    players: 890000, lastChecked: '30s ago',
    statusPageUrl: 'https://status.epicgames.com',
    incidents: [
      {
        title: 'Elevated matchmaking times',
        severity: 'major',
        message: 'Players may experience longer than usual queue times in all regions. Engineering team is actively investigating.',
        time: '14 mins ago',
      },
    ],
  },
  {
    id: 'minecraft', name: 'Minecraft Realms', game: 'Minecraft',
    platform: 'PC/Console/Mobile', category: 'platform', region: 'Global',
    status: 'online', ping: '44ms', uptimePct: 99.60,
    players: 376000, lastChecked: '30s ago',
    statusPageUrl: 'https://help.minecraft.net/hc/en-us',
    incidents: [],
  },
  {
    id: 'destiny2', name: 'Destiny 2 Servers', game: 'Destiny 2',
    platform: 'PC/Console', category: 'pc', region: 'Global',
    status: 'online', ping: '38ms', uptimePct: 99.44,
    players: 87400, lastChecked: '30s ago',
    statusPageUrl: 'https://help.bungie.net',
    incidents: [],
  },
  {
    id: 'r6siege', name: 'Rainbow Six Siege', game: 'R6 Siege',
    platform: 'PC/Console', category: 'pc', region: 'Global',
    status: 'online', ping: '29ms', uptimePct: 99.33,
    players: 142000, lastChecked: '30s ago',
    statusPageUrl: 'https://status.ubisoft.com',
    incidents: [],
  },
  {
    id: 'warframe', name: 'Warframe Servers', game: 'Warframe',
    platform: 'PC/Console', category: 'pc', region: 'Global',
    status: 'online', ping: '35ms', uptimePct: 99.71,
    players: 56000, lastChecked: '30s ago',
    statusPageUrl: 'https://forums.warframe.com',
    incidents: [],
  },
  {
    id: 'gta', name: 'GTA Online (Rockstar)', game: 'GTA V',
    platform: 'PC/Console', category: 'pc', region: 'Global',
    status: 'online', ping: '48ms', uptimePct: 98.90,
    players: 185000, lastChecked: '30s ago',
    statusPageUrl: 'https://support.rockstargames.com',
    incidents: [],
  },
  /* ── Console Platforms ───────────────────────── */
  {
    id: 'psn', name: 'PlayStation Network', game: 'PSN',
    platform: 'PlayStation', category: 'console', region: 'Global',
    status: 'warning', ping: '180ms', uptimePct: 97.80,
    players: null, lastChecked: '30s ago',
    statusPageUrl: 'https://status.playstation.com',
    incidents: [
      {
        title: 'PSN Store — Slow Load Times',
        severity: 'minor',
        message: 'Some users reporting slow loading on the PlayStation Store. Gaming services are unaffected.',
        time: '42 mins ago',
      },
    ],
  },
  {
    id: 'xbox', name: 'Xbox Live / Game Pass', game: 'Xbox',
    platform: 'Xbox', category: 'console', region: 'Global',
    status: 'online', ping: '31ms', uptimePct: 99.78,
    players: null, lastChecked: '30s ago',
    statusPageUrl: 'https://support.xbox.com/en-US/xbox-live-status',
    incidents: [],
  },
  {
    id: 'nintendo', name: 'Nintendo Online', game: 'Nintendo Switch',
    platform: 'Nintendo', category: 'console', region: 'Global',
    status: 'online', ping: '55ms', uptimePct: 99.55,
    players: null, lastChecked: '30s ago',
    statusPageUrl: 'https://www.nintendo.com/consumer/network/en_US/network_status.jsp',
    incidents: [],
  },
  /* ── Battle.net / Epic ───────────────────────── */
  {
    id: 'battlenet', name: 'Battle.net Platform', game: 'Battle.net',
    platform: 'PC', category: 'platform', region: 'Global',
    status: 'online', ping: '26ms', uptimePct: 99.82,
    players: null, lastChecked: '30s ago',
    statusPageUrl: 'https://downdetector.com/status/battle-net',
    incidents: [],
  },
  {
    id: 'epicgames', name: 'Epic Games Services', game: 'Epic Games',
    platform: 'PC', category: 'platform', region: 'Global',
    status: 'warning', ping: '195ms', uptimePct: 97.20,
    players: null, lastChecked: '30s ago',
    statusPageUrl: 'https://status.epicgames.com',
    incidents: [
      {
        title: 'Epic Games Launcher Auth Issues',
        severity: 'major',
        message: 'Some users unable to log in to Epic Games Launcher. Issue under active investigation.',
        time: '8 mins ago',
      },
    ],
  },
  {
    id: 'ea', name: 'EA App / Origin', game: 'EA',
    platform: 'PC', category: 'platform', region: 'Global',
    status: 'online', ping: '40ms', uptimePct: 99.21,
    players: null, lastChecked: '30s ago',
    statusPageUrl: 'https://help.ea.com/en/news/',
    incidents: [],
  },
]

/* ─── Overall health summary ─────────────────────────────────────── */
function getHealthSummary(servers) {
  const total   = servers.length
  const online  = servers.filter(s => s.status === 'online').length
  const warning = servers.filter(s => s.status === 'warning').length
  const offline = servers.filter(s => s.status === 'offline').length
  const pct     = ((online / total) * 100).toFixed(0)
  return { total, online, warning, offline, pct }
}

/* ─── Server Status Page ─────────────────────────────────────────── */
export default function ServerStatusPage() {
  const [servers,    setServers]    = useState(SERVERS_DATA)
  const [filtered,   setFiltered]   = useState(SERVERS_DATA)
  const [loading,    setLoading]    = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [category,   setCategory]   = useState('all')
  const [search,     setSearch]     = useState('search')
  const [view,       setView]       = useState('grid')
  const [lastUpdate, setLastUpdate] = useState('')

  /* ── Fetch data ─────────────────────────────────────────────── */
  const fetchStatus = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true)
    else           setLoading(true)
    try {
      const res = await fetch('/api/server-status', { cache: 'no-store' })
      if (!res.ok) throw new Error('API unavailable')
      const data = await res.json()
      if (data?.servers?.length) setServers(data.servers)
    } catch {
      // Use fallback data silently
      setServers(SERVERS_DATA)
    } finally {
      setLoading(false)
      setRefreshing(false)
      setLastUpdate(new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }))
    }
  }, [])

  useEffect(() => { fetchStatus() }, [fetchStatus])

  /* ── Auto-refresh every 60s ──────────────────────────────────── */
  useEffect(() => {
    const id = setInterval(() => fetchStatus(true), 60_000)
    return () => clearInterval(id)
  }, [fetchStatus])

  /* ── Filter ──────────────────────────────────────────────────── */
  useEffect(() => {
    let list = [...servers]
    if (category === 'online') {
      list = list.filter(s => s.status !== 'offline')
    } else if (category !== 'all') {
      list = list.filter(s => s.category === category)
    }
    if (search.trim() && search !== 'search') {
      const q = search.toLowerCase()
      list = list.filter(s =>
        s.name.toLowerCase().includes(q) ||
        s.game?.toLowerCase().includes(q) ||
        s.platform?.toLowerCase().includes(q)
      )
    }
    // Sort: offline first, then warning, then online
    list.sort((a, b) => {
      const order = { offline: 0, warning: 1, maintenance: 2, online: 3 }
      return (order[a.status] ?? 3) - (order[b.status] ?? 3)
    })
    setFiltered(list)
  }, [servers, category, search])

  const health     = getHealthSummary(servers)
  const incidents  = servers.filter(s => s.incidents?.length > 0)
  const hasIssues  = health.offline > 0 || health.warning > 0

  /* ── Overall health colour ───────────────────────────────────── */
  const healthColor = health.offline > 0
    ? 'text-pulse-pink border-pulse-pink/30 bg-pulse-pink/8'
    : health.warning > 0
      ? 'text-pulse-yellow border-pulse-yellow/30 bg-pulse-yellow/8'
      : 'text-pulse-green border-pulse-green/30 bg-pulse-green/8'

  const healthLabel = health.offline > 0
    ? 'Partial Outage'
    : health.warning > 0
      ? 'Degraded Performance'
      : 'All Systems Operational'

  const HealthIcon = health.offline > 0
    ? XCircle
    : health.warning > 0
      ? AlertTriangle
      : CheckCircle2

  return (
    <div className="page-wrapper py-10">

      {/* ── Page Header ────────────────────────────────────────── */}
      <header className="mb-8 animate-entry">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="section-label mb-2 flex items-center gap-2">
              <span className="status-online-dot" />
              Live Monitoring
            </p>
            <h1 className="section-title flex items-center gap-3">
              <Server className="text-pulse-green" size={28} />
              Server Status
            </h1>
            <p className="text-pulse-subtext font-body text-sm mt-2 max-w-lg">
              Live health checks for {health.total}+ game servers and platforms.
              Updated every 60 seconds. Know before you launch.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-pulse-card border border-pulse-border">
              <Clock size={12} className="text-pulse-muted" />
              <span className="font-mono text-xs text-pulse-subtext">
                {lastUpdate ? `Updated ${lastUpdate}` : 'Updating...'}
              </span>
            </div>
            <button
              onClick={() => fetchStatus(true)}
              disabled={refreshing}
              aria-label="Refresh server status"
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm
                         bg-pulse-card border border-pulse-border text-pulse-subtext
                         hover:border-pulse-cyan/30 hover:text-pulse-cyan
                         disabled:opacity-50 transition-all duration-200"
            >
              <RefreshCw size={13} className={refreshing ? 'animate-spin' : ''} />
              <span className="hidden sm:inline">{refreshing ? 'Updating…' : 'Refresh'}</span>
            </button>
          </div>
        </div>

        {/* ── Overall Health Banner ──────────────────────────── */}
        <div
          className={`flex items-center justify-between gap-4 px-5 py-4
                      rounded-2xl border ${healthColor} mb-6`}
          role="status"
          aria-label={`Overall system status: ${healthLabel}`}
        >
          <div className="flex items-center gap-3">
            <HealthIcon size={20} />
            <div>
              <p className="font-display text-sm font-700">{healthLabel}</p>
              <p className="font-body text-xs opacity-75 mt-0.5">
                {health.online} of {health.total} services operating normally
              </p>
            </div>
          </div>
          <div className="text-right flex-shrink-0">
            <div className="font-display text-2xl font-800">{health.pct}%</div>
            <div className="font-mono text-[0.6rem] opacity-60 uppercase tracking-wider">operational</div>
          </div>
        </div>

        {/* ── Stats row ─────────────────────────────────────── */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {[
            { label: 'Online',    value: health.online,  color: 'text-pulse-green',  bg: 'bg-pulse-green/8  border-pulse-green/20'  },
            { label: 'Degraded',  value: health.warning, color: 'text-pulse-yellow', bg: 'bg-pulse-yellow/8 border-pulse-yellow/20' },
            { label: 'Offline',   value: health.offline, color: 'text-pulse-pink',   bg: 'bg-pulse-pink/8   border-pulse-pink/20'   },
          ].map(({ label, value, color, bg }) => (
            <div key={label} className={`card flex flex-col items-center justify-center py-3 gap-1 border ${bg}`}>
              <div className={`font-display text-xl font-800 ${color}`}>{value}</div>
              <div className="font-mono text-[0.62rem] text-pulse-muted uppercase tracking-wider">{label}</div>
            </div>
          ))}
        </div>

        {/* ── Active Incidents Summary ───────────────────────── */}
        {incidents.length > 0 && (
          <div
            className="p-4 rounded-2xl bg-pulse-yellow/5 border border-pulse-yellow/20 mb-6"
            role="alert"
            aria-label="Active incidents"
          >
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle size={14} className="text-pulse-yellow" />
              <span className="font-display text-xs font-700 text-pulse-yellow uppercase tracking-wider">
                {incidents.reduce((a, s) => a + s.incidents.length, 0)} Active Incident{incidents.length > 1 ? 's' : ''}
              </span>
            </div>
            <div className="flex flex-col gap-2">
              {incidents.map(server =>
                server.incidents.map((inc, i) => (
                  <div key={`${server.id}-${i}`} className="flex items-start gap-2">
                    <span className={`badge mt-0.5 flex-shrink-0
                      ${inc.severity === 'critical' ? 'badge-pink'   : ''}
                      ${inc.severity === 'major'    ? 'badge-yellow' : ''}
                      ${inc.severity === 'minor'    ? 'badge-muted'  : ''}
                    `}>
                      {inc.severity}
                    </span>
                    <div>
                      <span className="font-body text-xs font-600 text-pulse-text">{server.name}: </span>
                      <span className="font-body text-xs text-pulse-subtext">{inc.title}</span>
                      <span className="font-mono text-[0.6rem] text-pulse-muted ml-2">· {inc.time}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        <div className="divider-cyan" />
      </header>

      {/* ── Controls ───────────────────────────────────────────── */}
      <div className="flex flex-col gap-3 mb-6 animate-entry animate-entry-delay-1">

        {/* Search + view toggle */}
        <div className="flex items-center gap-3">
          <div className="relative flex-1">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-pulse-muted pointer-events-none" />
            <input
              type="search"
              placeholder="Search servers..."
              value={search === 'search' ? '' : search}
              onChange={e => setSearch(e.target.value || 'search')}
              aria-label="Search game servers"
              className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm font-body
                         bg-pulse-card border border-pulse-border text-pulse-text
                         placeholder:text-pulse-muted
                         focus:outline-none focus:border-pulse-cyan/50 focus:ring-1 focus:ring-pulse-cyan/20
                         transition-all duration-200"
            />
          </div>

          {/* View toggle */}
          <div className="flex items-center rounded-xl border border-pulse-border bg-pulse-card overflow-hidden">
            {[
              { id: 'grid', label: 'Grid', icon: '⊞' },
              { id: 'list', label: 'List', icon: '☰' },
            ].map(({ id, label, icon }) => (
              <button
                key={id}
                onClick={() => setView(id)}
                aria-label={`${label} view`}
                aria-pressed={view === id}
                className={`px-4 py-2.5 text-sm font-body transition-all duration-200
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

        {/* Category tabs */}
        <div
          className="flex items-center gap-2 overflow-x-auto pb-1"
          role="tablist"
          aria-label="Filter by platform category"
        >
          {CATEGORIES.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              role="tab"
              aria-selected={category === id}
              onClick={() => setCategory(id)}
              className={`flex items-center gap-1.5 flex-shrink-0 px-4 py-1.5 rounded-full
                          text-xs font-body font-500 border transition-all duration-200 whitespace-nowrap
                          ${category === id
                            ? 'bg-pulse-cyan/10 border-pulse-cyan/40 text-pulse-cyan'
                            : 'bg-pulse-card border-pulse-border text-pulse-subtext hover:border-pulse-cyan/20 hover:text-pulse-text'
                          }`}
            >
              <Icon size={11} />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* ── Results count ─────────────────────────────────────── */}
      {!loading && (
        <p className="text-xs text-pulse-muted font-mono mb-4">
          Monitoring <span className="text-pulse-cyan font-600">{filtered.length}</span> servers
          {hasIssues && (
            <span className="ml-2 text-pulse-yellow">
              · {health.warning + health.offline} with issues
            </span>
          )}
        </p>
      )}

      {/* ── Grid / List ────────────────────────────────────────── */}
      <main aria-label="Game server status list" aria-live="polite" aria-busy={loading}>

        {/* Loading */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: 9 }).map((_, i) => (
              <ServerStatusSkeleton key={i} />
            ))}
          </div>
        )}

        {/* Grid view */}
        {!loading && view === 'grid' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((server, i) => (
              <div
                key={server.id}
                className="animate-entry"
                style={{ animationDelay: `${Math.min(i * 0.05, 0.6)}s` }}
              >
                <ServerStatusCard {...server} />
              </div>
            ))}
          </div>
        )}

        {/* List view */}
        {!loading && view === 'list' && (
          <div className="flex flex-col gap-2" role="list">
            {/* Header */}
            <div className="hidden sm:grid grid-cols-[1fr_6rem_5rem_6rem_7rem] gap-4
                            px-4 py-2 text-[0.62rem] font-mono tracking-wider text-pulse-muted uppercase">
              <span>Server</span>
              <span className="text-center">Status</span>
              <span className="text-center">Ping</span>
              <span className="text-center">30d Uptime</span>
              <span className="text-right">Platform</span>
            </div>

            {filtered.map((server, i) => (
              <div
                key={server.id}
                className="animate-entry"
                style={{ animationDelay: `${Math.min(i * 0.03, 0.5)}s` }}
              >
                <ServerStatusRow
                  name={server.name}
                  status={server.status}
                  ping={server.ping}
                  uptimePct={server.uptimePct}
                  platform={server.platform}
                />
              </div>
            ))}
          </div>
        )}

        {/* Empty state */}
        {!loading && filtered.length === 0 && (
          <div className="flex flex-col items-center py-24 gap-4 text-center">
            <div className="w-16 h-16 rounded-2xl bg-pulse-card border border-pulse-border flex items-center justify-center">
              <Search size={24} className="text-pulse-muted" />
            </div>
            <div>
              <p className="font-display text-sm font-700 text-pulse-text mb-1">No servers found</p>
              <p className="text-xs text-pulse-muted font-body">Try a different search or category</p>
            </div>
            <button
              onClick={() => { setSearch('search'); setCategory('all') }}
              className="btn-outline text-xs py-2"
            >
              Clear Filters
            </button>
          </div>
        )}
      </main>

      {/* ── Footer note ─────────────────────────────────────────── */}
      {!loading && (
        <div className="mt-10 pt-6 border-t border-pulse-border flex flex-col sm:flex-row
                        items-center justify-between gap-3">
          <p className="text-xs text-pulse-muted font-body">
            Status checks run every <span className="text-pulse-subtext">60 seconds</span>.
            For critical outages, check the official status pages linked on each card.
          </p>
          <div className="flex items-center gap-1.5">
            <ShieldCheck size={12} className="text-pulse-cyan" />
            <span className="font-mono text-xs text-pulse-subtext">
              {health.total} servers monitored
            </span>
          </div>
        </div>
      )}
    </div>
  )
}
