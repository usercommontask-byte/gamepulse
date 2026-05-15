'use client'

import { useState } from 'react'
import {
  Server, Wifi, WifiOff, AlertTriangle,
  ChevronDown, ChevronUp, Clock, Activity,
  CheckCircle2, XCircle, AlertCircle, ExternalLink,
} from 'lucide-react'

/* ─── Status config ──────────────────────────────────────────────── */
export const STATUS_CONFIG = {
  online: {
    label:     'Online',
    color:     'text-pulse-green',
    bg:        'bg-pulse-green/10',
    border:    'border-pulse-green/25',
    dot:       'status-online-dot',
    barColor:  '#39FF14',
    icon:      CheckCircle2,
    glow:      'rgba(57,255,20,0.15)',
  },
  warning: {
    label:     'Degraded',
    color:     'text-pulse-yellow',
    bg:        'bg-pulse-yellow/10',
    border:    'border-pulse-yellow/25',
    dot:       'status-warning-dot',
    barColor:  '#FFD600',
    icon:      AlertTriangle,
    glow:      'rgba(255,214,0,0.15)',
  },
  offline: {
    label:     'Offline',
    color:     'text-pulse-pink',
    bg:        'bg-pulse-pink/10',
    border:    'border-pulse-pink/25',
    dot:       'status-offline-dot',
    barColor:  '#FF2D6B',
    icon:      XCircle,
    glow:      'rgba(255,45,107,0.15)',
  },
  maintenance: {
    label:     'Maintenance',
    color:     'text-pulse-purple',
    bg:        'bg-pulse-purple/10',
    border:    'border-pulse-purple/25',
    dot:       'status-warning-dot',
    barColor:  '#A855F7',
    icon:      AlertCircle,
    glow:      'rgba(168,85,247,0.15)',
  },
}

/* ─── 90-day uptime bar ──────────────────────────────────────────── */
function UptimeBar({ history = [] }) {
  // history: array of 90 values — 'online' | 'warning' | 'offline'
  // If not provided, generate a mostly-online pattern
  const bars = history.length === 90
    ? history
    : Array.from({ length: 90 }, (_, i) => {
        const r = Math.random()
        if (r > 0.97) return 'offline'
        if (r > 0.93) return 'warning'
        return 'online'
      })

  return (
    <div className="flex items-end gap-px h-8" role="img" aria-label="90-day uptime history">
      {bars.map((status, i) => (
        <div
          key={i}
          title={`Day ${90 - i}: ${STATUS_CONFIG[status]?.label ?? status}`}
          className={`flex-1 rounded-sm transition-all duration-200 hover:opacity-80
            ${status === 'online'      ? 'bg-pulse-green/70'  : ''}
            ${status === 'warning'     ? 'bg-pulse-yellow/70' : ''}
            ${status === 'offline'     ? 'bg-pulse-pink/70'   : ''}
            ${status === 'maintenance' ? 'bg-pulse-purple/70' : ''}
          `}
          style={{ height: status === 'online' ? '100%' : status === 'warning' ? '70%' : '40%' }}
        />
      ))}
    </div>
  )
}

/* ─── Ping indicator ─────────────────────────────────────────────── */
function PingBadge({ ping, status }) {
  if (!ping || status === 'offline') return (
    <span className="font-mono text-[0.65rem] text-pulse-pink">—</span>
  )
  const ms     = parseInt(ping)
  const color  = ms < 50 ? 'text-pulse-green' : ms < 150 ? 'text-pulse-yellow' : 'text-pulse-pink'
  return (
    <span className={`font-mono text-[0.65rem] font-600 ${color}`}>{ping}</span>
  )
}

/* ─── Skeleton ───────────────────────────────────────────────────── */
export function ServerStatusSkeleton() {
  return (
    <div className="card p-5 flex flex-col gap-4 animate-pulse">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="skeleton w-10 h-10 rounded-xl" />
          <div className="flex flex-col gap-2">
            <div className="skeleton h-3 w-28 rounded" />
            <div className="skeleton h-2 w-16 rounded" />
          </div>
        </div>
        <div className="skeleton h-6 w-16 rounded-full" />
      </div>
      <div className="skeleton h-8 w-full rounded" />
      <div className="flex justify-between">
        <div className="skeleton h-2 w-20 rounded" />
        <div className="skeleton h-2 w-24 rounded" />
      </div>
    </div>
  )
}

/* ─── Main ServerStatusCard ──────────────────────────────────────── */
export default function ServerStatusCard({
  id,
  name,
  game,
  platform,
  status       = 'online',
  ping         = null,
  uptimePct    = 99.9,
  history      = [],
  incidents    = [],
  lastChecked  = 'Just now',
  region       = 'Global',
  players      = null,
  statusPageUrl = null,
  logo         = null,
}) {
  const [expanded, setExpanded] = useState(false)
  const cfg = STATUS_CONFIG[status] ?? STATUS_CONFIG.online
  const StatusIcon = cfg.icon

  /* Format uptime display */
  const uptimeDisplay = typeof uptimePct === 'number'
    ? `${uptimePct.toFixed(2)}%`
    : uptimePct

  return (
    <article
      id={id}
      aria-label={`${name} server status: ${cfg.label}`}
      className={`
        card overflow-hidden flex flex-col
        transition-all duration-300 hover:-translate-y-0.5
        ${status !== 'online' ? `border ${cfg.border}` : ''}
      `}
      style={status !== 'online' ? { boxShadow: `0 0 20px ${cfg.glow}` } : {}}
    >
      {/* ── Coloured top strip ──────────────────────────────────── */}
      <div
        className="h-0.5 w-full"
        style={{
          background: `linear-gradient(90deg, transparent, ${cfg.barColor}, transparent)`,
          opacity: 0.6,
        }}
        aria-hidden="true"
      />

      <div className="p-5 flex flex-col gap-4">

        {/* ── Header row ────────────────────────────────────────── */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">

            {/* Game logo / icon */}
            <div
              className={`w-11 h-11 rounded-xl flex items-center justify-center
                          flex-shrink-0 border ${cfg.border} ${cfg.bg}`}
            >
              {logo
                ? <img src={logo} alt={`${name} logo`} className="w-7 h-7 object-contain" />
                : <Server size={18} className={cfg.color} />
              }
            </div>

            {/* Name + meta */}
            <div className="min-w-0">
              <h3 className="font-display text-sm font-700 text-pulse-text truncate leading-snug">
                {name}
              </h3>
              <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                {platform && (
                  <span className="font-mono text-[0.6rem] text-pulse-muted">{platform}</span>
                )}
                {region && (
                  <>
                    <span className="text-pulse-border text-[0.6rem]">·</span>
                    <span className="font-mono text-[0.6rem] text-pulse-muted">{region}</span>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Status badge */}
          <div
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full
                        flex-shrink-0 border ${cfg.bg} ${cfg.border}`}
            role="status"
            aria-label={`Status: ${cfg.label}`}
          >
            <span className={cfg.dot} />
            <span className={`font-mono text-[0.65rem] font-700 tracking-wider uppercase ${cfg.color}`}>
              {cfg.label}
            </span>
          </div>
        </div>

        {/* ── Stats row ─────────────────────────────────────────── */}
        <div className="grid grid-cols-3 gap-2">
          {/* Ping */}
          <div className="flex flex-col gap-1 items-center text-center
                          px-2 py-2.5 rounded-xl bg-[#080814] border border-pulse-border/60">
            <span className="font-mono text-[0.58rem] tracking-wider text-pulse-muted uppercase">Ping</span>
            <div className="flex items-center gap-1">
              <Wifi size={10} className={status === 'offline' ? 'text-pulse-pink' : 'text-pulse-cyan'} />
              <PingBadge ping={ping} status={status} />
            </div>
          </div>

          {/* Uptime */}
          <div className="flex flex-col gap-1 items-center text-center
                          px-2 py-2.5 rounded-xl bg-[#080814] border border-pulse-border/60">
            <span className="font-mono text-[0.58rem] tracking-wider text-pulse-muted uppercase">30d Uptime</span>
            <span className={`font-mono text-[0.65rem] font-700 ${
              uptimePct >= 99 ? 'text-pulse-green' :
              uptimePct >= 95 ? 'text-pulse-yellow' : 'text-pulse-pink'
            }`}>
              {uptimeDisplay}
            </span>
          </div>

          {/* Players or last checked */}
          <div className="flex flex-col gap-1 items-center text-center
                          px-2 py-2.5 rounded-xl bg-[#080814] border border-pulse-border/60">
            {players !== null ? (
              <>
                <span className="font-mono text-[0.58rem] tracking-wider text-pulse-muted uppercase">Online</span>
                <span className="font-mono text-[0.65rem] font-700 text-pulse-cyan">
                  {players >= 1000 ? `${(players / 1000).toFixed(1)}K` : players?.toLocaleString()}
                </span>
              </>
            ) : (
              <>
                <span className="font-mono text-[0.58rem] tracking-wider text-pulse-muted uppercase">Checked</span>
                <div className="flex items-center gap-0.5">
                  <Clock size={9} className="text-pulse-muted" />
                  <span className="font-mono text-[0.65rem] text-pulse-subtext">{lastChecked}</span>
                </div>
              </>
            )}
          </div>
        </div>

        {/* ── 90-day uptime bar ──────────────────────────────────── */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="font-mono text-[0.6rem] tracking-wider text-pulse-muted uppercase">
              90-day history
            </span>
            <span className="font-mono text-[0.6rem] text-pulse-subtext">Today</span>
          </div>
          <UptimeBar history={history} />
          <div className="flex justify-between mt-1">
            <span className="font-mono text-[0.55rem] text-pulse-muted">90 days ago</span>
            <span className={`font-mono text-[0.55rem] font-600 ${
              uptimePct >= 99 ? 'text-pulse-green' :
              uptimePct >= 95 ? 'text-pulse-yellow' : 'text-pulse-pink'
            }`}>
              {uptimeDisplay} uptime
            </span>
          </div>
        </div>

        {/* ── Incidents (expandable) ────────────────────────────── */}
        {incidents.length > 0 && (
          <div>
            <button
              onClick={() => setExpanded(prev => !prev)}
              aria-expanded={expanded}
              aria-controls={`incidents-${id}`}
              className="w-full flex items-center justify-between
                         px-3 py-2 rounded-xl
                         bg-pulse-pink/6 border border-pulse-pink/15
                         text-pulse-pink hover:bg-pulse-pink/10
                         transition-colors duration-200"
            >
              <div className="flex items-center gap-2">
                <AlertTriangle size={12} />
                <span className="font-mono text-[0.65rem] font-700 tracking-wider uppercase">
                  {incidents.length} Active Incident{incidents.length > 1 ? 's' : ''}
                </span>
              </div>
              {expanded
                ? <ChevronUp  size={13} />
                : <ChevronDown size={13} />
              }
            </button>

            {/* Incident list */}
            {expanded && (
              <div
                id={`incidents-${id}`}
                role="region"
                aria-label="Incident history"
                className="mt-2 flex flex-col gap-2 animate-entry"
              >
                {incidents.map((inc, i) => (
                  <div
                    key={i}
                    className="px-3 py-2.5 rounded-xl border border-pulse-border bg-[#080814]"
                  >
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <span className="font-body text-xs font-600 text-pulse-text">{inc.title}</span>
                      <span className={`badge flex-shrink-0 text-[0.58rem]
                        ${inc.severity === 'critical' ? 'badge-pink'   : ''}
                        ${inc.severity === 'major'    ? 'badge-yellow' : ''}
                        ${inc.severity === 'minor'    ? 'badge-muted'  : ''}
                      `}>
                        {inc.severity}
                      </span>
                    </div>
                    <p className="font-body text-[0.7rem] text-pulse-subtext leading-relaxed">{inc.message}</p>
                    <div className="flex items-center gap-1 mt-1.5">
                      <Clock size={9} className="text-pulse-muted" />
                      <span className="font-mono text-[0.6rem] text-pulse-muted">{inc.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── Footer: last checked + status page link ─────────── */}
        <div className="flex items-center justify-between pt-1 border-t border-pulse-border/40">
          <div className="flex items-center gap-1.5">
            <Activity size={10} className="text-pulse-muted" />
            <span className="font-mono text-[0.6rem] text-pulse-muted">
              Checked {lastChecked}
            </span>
          </div>

          {statusPageUrl && (
            <a
              href={statusPageUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Official ${name} status page`}
              className="flex items-center gap-1 font-mono text-[0.6rem] text-pulse-muted
                         hover:text-pulse-cyan transition-colors duration-150"
            >
              Official status
              <ExternalLink size={9} />
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

/* ─── Compact row variant for quick overview ─────────────────────── */
export function ServerStatusRow({
  name,
  status = 'online',
  ping,
  uptimePct,
  platform,
  logo,
}) {
  const cfg = STATUS_CONFIG[status] ?? STATUS_CONFIG.online

  return (
    <div
      className="flex items-center gap-3 px-4 py-3 rounded-xl
                 bg-pulse-card border border-pulse-border
                 hover:border-pulse-cyan/15 transition-all duration-200"
      role="listitem"
      aria-label={`${name}: ${cfg.label}`}
    >
      {/* Status dot */}
      <span className={cfg.dot} aria-hidden="true" />

      {/* Logo */}
      {logo
        ? <img src={logo} alt="" className="w-5 h-5 object-contain flex-shrink-0" aria-hidden="true" />
        : <Server size={14} className={`${cfg.color} flex-shrink-0`} aria-hidden="true" />
      }

      {/* Name */}
      <span className="font-body text-sm font-500 text-pulse-text flex-1 truncate">{name}</span>

      {/* Platform */}
      {platform && (
        <span className="hidden sm:inline font-mono text-[0.6rem] text-pulse-muted">{platform}</span>
      )}

      {/* Ping */}
      {ping && (
        <PingBadge ping={ping} status={status} />
      )}

      {/* Uptime */}
      {uptimePct !== undefined && (
        <span className={`font-mono text-[0.65rem] font-600 w-14 text-right flex-shrink-0
          ${uptimePct >= 99 ? 'text-pulse-green' : uptimePct >= 95 ? 'text-pulse-yellow' : 'text-pulse-pink'}`}>
          {uptimePct.toFixed(1)}%
        </span>
      )}

      {/* Status label */}
      <span className={`font-mono text-[0.65rem] font-700 uppercase tracking-wider
                        flex-shrink-0 ${cfg.color}`}>
        {cfg.label}
      </span>
    </div>
  )
}
