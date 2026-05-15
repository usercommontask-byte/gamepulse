'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  Flame, TrendingUp, TrendingDown, Minus,
  Users, Activity, Star, ExternalLink,
  ChevronUp, ChevronDown,
} from 'lucide-react'

/* ─── Pulse Score colour thresholds ─────────────────────────────── */
function getPulseColor(score) {
  if (score >= 85) return { bar: '#00E5FF', text: 'text-pulse-cyan',  glow: 'rgba(0,229,255,0.3)'  }
  if (score >= 65) return { bar: '#A855F7', text: 'text-pulse-purple', glow: 'rgba(168,85,247,0.3)' }
  if (score >= 45) return { bar: '#FFD600', text: 'text-pulse-yellow', glow: 'rgba(255,214,0,0.3)'  }
  return                  { bar: '#FF2D6B', text: 'text-pulse-pink',   glow: 'rgba(255,45,107,0.3)' }
}

/* ─── Rank badge colour ──────────────────────────────────────────── */
function getRankStyle(rank) {
  if (rank === 1) return 'bg-[#FFD600]/20 text-[#FFD600] border-[#FFD600]/40'
  if (rank === 2) return 'bg-[#C0C0C0]/15 text-[#C0C0C0] border-[#C0C0C0]/40'
  if (rank === 3) return 'bg-[#CD7F32]/20 text-[#CD7F32] border-[#CD7F32]/40'
  return 'bg-pulse-card text-pulse-muted border-pulse-border'
}

/* ─── Change indicator ───────────────────────────────────────────── */
function ChangeIndicator({ change, rankChange }) {
  if (!change && rankChange === 0) return null

  const isPositive = change?.startsWith('+') || rankChange > 0
  const isNegative = change?.startsWith('-') || rankChange < 0

  return (
    <div className={`flex items-center gap-0.5 font-mono text-xs font-600
      ${isPositive ? 'text-pulse-green' : ''}
      ${isNegative ? 'text-pulse-pink'  : ''}
      ${!isPositive && !isNegative ? 'text-pulse-muted' : ''}
    `}>
      {isPositive && <ChevronUp   size={12} />}
      {isNegative && <ChevronDown size={12} />}
      {!isPositive && !isNegative && <Minus size={10} />}
      <span>{change || (rankChange > 0 ? `+${rankChange}` : rankChange)}</span>
    </div>
  )
}

/* ─── Skeleton loader ────────────────────────────────────────────── */
export function TrendingCardSkeleton() {
  return (
    <div className="card p-0 overflow-hidden animate-pulse">
      <div className="skeleton h-36 w-full rounded-none" />
      <div className="p-4 flex flex-col gap-3">
        <div className="skeleton h-3 w-16 rounded" />
        <div className="skeleton h-4 w-3/4 rounded" />
        <div className="skeleton h-2 w-full rounded" />
        <div className="flex gap-3">
          <div className="skeleton h-3 w-20 rounded" />
          <div className="skeleton h-3 w-16 rounded" />
        </div>
      </div>
    </div>
  )
}

/* ─── Main TrendingCard Component ────────────────────────────────── */
export default function TrendingCard({
  rank,
  appId,
  name,
  playerCount,
  peakToday,
  change,
  rankChange   = 0,
  pulseScore   = 0,
  genre        = '',
  tags         = [],
  isHot        = false,
  isFeatured   = false,
  steamUrl     = '',
  imageFallback = '',
}) {
  const [imgError, setImgError] = useState(false)
  const [hovered,  setHovered]  = useState(false)

  const pulse      = getPulseColor(pulseScore)
  const rankStyle  = getRankStyle(rank)
  const steamAppId = appId || ''

  /* Steam CDN image URLs */
  const heroImg    = `https://cdn.cloudflare.steamstatic.com/steam/apps/${steamAppId}/header.jpg`
  const capsuleImg = `https://cdn.cloudflare.steamstatic.com/steam/apps/${steamAppId}/capsule_231x87.jpg`
  const imgSrc     = imgError ? (imageFallback || '/placeholder-game.jpg') : heroImg

  /* Format numbers */
  const formatNum = (n) => {
    if (!n && n !== 0) return '—'
    const num = typeof n === 'string' ? parseInt(n.replace(/,/g, ''), 10) : n
    if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`
    if (num >= 1_000)     return `${(num / 1_000).toFixed(1)}K`
    return num.toLocaleString()
  }

  return (
    <article
      aria-label={`${name} — Rank ${rank}, ${playerCount} players`}
      className={`
        card p-0 overflow-hidden flex flex-col cursor-pointer
        transition-all duration-300
        ${isFeatured ? 'border-glow-cyan' : ''}
        ${hovered    ? 'shadow-card-hover -translate-y-1' : 'shadow-card'}
      `}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* ── Game Cover Image ──────────────────────────────────────── */}
      <div className="relative h-36 overflow-hidden bg-pulse-border flex-shrink-0">
        {steamAppId ? (
          <Image
            src={imgSrc}
            alt={`${name} game banner`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className={`object-cover transition-transform duration-500 ${hovered ? 'scale-105' : 'scale-100'}`}
            onError={() => setImgError(true)}
            priority={rank <= 3}
          />
        ) : (
          /* Fallback gradient when no Steam ID */
          <div
            className="w-full h-full flex items-center justify-center"
            style={{
              background: `linear-gradient(135deg, ${pulse.glow} 0%, rgba(13,13,26,0.8) 100%)`,
            }}
          >
            <Activity size={32} className={pulse.text} />
          </div>
        )}

        {/* Dark gradient overlay — bottom */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'linear-gradient(to top, rgba(13,13,26,0.95) 0%, transparent 60%)' }}
          aria-hidden="true"
        />

        {/* HOT badge */}
        {isHot && (
          <div className="absolute top-2 right-2 flex items-center gap-1
                          px-2 py-0.5 rounded-md bg-pulse-pink/20 border border-pulse-pink/40
                          backdrop-blur-sm">
            <Flame size={10} className="text-pulse-pink" />
            <span className="font-mono text-[0.6rem] font-700 tracking-wider text-pulse-pink uppercase">Hot</span>
          </div>
        )}

        {/* Rank badge — bottom left */}
        <div className={`absolute bottom-2 left-2 flex items-center justify-center
                         w-8 h-8 rounded-lg border font-display font-800 text-sm
                         backdrop-blur-sm ${rankStyle}`}>
          {rank <= 3 ? ['🥇','🥈','🥉'][rank - 1] : `#${rank}`}
        </div>

        {/* Live indicator — bottom right */}
        <div className="absolute bottom-2 right-2 flex items-center gap-1.5
                        px-2 py-0.5 rounded-md bg-[#050508]/80 border border-pulse-border/60
                        backdrop-blur-sm">
          <span className="status-online-dot w-1.5 h-1.5" />
          <span className="font-mono text-[0.55rem] tracking-widest text-pulse-subtext uppercase">Live</span>
        </div>
      </div>

      {/* ── Card Body ────────────────────────────────────────────── */}
      <div className="p-4 flex flex-col gap-3 flex-1">

        {/* Genre tag */}
        {genre && (
          <div className="flex items-center gap-2">
            <span className="badge badge-muted">{genre}</span>
            {tags.slice(0, 1).map(tag => (
              <span key={tag} className="badge badge-muted">{tag}</span>
            ))}
          </div>
        )}

        {/* Game name */}
        <h3 className="font-display text-sm font-700 text-pulse-text leading-snug line-clamp-2">
          {name}
        </h3>

        {/* ── Pulse Score bar ──────────────────────────────────────── */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <span className="font-mono text-[0.62rem] tracking-wider text-pulse-muted uppercase">
              Pulse Score™
            </span>
            <span className={`font-mono text-xs font-700 ${pulse.text}`}>
              {pulseScore}
            </span>
          </div>
          <div className="pulse-bar-track">
            <div
              className="pulse-bar-fill transition-all duration-1000 ease-out"
              style={{
                width: `${pulseScore}%`,
                background: `linear-gradient(90deg, ${pulse.bar}99, ${pulse.bar})`,
              }}
              role="meter"
              aria-valuenow={pulseScore}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`Pulse Score ${pulseScore} out of 100`}
            />
          </div>
        </div>

        {/* ── Stats row ─────────────────────────────────────────────── */}
        <div className="grid grid-cols-2 gap-2 pt-1">
          {/* Current players */}
          <div className="flex flex-col gap-0.5">
            <span className="font-mono text-[0.6rem] tracking-wider text-pulse-muted uppercase">Playing Now</span>
            <div className="flex items-center gap-1.5">
              <Users size={11} className="text-pulse-cyan" />
              <span className="stat-number text-sm">{formatNum(playerCount)}</span>
              <ChangeIndicator change={change} rankChange={0} />
            </div>
          </div>

          {/* 24h peak */}
          <div className="flex flex-col gap-0.5">
            <span className="font-mono text-[0.6rem] tracking-wider text-pulse-muted uppercase">24h Peak</span>
            <div className="flex items-center gap-1.5">
              <TrendingUp size={11} className="text-pulse-purple" />
              <span className="font-mono text-sm font-600 text-pulse-text">{formatNum(peakToday)}</span>
            </div>
          </div>
        </div>

        {/* Rank change */}
        {rankChange !== 0 && (
          <div className="flex items-center gap-1.5 text-[0.7rem] font-body text-pulse-muted">
            {rankChange > 0
              ? <><ChevronUp size={12} className="text-pulse-green" /><span className="text-pulse-green">+{rankChange}</span> rank this hour</>
              : <><ChevronDown size={12} className="text-pulse-pink" /><span className="text-pulse-pink">{rankChange}</span> rank this hour</>
            }
          </div>
        )}
      </div>

      {/* ── Card Footer ──────────────────────────────────────────── */}
      <div className="px-4 pb-4 pt-0 flex items-center gap-2">
        {/* Steam link */}
        {steamAppId && (
          <a
            href={`https://store.steampowered.com/app/${steamAppId}/`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${name} on Steam`}
            className="flex-1 flex items-center justify-center gap-1.5
                       py-2 rounded-xl text-[0.7rem] font-display font-700 tracking-wider uppercase
                       bg-[#1b2838] border border-[#2a475e]/60 text-[#66c0f4]
                       hover:bg-[#2a3f5f] hover:border-[#66c0f4]/40
                       transition-all duration-200"
            onClick={e => e.stopPropagation()}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M11.979 0C5.678 0 .511 4.86.022 11.037l6.432 2.658c.545-.371 1.203-.59 1.912-.59.063 0 .125.004.188.006l2.861-4.142V8.91c0-2.495 2.028-4.524 4.524-4.524 2.494 0 4.524 2.031 4.524 4.527s-2.03 4.525-4.524 4.525h-.105l-4.076 2.911c0 .052.004.105.004.159 0 1.875-1.515 3.396-3.39 3.396-1.635 0-3.016-1.173-3.331-2.727L.436 15.27C1.862 20.307 6.486 24 11.979 24c6.627 0 11.999-5.373 11.999-12S18.606 0 11.979 0z"/>
            </svg>
            Steam
            <ExternalLink size={9} />
          </a>
        )}

        {/* Glow effect on hover */}
        <div
          className="flex items-center justify-center w-9 h-9 rounded-xl
                     border border-pulse-border bg-pulse-card
                     hover:border-pulse-cyan/30 hover:text-pulse-cyan
                     text-pulse-muted transition-all duration-200 flex-shrink-0"
          aria-label="More info"
        >
          <Star size={14} />
        </div>
      </div>

      {/* ── Bottom glow line — colour matches pulse score ──────── */}
      <div
        className="h-px w-full flex-shrink-0 transition-opacity duration-300"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${pulse.bar} 40%, ${pulse.bar} 60%, transparent 100%)`,
          opacity: hovered ? 0.6 : 0.2,
        }}
        aria-hidden="true"
      />
    </article>
  )
}

/* ─── Compact list-row variant (for homepage ticker etc.) ────────── */
export function TrendingRow({
  rank,
  name,
  playerCount,
  change,
  pulseScore = 0,
  isHot      = false,
}) {
  const pulse     = getPulseColor(pulseScore)
  const rankStyle = getRankStyle(rank)

  const formatNum = (n) => {
    if (!n && n !== 0) return '—'
    const num = typeof n === 'string' ? parseInt(n.replace(/,/g, ''), 10) : n
    if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`
    if (num >= 1_000)     return `${(num / 1_000).toFixed(1)}K`
    return num.toLocaleString()
  }

  return (
    <div
      className="flex items-center gap-3 px-4 py-3 rounded-xl
                 bg-pulse-card border border-pulse-border
                 hover:border-pulse-cyan/20 hover:bg-white/2
                 transition-all duration-200 group"
      role="listitem"
    >
      {/* Rank */}
      <span className={`font-display text-xs font-700 w-7 h-7 rounded-lg
                        flex items-center justify-center border flex-shrink-0 ${rankStyle}`}>
        {rank <= 3 ? ['🥇','🥈','🥉'][rank - 1] : rank}
      </span>

      {/* Hot flame */}
      {isHot
        ? <Flame size={13} className="text-pulse-pink flex-shrink-0" />
        : <div className="w-[13px] flex-shrink-0" />
      }

      {/* Name */}
      <span className="font-body text-sm font-500 text-pulse-text flex-1 truncate
                       group-hover:text-pulse-cyan transition-colors">
        {name}
      </span>

      {/* Pulse bar (compact) */}
      <div className="hidden sm:block w-20">
        <div className="pulse-bar-track">
          <div
            className="pulse-bar-fill"
            style={{ width: `${pulseScore}%`, background: pulse.bar }}
          />
        </div>
      </div>

      {/* Players */}
      <span className="font-mono text-xs text-pulse-subtext w-14 text-right flex-shrink-0">
        {formatNum(playerCount)}
      </span>

      {/* Change */}
      <span className={`font-mono text-xs font-600 w-10 text-right flex-shrink-0
        ${change?.startsWith('+') ? 'text-pulse-green' : 'text-pulse-pink'}`}>
        {change}
      </span>
    </div>
  )
}
