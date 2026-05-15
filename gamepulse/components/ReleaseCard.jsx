'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import {
  CalendarDays, Clock, Star, StarOff,
  Monitor, Gamepad2, Smartphone, ExternalLink,
  Flame, ChevronRight, Trophy, Zap,
} from 'lucide-react'

/* ─── Platform icon map ──────────────────────────────────────────── */
const PLATFORM_ICONS = {
  PC:          { icon: Monitor,   color: 'text-pulse-cyan',   label: 'PC'           },
  PlayStation: { icon: Gamepad2,  color: 'text-[#003791]',    label: 'PlayStation'  },
  PS5:         { icon: Gamepad2,  color: 'text-[#00439C]',    label: 'PS5'          },
  PS4:         { icon: Gamepad2,  color: 'text-[#003087]',    label: 'PS4'          },
  Xbox:        { icon: Gamepad2,  color: 'text-[#107C10]',    label: 'Xbox'         },
  Switch:      { icon: Gamepad2,  color: 'text-[#E60012]',    label: 'Switch'       },
  Mobile:      { icon: Smartphone,color: 'text-pulse-subtext',label: 'Mobile'       },
}

/* ─── Hype colour thresholds ─────────────────────────────────────── */
function getHypeStyle(score) {
  if (score >= 90) return { color: 'text-pulse-pink',   bar: '#FF2D6B', label: 'Mega Hype',  badge: 'badge-pink'   }
  if (score >= 75) return { color: 'text-pulse-cyan',   bar: '#00E5FF', label: 'High Hype',  badge: 'badge-cyan'   }
  if (score >= 55) return { color: 'text-pulse-yellow', bar: '#FFD600', label: 'Anticipated',badge: 'badge-yellow' }
  return                  { color: 'text-pulse-subtext',bar: '#4A4A6A', label: 'On Radar',   badge: 'badge-muted'  }
}

/* ─── Release status ─────────────────────────────────────────────── */
function getReleaseStatus(dateStr) {
  if (!dateStr || dateStr === 'TBA') return { label: 'TBA', type: 'tba', daysLeft: null }
  const releaseDate = new Date(dateStr)
  const now         = new Date()
  const diffMs      = releaseDate - now
  const diffDays    = Math.ceil(diffMs / (1000 * 60 * 60 * 24))

  if (diffDays < 0)   return { label: 'Out Now!',     type: 'released', daysLeft: diffDays }
  if (diffDays === 0) return { label: 'Today!',        type: 'today',    daysLeft: 0        }
  if (diffDays <= 7)  return { label: `${diffDays}d`,  type: 'soon',     daysLeft: diffDays }
  if (diffDays <= 30) return { label: `${diffDays}d`,  type: 'upcoming', daysLeft: diffDays }
  return                     { label: `${diffDays}d`,  type: 'future',   daysLeft: diffDays }
}

/* ─── Countdown timer ────────────────────────────────────────────── */
function Countdown({ dateStr }) {
  const [timeLeft, setTimeLeft] = useState({ d: 0, h: 0, m: 0, s: 0 })

  useEffect(() => {
    const calc = () => {
      const diff = new Date(dateStr) - new Date()
      if (diff <= 0) return setTimeLeft({ d: 0, h: 0, m: 0, s: 0 })
      setTimeLeft({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff % 86400000) / 3600000),
        m: Math.floor((diff % 3600000)  / 60000),
        s: Math.floor((diff % 60000)    / 1000),
      })
    }
    calc()
    const id = setInterval(calc, 1000)
    return () => clearInterval(id)
  }, [dateStr])

  const pads = n => String(n).padStart(2, '0')

  return (
    <div className="flex items-center gap-1" aria-label={`Time until release: ${timeLeft.d} days ${timeLeft.h} hours`}>
      {[
        { v: timeLeft.d, l: 'd' },
        { v: timeLeft.h, l: 'h' },
        { v: timeLeft.m, l: 'm' },
        { v: timeLeft.s, l: 's' },
      ].map(({ v, l }, i) => (
        <span key={l} className="flex items-baseline gap-px">
          {i > 0 && <span className="font-mono text-[0.6rem] text-pulse-border mx-0.5">:</span>}
          <span className="font-mono text-xs font-700 text-pulse-cyan">{pads(v)}</span>
          <span className="font-mono text-[0.55rem] text-pulse-muted">{l}</span>
        </span>
      ))}
    </div>
  )
}

/* ─── Skeleton ───────────────────────────────────────────────────── */
export function ReleaseCardSkeleton() {
  return (
    <div className="card p-0 overflow-hidden animate-pulse">
      <div className="skeleton h-40 w-full rounded-none" />
      <div className="p-4 flex flex-col gap-3">
        <div className="flex gap-2">
          <div className="skeleton h-5 w-16 rounded-full" />
          <div className="skeleton h-5 w-12 rounded-full" />
        </div>
        <div className="skeleton h-4 w-3/4 rounded" />
        <div className="skeleton h-2 w-full rounded" />
        <div className="flex gap-3">
          <div className="skeleton h-3 w-20 rounded" />
          <div className="skeleton h-3 w-24 rounded" />
        </div>
      </div>
    </div>
  )
}

/* ─── Main ReleaseCard ───────────────────────────────────────────── */
export default function ReleaseCard({
  title,
  developer      = '',
  publisher      = '',
  releaseDate    = 'TBA',
  platforms      = [],
  genre          = '',
  tags           = [],
  hypeScore      = 50,
  description    = '',
  coverImage     = '',
  trailerUrl     = '',
  steamUrl       = '',
  isFeatured     = false,
  isWishlisted: initialWishlisted = false,
}) {
  const [wishlisted, setWishlisted] = useState(initialWishlisted)
  const [hovered,    setHovered]    = useState(false)
  const [imgError,   setImgError]   = useState(false)

  const hype   = getHypeStyle(hypeScore)
  const status = getReleaseStatus(releaseDate)

  /* Format date for display */
  const displayDate = releaseDate && releaseDate !== 'TBA'
    ? new Date(releaseDate).toLocaleDateString('en-US', {
        month: 'long', day: 'numeric', year: 'numeric',
      })
    : 'TBA'

  /* Status badge style */
  const statusStyle = {
    released: 'bg-pulse-green/15  border-pulse-green/30  text-pulse-green',
    today:    'bg-pulse-pink/15   border-pulse-pink/30   text-pulse-pink  animate-pulse',
    soon:     'bg-pulse-cyan/15   border-pulse-cyan/30   text-pulse-cyan',
    upcoming: 'bg-pulse-purple/15 border-pulse-purple/30 text-pulse-purple',
    future:   'bg-pulse-card      border-pulse-border    text-pulse-muted',
    tba:      'bg-pulse-card      border-pulse-border    text-pulse-muted',
  }[status.type]

  return (
    <article
      aria-label={`${title} — releasing ${displayDate}`}
      className={`
        card p-0 overflow-hidden flex flex-col
        transition-all duration-300
        ${hovered ? '-translate-y-1 shadow-card-hover' : 'shadow-card'}
        ${isFeatured ? 'border-glow-cyan' : ''}
      `}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* ── Cover image ───────────────────────────────────────── */}
      <div className="relative h-40 overflow-hidden bg-pulse-border flex-shrink-0">
        {coverImage && !imgError ? (
          <Image
            src={coverImage}
            alt={`${title} cover art`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className={`object-cover transition-transform duration-500 ${hovered ? 'scale-105' : 'scale-100'}`}
            onError={() => setImgError(true)}
          />
        ) : (
          /* Gradient placeholder */
          <div
            className="w-full h-full flex flex-col items-center justify-center gap-2"
            style={{
              background: `linear-gradient(135deg, ${hype.bar}22 0%, #0D0D1A 100%)`,
            }}
          >
            <CalendarDays size={28} className={hype.color} />
            <span className="font-display text-xs font-700 text-pulse-muted uppercase tracking-wider">
              {genre || 'Coming Soon'}
            </span>
          </div>
        )}

        {/* Overlay gradient */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'linear-gradient(to top, rgba(13,13,26,0.95) 0%, transparent 55%)' }}
          aria-hidden="true"
        />

        {/* Top-left: Hype badge */}
        {hypeScore >= 75 && (
          <div className="absolute top-2 left-2 flex items-center gap-1
                          px-2 py-0.5 rounded-md backdrop-blur-sm
                          bg-pulse-pink/20 border border-pulse-pink/40">
            <Flame size={10} className="text-pulse-pink" />
            <span className="font-mono text-[0.58rem] font-700 tracking-wider text-pulse-pink uppercase">
              {hype.label}
            </span>
          </div>
        )}

        {/* Top-right: Wishlist button */}
        <button
          onClick={(e) => { e.stopPropagation(); setWishlisted(prev => !prev) }}
          aria-label={wishlisted ? `Remove ${title} from wishlist` : `Add ${title} to wishlist`}
          aria-pressed={wishlisted}
          className={`absolute top-2 right-2 w-8 h-8 rounded-lg flex items-center justify-center
                      backdrop-blur-sm border transition-all duration-200
                      ${wishlisted
                        ? 'bg-pulse-yellow/20 border-pulse-yellow/50 text-pulse-yellow'
                        : 'bg-[#050508]/70 border-pulse-border/60 text-pulse-muted hover:text-pulse-yellow'
                      }`}
        >
          {wishlisted
            ? <Star     size={14} fill="currentColor" />
            : <StarOff  size={14} />
          }
        </button>

        {/* Bottom-left: Release countdown / status */}
        <div className="absolute bottom-2 left-2">
          {status.type === 'released' ? (
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg
                            bg-pulse-green/20 border border-pulse-green/40 backdrop-blur-sm">
              <Trophy size={10} className="text-pulse-green" />
              <span className="font-mono text-[0.65rem] font-700 text-pulse-green">Out Now!</span>
            </div>
          ) : status.type === 'today' ? (
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg
                            bg-pulse-pink/20 border border-pulse-pink/40 backdrop-blur-sm animate-pulse">
              <Zap size={10} className="text-pulse-pink" />
              <span className="font-mono text-[0.65rem] font-700 text-pulse-pink">Releases Today!</span>
            </div>
          ) : status.type !== 'tba' && status.daysLeft <= 30 ? (
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg
                            bg-[#050508]/80 border border-pulse-border/60 backdrop-blur-sm">
              <Clock size={9} className="text-pulse-muted" />
              <Countdown dateStr={releaseDate} />
            </div>
          ) : null}
        </div>

        {/* Bottom-right: Days left badge */}
        {status.daysLeft > 30 && status.type !== 'tba' && (
          <div className={`absolute bottom-2 right-2 px-2 py-0.5 rounded-md
                           backdrop-blur-sm border font-mono text-[0.62rem] font-700 ${statusStyle}`}>
            {status.label}
          </div>
        )}
      </div>

      {/* ── Card body ─────────────────────────────────────────── */}
      <div className="p-4 flex flex-col gap-3 flex-1">

        {/* Genre + platform tags */}
        <div className="flex items-center gap-1.5 flex-wrap">
          {genre && (
            <span className="badge badge-muted">{genre}</span>
          )}
          {/* Platform icons */}
          <div className="flex items-center gap-1 ml-auto">
            {platforms.slice(0, 4).map((p) => {
              const cfg = PLATFORM_ICONS[p]
              if (!cfg) return null
              const Icon = cfg.icon
              return (
                <div
                  key={p}
                  title={cfg.label}
                  className="w-5 h-5 flex items-center justify-center"
                  aria-label={cfg.label}
                >
                  <Icon size={13} className={cfg.color} />
                </div>
              )
            })}
          </div>
        </div>

        {/* Title */}
        <h3 className="font-display text-sm font-800 text-pulse-text leading-snug line-clamp-2">
          {title}
        </h3>

        {/* Developer */}
        {developer && (
          <p className="font-body text-[0.7rem] text-pulse-muted -mt-1">
            by {developer}{publisher && publisher !== developer && ` · ${publisher}`}
          </p>
        )}

        {/* Description */}
        {description && (
          <p className="font-body text-xs text-pulse-subtext leading-relaxed truncate-2">
            {description}
          </p>
        )}

        {/* ── Hype score bar ────────────────────────────────── */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <span className="font-mono text-[0.6rem] tracking-wider text-pulse-muted uppercase">
              Hype Score
            </span>
            <div className="flex items-center gap-1.5">
              <span className={`badge ${hype.badge} text-[0.58rem]`}>{hype.label}</span>
              <span className={`font-mono text-xs font-700 ${hype.color}`}>{hypeScore}</span>
            </div>
          </div>
          <div className="pulse-bar-track">
            <div
              className="pulse-bar-fill"
              style={{
                width:      `${hypeScore}%`,
                background: `linear-gradient(90deg, ${hype.bar}88, ${hype.bar})`,
              }}
              role="meter"
              aria-valuenow={hypeScore}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`Hype Score: ${hypeScore} out of 100`}
            />
          </div>
        </div>

        {/* Release date */}
        <div className="flex items-center gap-2 pt-1">
          <div className={`flex items-center gap-1.5 px-2 py-1 rounded-lg border flex-1 ${statusStyle}`}>
            <CalendarDays size={11} />
            <span className="font-mono text-[0.65rem] font-600">
              {displayDate}
            </span>
          </div>
          {status.daysLeft !== null && status.daysLeft > 0 && (
            <span className="font-mono text-[0.62rem] text-pulse-muted flex-shrink-0">
              {status.daysLeft}d left
            </span>
          )}
        </div>
      </div>

      {/* ── Footer actions ────────────────────────────────────── */}
      <div className="px-4 pb-4 flex items-center gap-2">
        {steamUrl && (
          <a
            href={steamUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${title} on Steam`}
            onClick={e => e.stopPropagation()}
            className="flex-1 flex items-center justify-center gap-1.5
                       py-2 rounded-xl text-[0.7rem] font-display font-700 tracking-wider uppercase
                       bg-[#1b2838] border border-[#2a475e]/60 text-[#66c0f4]
                       hover:bg-[#2a3f5f] hover:border-[#66c0f4]/40
                       transition-all duration-200"
          >
            <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M11.979 0C5.678 0 .511 4.86.022 11.037l6.432 2.658c.545-.371 1.203-.59 1.912-.59.063 0 .125.004.188.006l2.861-4.142V8.91c0-2.495 2.028-4.524 4.524-4.524 2.494 0 4.524 2.031 4.524 4.527s-2.03 4.525-4.524 4.525h-.105l-4.076 2.911c0 .052.004.105.004.159 0 1.875-1.515 3.396-3.39 3.396-1.635 0-3.016-1.173-3.331-2.727L.436 15.27C1.862 20.307 6.486 24 11.979 24c6.627 0 11.999-5.373 11.999-12S18.606 0 11.979 0z"/>
            </svg>
            Wishlist
          </a>
        )}
        {trailerUrl && (
          <a
            href={trailerUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Watch ${title} trailer`}
            onClick={e => e.stopPropagation()}
            className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl
                       text-[0.7rem] font-display font-700 tracking-wider uppercase
                       bg-pulse-card border border-pulse-border text-pulse-subtext
                       hover:border-pulse-cyan/30 hover:text-pulse-cyan
                       transition-all duration-200 flex-shrink-0"
          >
            ▶ Trailer
          </a>
        )}
        {!steamUrl && !trailerUrl && (
          <button
            onClick={() => setWishlisted(prev => !prev)}
            className={`flex-1 flex items-center justify-center gap-1.5
                        py-2 rounded-xl text-[0.7rem] font-display font-700 tracking-wider uppercase
                        border transition-all duration-200
                        ${wishlisted
                          ? 'bg-pulse-yellow/10 border-pulse-yellow/30 text-pulse-yellow'
                          : 'bg-pulse-card border-pulse-border text-pulse-subtext hover:border-pulse-yellow/30 hover:text-pulse-yellow'
                        }`}
          >
            {wishlisted
              ? <><Star size={12} fill="currentColor" /> Wishlisted</>
              : <><StarOff size={12} /> Add to Wishlist</>
            }
          </button>
        )}
      </div>

      {/* Bottom glow line — matches hype */}
      <div
        className="h-px flex-shrink-0 transition-opacity duration-300"
        style={{
          background: `linear-gradient(90deg, transparent, ${hype.bar}, transparent)`,
          opacity: hovered ? 0.6 : 0.2,
        }}
        aria-hidden="true"
      />
    </article>
  )
}

/* ─── Compact row variant ────────────────────────────────────────── */
export function ReleaseRow({
  title,
  releaseDate,
  genre,
  platforms = [],
  hypeScore = 50,
  isFeatured = false,
}) {
  const hype   = getHypeStyle(hypeScore)
  const status = getReleaseStatus(releaseDate)

  const displayDate = releaseDate && releaseDate !== 'TBA'
    ? new Date(releaseDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    : 'TBA'

  const statusStyle = {
    released: 'text-pulse-green',
    today:    'text-pulse-pink',
    soon:     'text-pulse-cyan',
    upcoming: 'text-pulse-purple',
    future:   'text-pulse-subtext',
    tba:      'text-pulse-muted',
  }[status.type]

  return (
    <div
      className={`flex items-center gap-3 px-4 py-3 rounded-xl
                  bg-pulse-card border transition-all duration-200 group
                  ${isFeatured
                    ? 'border-pulse-cyan/25 hover:border-pulse-cyan/40'
                    : 'border-pulse-border hover:border-pulse-cyan/15'
                  }`}
      role="listitem"
      aria-label={`${title} releases ${displayDate}`}
    >
      {/* Hype bar (thin vertical) */}
      <div
        className="w-1 h-8 rounded-full flex-shrink-0"
        style={{ background: hype.bar, opacity: 0.7 }}
        aria-hidden="true"
      />

      {/* Title + genre */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          {hypeScore >= 90 && <Flame size={11} className="text-pulse-pink flex-shrink-0" />}
          <span className="font-body text-sm font-600 text-pulse-text truncate
                           group-hover:text-pulse-cyan transition-colors">
            {title}
          </span>
        </div>
        {genre && (
          <span className="font-mono text-[0.62rem] text-pulse-muted">{genre}</span>
        )}
      </div>

      {/* Platforms */}
      <div className="hidden sm:flex items-center gap-1 flex-shrink-0">
        {platforms.slice(0, 3).map(p => {
          const cfg = PLATFORM_ICONS[p]
          if (!cfg) return null
          const Icon = cfg.icon
          return <Icon key={p} size={12} className={cfg.color} aria-label={cfg.label} />
        })}
      </div>

      {/* Hype score */}
      <span className={`font-mono text-xs font-700 flex-shrink-0 ${hype.color}`}>
        {hypeScore}
      </span>

      {/* Date */}
      <span className={`font-mono text-xs flex-shrink-0 ${statusStyle} w-28 text-right`}>
        {displayDate}
      </span>

      <ChevronRight size={13} className="text-pulse-muted flex-shrink-0" />
    </div>
  )
}
