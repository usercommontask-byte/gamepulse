/* ═══════════════════════════════════════════════════════════════════
   app/api/releases/route.js
   Upcoming game releases via RAWG.io API (free, no auth needed)
   Calculates Hype Score from ratings, added count & metacritic
   ═══════════════════════════════════════════════════════════════════ */

import { NextResponse } from 'next/server'

/* ─── RAWG API config ────────────────────────────────────────────── */
// RAWG is free — get your key at https://rawg.io/apidocs
// Add RAWG_API_KEY to your .env.local file
const RAWG_KEY     = process.env.RAWG_API_KEY || ''
const RAWG_BASE    = 'https://api.rawg.io/api'

/* ─── Platform ID map (RAWG platform IDs) ────────────────────────── */
const RAWG_PLATFORMS = {
  4:   'PC',
  187: 'PS5',
  18:  'PS4',
  1:   'Xbox',
  186: 'Xbox',
  7:   'Switch',
  21:  'Android',
  3:   'iOS',
}

/* ─── Genre map ──────────────────────────────────────────────────── */
const GENRE_MAP = {
  'action':            'Action',
  'role-playing-games-rpg': 'RPG',
  'shooter':           'Shooter',
  'adventure':         'Adventure',
  'strategy':          'Strategy',
  'sports':            'Sports',
  'racing':            'Racing',
  'simulation':        'Simulation',
  'puzzle':            'Puzzle',
  'indie':             'Indie',
  'fighting':          'Fighting',
  'platformer':        'Platformer',
}

/* ─── Calculate Hype Score ───────────────────────────────────────── */
// Weighted formula:
//   Metacritic score     → 30%  (critic validation)
//   RAWG rating          → 25%  (community score 0–5 → normalised)
//   Added to backlogs    → 25%  (wishlist proxy)
//   Ratings count        → 20%  (engagement)
function calcHypeScore(game) {
  try {
    // Metacritic: 0–100 → 0–100 (direct)
    const metaScore   = game.metacritic
      ? Math.min(100, game.metacritic)
      : 55  // neutral default

    // RAWG rating: 0–5 → 0–100
    const ratingScore = game.rating
      ? Math.min(100, (game.rating / 5) * 100)
      : 50

    // Added count: log-normalised (100K+ = ~100, 1K = ~30)
    const added       = game.added || 0
    const addedScore  = added > 0
      ? Math.min(100, (Math.log10(added) / Math.log10(150_000)) * 100)
      : 40

    // Ratings count: log-normalised
    const ratingCount = game.ratings_count || 0
    const engageScore = ratingCount > 0
      ? Math.min(100, (Math.log10(ratingCount) / Math.log10(50_000)) * 100)
      : 35

    // Weighted average
    const raw = (metaScore * 0.30) + (ratingScore * 0.25) + (addedScore * 0.25) + (engageScore * 0.20)

    // Boost for highly anticipated (big titles have more wishlist adds)
    const boost = added > 50_000 ? 8 : added > 20_000 ? 5 : added > 5_000 ? 2 : 0

    return Math.round(Math.min(99, Math.max(10, raw + boost)))
  } catch {
    return 50
  }
}

/* ─── Map RAWG game to our schema ────────────────────────────────── */
function mapGame(game) {
  // Platforms
  const platforms = [
    ...new Set(
      (game.platforms || [])
        .map(p => RAWG_PLATFORMS[p.platform?.id])
        .filter(Boolean)
    ),
  ]

  // Genre
  const primaryGenre = game.genres?.[0]?.slug
  const genre        = GENRE_MAP[primaryGenre] || game.genres?.[0]?.name || ''

  // Tags
  const tags = (game.tags || [])
    .slice(0, 4)
    .map(t => t.name)
    .filter(t => t.length < 20)

  // Cover image
  const coverImage = game.background_image || ''

  // Release date
  const releaseDate = game.released || 'TBA'

  // Hype score
  const hypeScore = calcHypeScore(game)

  return {
    id:          String(game.id),
    title:       game.name,
    developer:   game.developers?.[0]?.name || '',
    publisher:   game.publishers?.[0]?.name || '',
    releaseDate,
    platforms,
    genre,
    tags,
    hypeScore,
    description: game.description_raw?.slice(0, 200) || '',
    coverImage,
    metacritic:  game.metacritic || null,
    rating:      game.rating || null,
    trailerUrl:  '',
    steamUrl:    game.stores?.find(s => s.store?.slug === 'steam')
      ? `https://store.steampowered.com/app/${game.stores.find(s => s.store.slug === 'steam').url_en?.match(/\d+/)?.[0]}/`
      : '',
    isFeatured:  hypeScore >= 90,
    rawgSlug:    game.slug,
    rawgUrl:     `https://rawg.io/games/${game.slug}`,
  }
}

/* ─── Fetch upcoming games from RAWG ─────────────────────────────── */
async function fetchRawgUpcoming(page = 1, pageSize = 20) {
  const today    = new Date()
  const sixMonths = new Date(today)
  sixMonths.setMonth(sixMonths.getMonth() + 6)

  const dateFrom = today.toISOString().split('T')[0]
  const dateTo   = sixMonths.toISOString().split('T')[0]

  const params = new URLSearchParams({
    key:       RAWG_KEY,
    dates:     `${dateFrom},${dateTo}`,
    ordering:  '-added',          // most wishlisted first
    page_size: String(pageSize),
    page:      String(page),
  })

  const url = `${RAWG_BASE}/games?${params}`
  const res = await fetch(url, {
    next:    { revalidate: 3600 }, // cache 1 hour (releases don't change often)
    headers: { 'User-Agent': 'GamePulse/1.0 (gamepulse.online)' },
  })

  if (!res.ok) throw new Error(`RAWG API error: ${res.status}`)
  return res.json()
}

/* ─── Fetch recent high-profile releases (last 30 days) ──────────── */
async function fetchRawgRecent() {
  const today   = new Date()
  const month   = new Date(today)
  month.setDate(month.getDate() - 30)

  const params = new URLSearchParams({
    key:       RAWG_KEY,
    dates:     `${month.toISOString().split('T')[0]},${today.toISOString().split('T')[0]}`,
    ordering:  '-metacritic',
    page_size: '10',
  })

  const res = await fetch(`${RAWG_BASE}/games?${params}`, {
    next:    { revalidate: 3600 },
    headers: { 'User-Agent': 'GamePulse/1.0 (gamepulse.online)' },
  })

  if (!res.ok) return { results: [] }
  return res.json()
}

/* ─── Static fallback (used when RAWG API key not set) ───────────── */
const STATIC_RELEASES = [
  {
    id: 'doom-dark-ages', title: 'DOOM: The Dark Ages',
    developer: 'id Software', publisher: 'Bethesda Softworks',
    releaseDate: '2025-05-15', platforms: ['PC', 'PS5', 'Xbox'],
    genre: 'FPS', tags: ['Action', 'Shooter', 'Single-player'],
    hypeScore: 94, description: 'The prequel to DOOM 2016 — brutal medieval combat.',
    coverImage: '', steamUrl: 'https://store.steampowered.com/app/2422450/',
    trailerUrl: '', isFeatured: true,
  },
  {
    id: 'gta-6', title: 'Grand Theft Auto VI',
    developer: 'Rockstar Games', publisher: 'Rockstar Games',
    releaseDate: '2025-05-26', platforms: ['PS5', 'Xbox'],
    genre: 'Action', tags: ['Open World', 'Crime'],
    hypeScore: 99, description: 'Return to Vice City — dual protagonists, massive open world.',
    coverImage: '', steamUrl: '', trailerUrl: '', isFeatured: true,
  },
  {
    id: 'death-stranding-2', title: 'Death Stranding 2',
    developer: 'Kojima Productions', publisher: 'Sony Interactive Entertainment',
    releaseDate: '2025-06-05', platforms: ['PS5'],
    genre: 'Action', tags: ['Adventure', 'Story-rich'],
    hypeScore: 91, description: 'Hideo Kojima returns with a new post-apocalyptic journey.',
    coverImage: '', steamUrl: '', trailerUrl: '', isFeatured: false,
  },
  {
    id: 'fable', title: 'Fable',
    developer: 'Playground Games', publisher: 'Xbox Game Studios',
    releaseDate: '2025-07-20', platforms: ['PC', 'Xbox'],
    genre: 'RPG', tags: ['Fantasy', 'Open World'],
    hypeScore: 88, description: 'A reimagining of the beloved RPG franchise. Return to Albion.',
    coverImage: '', steamUrl: '', trailerUrl: '', isFeatured: false,
  },
  {
    id: 'ghost-of-yotei', title: 'Ghost of Yōtei',
    developer: 'Sucker Punch Productions', publisher: 'Sony Interactive Entertainment',
    releaseDate: '2025-10-02', platforms: ['PS5'],
    genre: 'Action', tags: ['Open World', 'Stealth', 'Historical'],
    hypeScore: 93, description: 'Set in Hokkaido, 1603 — a new samurai epic.',
    coverImage: '', steamUrl: '', trailerUrl: '', isFeatured: false,
  },
  {
    id: 'monster-hunter-wilds', title: 'Monster Hunter Wilds',
    developer: 'Capcom', publisher: 'Capcom',
    releaseDate: '2025-02-28', platforms: ['PC', 'PS5', 'Xbox'],
    genre: 'Action RPG', tags: ['Co-op', 'Hunting'],
    hypeScore: 96, description: 'The next evolution of Monster Hunter — dynamic open world.',
    coverImage: '', steamUrl: 'https://store.steampowered.com/app/2246340/',
    trailerUrl: '', isFeatured: true,
  },
  {
    id: 'silksong', title: 'Hollow Knight: Silksong',
    developer: 'Team Cherry', publisher: 'Team Cherry',
    releaseDate: 'TBA', platforms: ['PC', 'Switch'],
    genre: 'Metroidvania', tags: ['Indie', 'Platformer'],
    hypeScore: 92, description: 'Hornet embarks on her own journey in a vast new kingdom.',
    coverImage: '', steamUrl: 'https://store.steampowered.com/app/1030300/',
    trailerUrl: '', isFeatured: false,
  },
  {
    id: 'borderlands-4', title: 'Borderlands 4',
    developer: 'Gearbox Software', publisher: '2K Games',
    releaseDate: '2025-09-12', platforms: ['PC', 'PS5', 'Xbox'],
    genre: 'Shooter', tags: ['Looter Shooter', 'Co-op'],
    hypeScore: 79, description: 'More loot, more mayhem — new planet and Vault Hunters.',
    coverImage: '', steamUrl: 'https://store.steampowered.com/app/2328561/',
    trailerUrl: '', isFeatured: false,
  },
]

/* ─── GET handler ────────────────────────────────────────────────── */
export async function GET(request) {
  const { searchParams } = new URL(request.url)
  const page     = parseInt(searchParams.get('page')  || '1')
  const pageSize = parseInt(searchParams.get('limit') || '20')
  const type     = searchParams.get('type') || 'upcoming'  // upcoming | recent | all

  /* ── No API key — serve static fallback ── */
  if (!RAWG_KEY) {
    console.info('[API /releases] No RAWG_API_KEY set — serving static fallback data')
    return NextResponse.json(
      {
        releases: STATIC_RELEASES,
        meta: {
          count:    STATIC_RELEASES.length,
          source:   'static',
          note:     'Add RAWG_API_KEY to .env.local for live data. Get free key at rawg.io/apidocs',
          page:     1,
          pageSize: STATIC_RELEASES.length,
        },
      },
      {
        status: 200,
        headers: {
          'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=600',
          'Content-Type':  'application/json',
        },
      }
    )
  }

  try {
    /* ── Fetch upcoming + recent in parallel ── */
    const [upcomingData, recentData] = await Promise.allSettled([
      type !== 'recent' ? fetchRawgUpcoming(page, pageSize) : Promise.resolve({ results: [] }),
      type !== 'upcoming' ? fetchRawgRecent() : Promise.resolve({ results: [] }),
    ])

    const upcoming = upcomingData.status === 'fulfilled' ? upcomingData.value.results || [] : []
    const recent   = recentData.status   === 'fulfilled' ? recentData.value.results   || [] : []

    /* ── Combine + deduplicate ── */
    const combined = [...recent, ...upcoming]
    const seen     = new Set()
    const unique   = combined.filter(g => {
      if (seen.has(g.id)) return false
      seen.add(g.id)
      return true
    })

    /* ── Map to our schema ── */
    const releases = unique
      .map(mapGame)
      .filter(g => g.title)
      .sort((a, b) => {
        // TBA goes last, then by date asc
        if (a.releaseDate === 'TBA') return 1
        if (b.releaseDate === 'TBA') return -1
        return new Date(a.releaseDate) - new Date(b.releaseDate)
      })

    return NextResponse.json(
      {
        releases,
        meta: {
          count:     releases.length,
          source:    'RAWG API',
          updatedAt: new Date().toISOString(),
          page,
          pageSize,
          hasMore:   upcomingData.value?.next != null,
        },
      },
      {
        status: 200,
        headers: {
          'Cache-Control':                'public, s-maxage=3600, stale-while-revalidate=600',
          'Content-Type':                 'application/json',
          'Access-Control-Allow-Origin':  '*',
        },
      }
    )
  } catch (error) {
    console.error('[API /releases] Error:', error.message)

    /* ── Serve static fallback on error ── */
    return NextResponse.json(
      {
        releases: STATIC_RELEASES,
        meta: {
          count:  STATIC_RELEASES.length,
          source: 'static-fallback',
          error:  'Live API unavailable',
        },
      },
      { status: 200 }  // 200 so frontend still renders
    )
  }
}

/* ─── OPTIONS — CORS preflight ───────────────────────────────────── */
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin':  '*',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  })
}
