# 🎮 GamePulse — The Real-Time Heartbeat of Gaming

**gamepulse.online** | Real-time trending games · Server status · Game releases

---

## ✨ What's Built

| Feature | Details |
|---------|---------|
| 🔥 Trending Games | Live Steam player counts + Pulse Score™ algorithm |
| 🟢 Server Status | 18+ game servers monitored every 60s with 90-day uptime history |
| 📅 Game Releases | Full 2025 calendar with hype scores, countdowns & platform info |
| ⚡ Pulse Score™ | Proprietary ranking: momentum, not just raw player count |
| 🔍 Full SEO | Sitemap, robots.txt, JSON-LD, OG tags, Twitter cards |
| 📱 Mobile-first | Responsive, PWA-ready, fast on all devices |

---

## 🚀 Quick Start

### 1. Clone & Install

```bash
# Navigate to your project folder
cd gamepulse

# Install dependencies
npm install
```

### 2. Environment Variables

Create a `.env.local` file in the root:

```env
# ── RAWG Game Database API (free at rawg.io/apidocs) ──────────────
# Without this key, releases page uses static fallback data (still works!)
RAWG_API_KEY=your_rawg_api_key_here

# ── Site URL (for canonical URLs in production) ───────────────────
NEXT_PUBLIC_SITE_URL=https://gamepulse.online

# ── Google Analytics (optional) ───────────────────────────────────
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

> 💡 **The site works without any API keys** — it uses high-quality static fallback data.
> Add keys progressively to unlock live data.

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) 🎉

---

## 📁 Project Structure

```
gamepulse/
├── app/
│   ├── page.jsx                    # Homepage
│   ├── layout.jsx                  # Root layout (SEO metadata)
│   ├── globals.css                 # Cyberpunk dark theme
│   ├── sitemap.js                  # Auto-generates /sitemap.xml
│   ├── robots.js                   # Auto-generates /robots.txt
│   │
│   ├── trending/
│   │   ├── page.jsx                # Trending games page
│   │   └── layout.jsx              # Trending SEO metadata
│   │
│   ├── server-status/
│   │   ├── page.jsx                # Server status page
│   │   └── layout.jsx              # Server status SEO metadata
│   │
│   ├── releases/
│   │   ├── page.jsx                # Game releases calendar
│   │   └── layout.jsx              # Releases SEO metadata
│   │
│   └── api/
│       ├── trending/route.js       # Steam trending API
│       ├── server-status/route.js  # Server health check API
│       └── releases/route.js       # Game releases API (RAWG)
│
├── components/
│   ├── Navbar.jsx                  # Sticky nav + mobile menu
│   ├── Footer.jsx                  # Footer with SEO links
│   ├── TrendingCard.jsx            # Game card + compact row
│   ├── ServerStatusCard.jsx        # Server card + row variant
│   └── ReleaseCard.jsx             # Release card + row variant
│
├── lib/
│   └── utils.js                    # Shared helper functions
│
├── public/
│   ├── site.webmanifest            # PWA manifest
│   ├── og-image.png                # ← CREATE THIS (1200×630px)
│   ├── og-trending.png             # ← CREATE THIS
│   ├── og-server-status.png        # ← CREATE THIS
│   ├── og-releases.png             # ← CREATE THIS
│   └── favicon-*.png               # ← ADD YOUR FAVICONS
│
├── next.config.js                  # Next.js config + SEO headers
├── tailwind.config.js              # Cyberpunk theme + colors
└── package.json
```

---

## 🔑 API Keys Setup

### RAWG Game Database (Releases page)

1. Go to [rawg.io/apidocs](https://rawg.io/apidocs)
2. Sign up — it's **free**
3. Copy your API key
4. Add to `.env.local`: `RAWG_API_KEY=your_key`

### Steam API (Trending page)

The trending page uses **SteamSpy** which requires **no API key**.
Steam player counts work out of the box ✅

### No API Keys Needed For:

- Server status page (checks public endpoints)
- Homepage (uses static data on first load)
- All pages render without any keys

---

## 🌐 Deployment (Vercel — recommended)

### Option A: Vercel CLI

```bash
npm i -g vercel
vercel
```

### Option B: Vercel Dashboard

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your GitHub repo
4. Add environment variables in Project Settings
5. Deploy ✅

### Option C: Other Platforms

```bash
npm run build
npm start
```

Works on Netlify, Railway, Render, or any Node.js host.

---

## 🔍 SEO Setup Checklist

After deploying, complete these steps to rank on Google:

### Google Search Console
```
1. Go to search.google.com/search-console
2. Add property → Domain → gamepulse.online
3. Verify ownership (DNS TXT record)
4. Copy verification token
5. Paste into app/layout.jsx → metadata.verification.google
6. Submit sitemap: https://gamepulse.online/sitemap.xml
```

### Open Graph Images (Required for social sharing)
Create these 4 images at **1200×630px** and save to `/public/`:
```
og-image.png         → Homepage (dark background + GamePulse logo + tagline)
og-trending.png      → Trending page (flame icon + "See What's Hot")
og-server-status.png → Status page (green dot + "All Systems Go")
og-releases.png      → Releases page (calendar + "2025 Game Calendar")
```
> Use [Canva](https://canva.com) or Figma — takes 15 mins, massive SEO impact.

### Favicon Set
Generate at [realfavicongenerator.net](https://realfavicongenerator.net) and add to `/public/`:
```
favicon-16x16.png
favicon-32x32.png
favicon-96x96.png
apple-touch-icon.png    (180x180)
icon-192x192.png        (for PWA)
icon-512x512.png        (for PWA)
```

### Google Analytics (optional but recommended)
```
1. Go to analytics.google.com → Create property
2. Get your G-XXXXXXXXXX tracking ID
3. Add to .env.local: NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

### Bing Webmaster Tools
```
1. go.microsoft.com/fwlink/?linkid=2184943
2. Verify domain
3. Submit sitemap
```

---

## 🎨 Customisation Guide

### Change Brand Colors

Edit `tailwind.config.js` → `colors.pulse`:

```js
pulse: {
  cyan:   '#00E5FF',  // ← Change primary accent
  pink:   '#FF2D6B',  // ← Change hot/alert color
  green:  '#39FF14',  // ← Change online/live color
}
```

### Add a New Game to Server Status

In `app/server-status/page.jsx` → `SERVERS_DATA` array:

```js
{
  id:            'newgame',
  name:          'New Game Servers',
  game:          'New Game',
  platform:      'PC',
  category:      'pc',
  region:        'Global',
  status:        'online',
  ping:          '25ms',
  uptimePct:     99.8,
  players:       150000,
  lastChecked:   '30s ago',
  statusPageUrl: 'https://status.newgame.com',
  incidents:     [],
},
```

### Add a New Game Release

In `app/releases/page.jsx` → `RELEASES_DATA` array:

```js
{
  id:          'my-game',
  title:       'My Upcoming Game',
  developer:   'Studio Name',
  publisher:   'Publisher Name',
  releaseDate: '2025-12-01',
  platforms:   ['PC', 'PS5'],
  genre:       'RPG',
  tags:        ['Open World', 'Fantasy'],
  hypeScore:   80,
  description: 'Short description of the game.',
  steamUrl:    'https://store.steampowered.com/app/XXXXX/',
  isFeatured:  false,
},
```

---

## 📈 Growth Strategy

### Content Marketing (Free Traffic)

1. **Post daily on Twitter/X:**
   > "Top 5 trending games on Steam right now 🔥
   > 1. CS2 — 1.2M players (+8%)
   > 2. Dota 2 — 612K players
   > ... gamepulse.online"

2. **Reddit — viral moments:**
   - Post in r/gaming, r/Steam when Fortnite/Valorant servers go down
   - "Fortnite servers down? Check live status: gamepulse.online"
   - These posts get thousands of upvotes during outages

3. **TikTok / YouTube Shorts:**
   - Weekly "games blowing up this week" video
   - Screen-record the trending page, add music, post with site watermark

### SEO Targets (High Traffic Keywords)

| Keyword | Monthly Searches |
|---------|-----------------|
| fortnite server status | 450K |
| is steam down | 300K |
| trending games | 250K |
| valorant server status | 200K |
| game releases 2025 | 180K |
| most played steam games | 120K |
| gta 6 release date | 900K |

---

## 🛠 Tech Stack

| Technology | Purpose |
|-----------|---------|
| **Next.js 14** | React framework, App Router, SSR |
| **Tailwind CSS** | Utility-first styling |
| **Framer Motion** | Animations |
| **Lucide React** | Icons |
| **SteamSpy API** | Free Steam player count data |
| **RAWG API** | Game database for releases |
| **Vercel** | Recommended hosting |

---

## 📞 Data Sources

| Data | Source | Rate Limit | Cost |
|------|--------|-----------|------|
| Steam player counts | SteamSpy API | None | Free |
| Server status checks | Public endpoints | None | Free |
| Game releases | RAWG.io API | 20K req/month | Free |
| Game images | Steam CDN | None | Free |

---

## 🐛 Common Issues

### "Module not found" errors
```bash
rm -rf node_modules .next
npm install
npm run dev
```

### API calls failing in development
Normal — the server-status API calls public game endpoints which may block `localhost`.
The pages use static fallback data automatically.

### Images not loading
Steam CDN images require the app to be deployed to a domain.
In development, placeholder gradients are shown — this is expected.

### Tailwind styles not applying
Make sure your file is included in `tailwind.config.js` → `content` array.

---

## 📄 License

MIT — use this however you want. Build something awesome.

---

Built with ⚡ by [GamePulse.online](https://gamepulse.online)
