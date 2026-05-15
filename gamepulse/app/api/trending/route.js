/* ═══════════════════════════════════════════════════════════════════
   app/api/trending/route.js
   Real Steam trending data via SteamSpy API
   Calculates Pulse Score™ from player count + momentum
   ═══════════════════════════════════════════════════════════════════ */

import { NextResponse } from 'next/server'

/* ─── Steam App IDs for top games ────────────────────────────────── */
const TOP_STEAM_APPS = [
  { appId: '730',     name: 'Counter-Strike 2',     genre: 'FPS',          tags: ['Competitive', 'Shooter']         },
  { appId: '570',     name: 'Dota 2',               genre: 'MOBA',         tags: ['Strategy', 'Multiplayer']        },
  { appId: '578080',  name: 'PUBG: Battlegrounds',  genre: 'Battle Royale',tags: ['Survival', 'Shooter']            },
  { appId: '1172470', name: 'Apex Legends',          genre: 'FPS',          tags: ['Battle Royale', 'Free to Play']  },
  { appId: '1245620', name: 'ELDEN RING',            genre: 'RPG',          tags: ['Souls-like', 'Open World']       },
  { appId: '252950',  name: 'Rocket League',         genre: 'Sports',       tags: ['Cars', 'Competitive']            },
  { appId: '813780',  name: 'Age of Empires II: DE', genre: 'Strategy',     tags: ['RTS', 'Historical']              },
  { appId: '1091500', name: 'Cyberpunk 2077',        genre: 'RPG',          tags: ['Open World', 'Sci-Fi']           },
  { appId: '440',     name: 'Team Fortress 2',       genre: 'FPS',          tags: ['Team', 'Classic']                },
  { appId: '1599340', name: 'Lost Ark',              genre: 'RPG',          tags: ['MMORPG', 'Action']               },
  { appId: '1938090', name: 'Call of Duty HQ',       genre: 'FPS',          tags: ['Military', 'Competitive']        },
  { appId: '1086940', name: 'Baldur\'s Gate 3',      genre: 'RPG',          tags: ['D&D', 'Co-op', 'Story-rich']     },
]

/* ─── Calculate Pulse Score™ ─────────────────────────────────────── */
// Weighted formula: player count (50%) + 24h peak ratio (30%) + change momentum (20%)
function calcPulseScore(players, peak24h, avgAllTime) {
  try {
    // Normalise player count (log scale — 1M+ = 100, 1K = ~30)
    const playerScore = Math.min(100, Math.log10(Math.max(players, 1)) / Math.log10(1_500_000) * 100)

    // Peak ratio — how close current is to daily peak (higher = more active session)
    const peakRatio   = peak24h > 0 ? Math.min(1, players / peak24h) : 0.5
    const peakScore   = peakRatio * 100

    // Momentum — current vs all-time average (above avg = momentum)
    const momentum    = avgAllTime > 0 ? Math.min(100, (players / avgAllTime) * 50) : 50

    // Weighted average
    const score = (playerScore * 0.5) + (peakScore * 0.3) + (momentum * 0.2)
    return Math.round(Math.min(99, Math.max(1, score)))
  } catch {
    return 50
  }
}

/* ─── Format change percentage ───────────────────────────────────── */
function formatChange(current, average) {
  if (!average || average === 0) return '+0%'
  const pct = ((current - average) / average) * 100
  const rounded = Math.round(pct)
  return rounded >= 0 ? `+${rounded}%` : `${rounded}%`
}

/* ─── Fetch single game from SteamSpy ───────────────────────────── */
async function fetchSteamSpyGame(appId) {
  const res = await fetch(
    `https://steamspy.com/api.php?request=appdetails&appid=${appId}`,
    {
      next:    { revalidate: 60 },   // cache for 60s
      headers: { 'User-Agent': 'GamePulse/1.0 (gamepulse.online)' },
    }
  )
  if (!res.ok) throw new Error(`SteamSpy error for ${appId}: ${res.status}`)
  return res.json()
}

/* ─── Main API handler ───────────────────────────────────────────── */
export async function GET(request) {
  const { searchParams } = new URL(request.url)
  const gameFilter = searchParams.get('game')  // ?game=cs2

  try {
    /* ── Fetch all games in parallel ── */
    const results = await Promise.allSettled(
      TOP_STEAM_APPS.map(async (app) => {
        const data = await fetchSteamSpyGame(app.appId)

        // SteamSpy returns players as 'players_forever', current via 'ccu'
        const playerCount = data.ccu         ?? 0
        const peakToday   = data.peak_ccu    ?? Math.round(playerCount * 1.4)
        const avgAllTime  = data.average_forever > 0
          ? data.average_forever
          : Math.round(playerCount * 0.8)

        const pulseScore  = calcPulseScore(playerCount, peakToday, avgAllTime)
        const change      = formatChange(playerCount, avgAllTime)

        return {
          appId:       app.appId,
          name:        data.name || app.name,
          playerCount,
          peakToday,
          change,
          pulseScore,
          genre:       app.genre,
          tags:        app.tags,
          isHot:       pulseScore >= 85 || change.startsWith('+') && parseInt(change) >= 10,
          steamUrl:    `https://store.steampowered.com/app/${app.appId}/`,
          isFeatured:  false,
        }
      })
    )

    /* ── Process results — filter failures, sort by Pulse Score ── */
    const games = results
      .filter(r => r.status === 'fulfilled' && r.value.playerCount > 0)
      .map(r => r.value)
      .sort((a, b) => b.pulseScore - a.pulseScore)
      .map((game, index) => ({ ...game, rank: index + 1 }))

    /* ── If all API calls failed, return error so frontend uses fallback ── */
    if (games.length === 0) {
      return NextResponse.json(
        { error: 'No data available', games: [] },
        { status: 503 }
      )
    }

    return NextResponse.json(
      {
        games,
        meta: {
          count:       games.length,
          source:      'SteamSpy API',
          updatedAt:   new Date().toISOString(),
          cacheMaxAge: 60,
        },
      },
      {
        status: 200,
        headers: {
          'Cache-Control':                'public, s-maxage=60, stale-while-revalidate=30',
          'Content-Type':                 'application/json',
          'Access-Control-Allow-Origin':  '*',
        },
      }
    )
  } catch (error) {
    console.error('[API /trending] Error:', error.message)
    return NextResponse.json(
      { error: 'Failed to fetch trending data', games: [] },
      { status: 500 }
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
