/* ═══════════════════════════════════════════════════════════════════
   lib/utils.js
   Shared utility functions used across the GamePulse project
   ═══════════════════════════════════════════════════════════════════ */

/* ─── Number Formatting ──────────────────────────────────────────── */

/**
 * Format large numbers to compact form
 * 1218432 → "1.2M"  |  48320 → "48.3K"  |  999 → "999"
 */
export function formatNumber(n) {
  if (n === null || n === undefined) return '—'
  const num = typeof n === 'string' ? parseInt(n.replace(/,/g, ''), 10) : n
  if (isNaN(num)) return '—'
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`
  if (num >= 1_000)     return `${(num / 1_000).toFixed(1)}K`
  return num.toLocaleString()
}

/**
 * Format player count with unit
 * 1218432 → "1.2M players"
 */
export function formatPlayers(n) {
  return `${formatNumber(n)} players`
}

/**
 * Format uptime percentage
 * 99.987 → "99.99%"  |  97.5 → "97.50%"
 */
export function formatUptime(pct) {
  if (pct === null || pct === undefined) return '—'
  return `${Number(pct).toFixed(2)}%`
}

/**
 * Format change percentage string with sign
 * 8.3 → "+8.3%"  |  -2 → "-2%"
 */
export function formatChange(value) {
  if (value === null || value === undefined) return '—'
  const num = typeof value === 'string' ? parseFloat(value) : value
  if (isNaN(num)) return value  // already formatted string like "+8%"
  return num >= 0 ? `+${num.toFixed(1)}%` : `${num.toFixed(1)}%`
}

/* ─── Date & Time Utilities ──────────────────────────────────────── */

/**
 * Format a date string for display
 * "2025-05-15" → "May 15, 2025"
 */
export function formatDate(dateStr, options = {}) {
  if (!dateStr || dateStr === 'TBA') return 'TBA'
  try {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'long',
      day:   'numeric',
      year:  'numeric',
      ...options,
    })
  } catch {
    return dateStr
  }
}

/**
 * Format date in short form
 * "2025-05-15" → "May 15"
 */
export function formatDateShort(dateStr) {
  return formatDate(dateStr, { month: 'short', day: 'numeric', year: undefined })
}

/**
 * Get days until a release date
 * Returns negative number if already released
 */
export function getDaysUntil(dateStr) {
  if (!dateStr || dateStr === 'TBA') return null
  try {
    const diff = new Date(dateStr) - new Date()
    return Math.ceil(diff / (1000 * 60 * 60 * 24))
  } catch {
    return null
  }
}

/**
 * Get human-readable relative time
 * "Just now" | "2 mins ago" | "3 hours ago" | "Yesterday"
 */
export function timeAgo(dateOrMs) {
  try {
    const diff  = Date.now() - new Date(dateOrMs).getTime()
    const secs  = Math.floor(diff / 1000)
    const mins  = Math.floor(secs  / 60)
    const hours = Math.floor(mins  / 60)
    const days  = Math.floor(hours / 24)

    if (secs  < 10)  return 'Just now'
    if (secs  < 60)  return `${secs}s ago`
    if (mins  < 60)  return `${mins} min${mins !== 1 ? 's' : ''} ago`
    if (hours < 24)  return `${hours} hour${hours !== 1 ? 's' : ''} ago`
    if (days  < 7)   return days === 1 ? 'Yesterday' : `${days} days ago`
    return formatDate(dateOrMs, { month: 'short', day: 'numeric' })
  } catch {
    return '—'
  }
}

/**
 * Format a clock time (HH:MM:SS)
 */
export function formatClock(date = new Date()) {
  return new Date(date).toLocaleTimeString('en-US', {
    hour:   '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  })
}

/* ─── Pulse Score & Hype Calculations ───────────────────────────── */

/**
 * Get colour config for a Pulse Score value
 */
export function getPulseColor(score) {
  if (score >= 85) return { text: 'text-pulse-cyan',   bar: '#00E5FF', label: 'Blazing'     }
  if (score >= 65) return { text: 'text-pulse-purple', bar: '#A855F7', label: 'Hot'         }
  if (score >= 45) return { text: 'text-pulse-yellow', bar: '#FFD600', label: 'Rising'      }
  return                  { text: 'text-pulse-pink',   bar: '#FF2D6B', label: 'Fading'      }
}

/**
 * Get colour config for a Hype Score value
 */
export function getHypeColor(score) {
  if (score >= 90) return { text: 'text-pulse-pink',    bar: '#FF2D6B', label: 'Mega Hype',   badge: 'badge-pink'   }
  if (score >= 75) return { text: 'text-pulse-cyan',    bar: '#00E5FF', label: 'High Hype',   badge: 'badge-cyan'   }
  if (score >= 55) return { text: 'text-pulse-yellow',  bar: '#FFD600', label: 'Anticipated', badge: 'badge-yellow' }
  return                  { text: 'text-pulse-subtext', bar: '#4A4A6A', label: 'On Radar',    badge: 'badge-muted'  }
}

/**
 * Get server status config
 */
export function getStatusConfig(status) {
  const configs = {
    online:      { label: 'Online',      color: 'text-pulse-green',  dot: 'status-online-dot',   bg: 'bg-pulse-green/10'  },
    warning:     { label: 'Degraded',    color: 'text-pulse-yellow', dot: 'status-warning-dot',  bg: 'bg-pulse-yellow/10' },
    offline:     { label: 'Offline',     color: 'text-pulse-pink',   dot: 'status-offline-dot',  bg: 'bg-pulse-pink/10'   },
    maintenance: { label: 'Maintenance', color: 'text-pulse-purple', dot: 'status-warning-dot',  bg: 'bg-pulse-purple/10' },
  }
  return configs[status] ?? configs.online
}

/* ─── String Utilities ───────────────────────────────────────────── */

/**
 * Truncate a string to a max length with ellipsis
 */
export function truncate(str, maxLength = 100) {
  if (!str) return ''
  return str.length > maxLength ? `${str.slice(0, maxLength - 3)}...` : str
}

/**
 * Slugify a string
 * "Counter-Strike 2" → "counter-strike-2"
 */
export function slugify(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim()
}

/**
 * Capitalise first letter of each word
 */
export function titleCase(str) {
  if (!str) return ''
  return str.replace(/\b\w/g, l => l.toUpperCase())
}

/* ─── URL & Steam Utilities ──────────────────────────────────────── */

/**
 * Build Steam store URL from app ID
 */
export function steamUrl(appId) {
  return `https://store.steampowered.com/app/${appId}/`
}

/**
 * Build Steam header image URL
 */
export function steamHeaderImg(appId) {
  return `https://cdn.cloudflare.steamstatic.com/steam/apps/${appId}/header.jpg`
}

/**
 * Build Steam capsule image URL
 */
export function steamCapsuleImg(appId) {
  return `https://cdn.cloudflare.steamstatic.com/steam/apps/${appId}/capsule_231x87.jpg`
}

/* ─── Array Utilities ────────────────────────────────────────────── */

/**
 * Sort array by key descending
 */
export function sortByDesc(arr, key) {
  return [...arr].sort((a, b) => (b[key] ?? 0) - (a[key] ?? 0))
}

/**
 * Sort array by key ascending
 */
export function sortByAsc(arr, key) {
  return [...arr].sort((a, b) => (a[key] ?? 0) - (b[key] ?? 0))
}

/**
 * Group array of objects by a key
 * groupBy(games, 'genre') → { FPS: [...], RPG: [...] }
 */
export function groupBy(arr, key) {
  return arr.reduce((groups, item) => {
    const group = item[key] ?? 'Other'
    if (!groups[group]) groups[group] = []
    groups[group].push(item)
    return groups
  }, {})
}

/**
 * Remove duplicates from array by key
 */
export function uniqueBy(arr, key) {
  const seen = new Set()
  return arr.filter(item => {
    const val = item[key]
    if (seen.has(val)) return false
    seen.add(val)
    return true
  })
}

/* ─── Class Name Utility (like clsx) ────────────────────────────── */

/**
 * Merge class names, filtering falsy values
 * cn('base', isActive && 'active', undefined) → "base active"
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(' ')
}

/* ─── Ping Colour ────────────────────────────────────────────────── */

/**
 * Get text colour class for a ping value
 * "18ms" → "text-pulse-green"
 */
export function pingColor(pingStr) {
  if (!pingStr || pingStr === 'timeout') return 'text-pulse-pink'
  const ms = parseInt(pingStr)
  if (isNaN(ms)) return 'text-pulse-muted'
  if (ms < 50)   return 'text-pulse-green'
  if (ms < 150)  return 'text-pulse-yellow'
  return 'text-pulse-pink'
}

/* ─── Local Storage (safe — SSR compatible) ──────────────────────── */

/**
 * Safe localStorage.getItem (won't throw on SSR)
 */
export function getStorage(key, fallback = null) {
  if (typeof window === 'undefined') return fallback
  try {
    const val = localStorage.getItem(key)
    return val ? JSON.parse(val) : fallback
  } catch {
    return fallback
  }
}

/**
 * Safe localStorage.setItem (won't throw on SSR)
 */
export function setStorage(key, value) {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Storage full or unavailable — fail silently
  }
}

/* ─── SEO Helpers ────────────────────────────────────────────────── */

/**
 * Build page metadata object for Next.js
 */
export function buildMetadata({ title, description, path, image }) {
  const base = 'https://gamepulse.online'
  const url  = `${base}${path}`
  return {
    title,
    description,
    alternates:  { canonical: url },
    openGraph:   {
      title, description, url,
      images: [{ url: image || `${base}/og-image.png`, width: 1200, height: 630 }],
    },
    twitter: {
      card:  'summary_large_image',
      title, description,
      images: [image || `${base}/og-image.png`],
    },
  }
}
