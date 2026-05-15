'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  TrendingUp,
  Server,
  CalendarDays,
  Menu,
  X,
  Zap,
  ChevronRight,
} from 'lucide-react'

/* ─── Nav Links Config ───────────────────────────────────────────── */
const NAV_LINKS = [
  {
    href:    '/trending',
    label:   'Trending',
    icon:    TrendingUp,
    badge:   'LIVE',
    badgeColor: 'cyan',
    description: 'Hottest games right now',
  },
  {
    href:    '/server-status',
    label:   'Server Status',
    icon:    Server,
    badge:   null,
    description: 'Check if servers are online',
  },
  {
    href:    '/releases',
    label:   'Releases',
    icon:    CalendarDays,
    badge:   null,
    description: 'Upcoming game launches',
  },
]

/* ─── Navbar Component ───────────────────────────────────────────── */
export default function Navbar() {
  const pathname                    = usePathname()
  const [isOpen,     setIsOpen]     = useState(false)
  const [scrolled,   setScrolled]   = useState(false)
  const [pulseCount, setPulseCount] = useState(0)
  const mobileMenuRef               = useRef(null)

  /* ── Scroll detection — adds background blur when scrolled ─── */
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  /* ── Close mobile menu on route change ───────────────────────── */
  useEffect(() => { setIsOpen(false) }, [pathname])

  /* ── Close on outside click ──────────────────────────────────── */
  useEffect(() => {
    if (!isOpen) return
    const handleClick = (e) => {
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(e.target)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [isOpen])

  /* ── Lock body scroll when mobile menu open ──────────────────── */
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  /* ── Simulated live pulse count (replace with real API later) ── */
  useEffect(() => {
    const base = 48320
    setPulseCount(base + Math.floor(Math.random() * 500))
    const interval = setInterval(() => {
      setPulseCount(prev => prev + Math.floor(Math.random() * 20) - 5)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  const isActive = (href) => pathname === href || pathname.startsWith(href + '/')

  return (
    <>
      <header
        role="banner"
        className={`
          fixed top-0 left-0 right-0 z-50 h-[68px]
          transition-all duration-300
          ${scrolled
            ? 'bg-[#050508]/90 backdrop-blur-xl border-b border-[#1A1A2E] shadow-[0_4px_24px_rgba(0,0,0,0.4)]'
            : 'bg-transparent border-b border-transparent'
          }
        `}
      >
        <div className="page-wrapper h-full flex items-center justify-between gap-4">

          {/* ── Logo ─────────────────────────────────────────────── */}
          <Link
            href="/"
            aria-label="GamePulse — Home"
            className="flex items-center gap-2.5 group flex-shrink-0"
          >
            {/* Logo icon */}
            <div className="relative w-8 h-8 flex items-center justify-center">
              <div
                className="absolute inset-0 rounded-lg bg-pulse-cyan/10 border border-pulse-cyan/30
                           group-hover:bg-pulse-cyan/20 group-hover:border-pulse-cyan/60
                           transition-all duration-300"
              />
              <Zap
                size={16}
                className="relative z-10 text-pulse-cyan
                           group-hover:scale-110 transition-transform duration-200"
                fill="currentColor"
              />
              {/* Glow dot */}
              <span
                className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full
                           bg-pulse-pink border border-[#050508]
                           animate-pulse"
              />
            </div>

            {/* Logo text */}
            <div className="leading-none">
              <span className="font-display font-800 text-[1.15rem] tracking-wide">
                <span className="text-white">GAME</span>
                <span className="text-gradient-cyan">PULSE</span>
              </span>
              <div className="text-[0.55rem] font-mono tracking-[0.18em] text-pulse-subtext uppercase mt-0.5">
                Gaming HQ
              </div>
            </div>
          </Link>

          {/* ── Desktop Nav Links ─────────────────────────────────── */}
          <nav
            role="navigation"
            aria-label="Main navigation"
            className="hidden md:flex items-center gap-1"
          >
            {NAV_LINKS.map(({ href, label, icon: Icon, badge }) => {
              const active = isActive(href)
              return (
                <Link
                  key={href}
                  href={href}
                  className={`
                    relative flex items-center gap-2 px-4 py-2 rounded-lg
                    font-body font-500 text-sm tracking-wide
                    transition-all duration-200 group
                    ${active
                      ? 'text-pulse-cyan bg-pulse-cyan/8'
                      : 'text-pulse-subtext hover:text-pulse-text hover:bg-white/4'
                    }
                  `}
                  aria-current={active ? 'page' : undefined}
                >
                  <Icon
                    size={15}
                    className={`transition-colors duration-200 ${active ? 'text-pulse-cyan' : 'text-pulse-muted group-hover:text-pulse-subtext'}`}
                  />
                  {label}

                  {/* LIVE badge */}
                  {badge && (
                    <span className="flex items-center gap-1 px-1.5 py-0.5 rounded text-[0.6rem] font-mono font-700 tracking-widest bg-pulse-cyan/15 text-pulse-cyan border border-pulse-cyan/30">
                      <span className="w-1.5 h-1.5 rounded-full bg-pulse-cyan animate-pulse inline-block" />
                      {badge}
                    </span>
                  )}

                  {/* Active underline */}
                  {active && (
                    <span
                      className="absolute bottom-0 left-4 right-4 h-px
                                 bg-gradient-to-r from-transparent via-pulse-cyan to-transparent
                                 opacity-60"
                    />
                  )}
                </Link>
              )
            })}
          </nav>

          {/* ── Right Side ─────────────────────────────────────────── */}
          <div className="flex items-center gap-3">

            {/* Live players counter — desktop only */}
            <div
              className="hidden lg:flex items-center gap-2 px-3 py-1.5
                         rounded-lg bg-pulse-card border border-pulse-border"
              aria-label={`${pulseCount.toLocaleString()} players online`}
            >
              <span className="status-online-dot" />
              <span className="font-mono text-xs font-600 text-pulse-text">
                {pulseCount.toLocaleString()}
              </span>
              <span className="font-body text-[0.7rem] text-pulse-subtext">live</span>
            </div>

            {/* CTA button — desktop */}
            <Link
              href="/trending"
              className="hidden sm:flex btn-primary text-xs py-2 px-4"
              aria-label="View trending games"
            >
              <TrendingUp size={13} />
              Trending
            </Link>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setIsOpen(prev => !prev)}
              className="md:hidden flex items-center justify-center w-9 h-9
                         rounded-lg border border-pulse-border bg-pulse-card
                         text-pulse-subtext hover:text-pulse-cyan hover:border-pulse-cyan/40
                         transition-all duration-200"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
            >
              {isOpen
                ? <X size={18} />
                : <Menu size={18} />
              }
            </button>
          </div>
        </div>

        {/* ── Cyan glow line at bottom of nav when scrolled ──────── */}
        {scrolled && (
          <div
            className="absolute bottom-0 left-0 right-0 h-px pointer-events-none"
            style={{
              background: 'linear-gradient(90deg, transparent 0%, rgba(0,229,255,0.4) 30%, rgba(0,229,255,0.4) 70%, transparent 100%)',
            }}
          />
        )}
      </header>

      {/* ── Mobile Menu Overlay ──────────────────────────────────────── */}
      {/* Backdrop */}
      <div
        className={`
          fixed inset-0 z-40 bg-black/70 backdrop-blur-sm md:hidden
          transition-opacity duration-300
          ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}
        `}
        aria-hidden="true"
        onClick={() => setIsOpen(false)}
      />

      {/* Slide-in panel */}
      <div
        id="mobile-menu"
        ref={mobileMenuRef}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className={`
          fixed top-[68px] left-0 right-0 z-40 md:hidden
          bg-[#08081A]/98 backdrop-blur-xl
          border-b border-pulse-border
          transition-all duration-300 ease-in-out
          ${isOpen
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 -translate-y-4 pointer-events-none'
          }
        `}
      >
        <div className="page-wrapper py-4 flex flex-col gap-1">

          {/* Nav links */}
          {NAV_LINKS.map(({ href, label, icon: Icon, badge, description }) => {
            const active = isActive(href)
            return (
              <Link
                key={href}
                href={href}
                className={`
                  flex items-center justify-between px-4 py-3.5 rounded-xl
                  transition-all duration-200 group
                  ${active
                    ? 'bg-pulse-cyan/10 border border-pulse-cyan/25'
                    : 'hover:bg-white/4 border border-transparent'
                  }
                `}
                aria-current={active ? 'page' : undefined}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`
                      w-9 h-9 rounded-lg flex items-center justify-center
                      transition-colors duration-200
                      ${active
                        ? 'bg-pulse-cyan/15 text-pulse-cyan'
                        : 'bg-pulse-border text-pulse-muted group-hover:text-pulse-subtext'
                      }
                    `}
                  >
                    <Icon size={17} />
                  </div>
                  <div>
                    <div className={`font-body font-600 text-sm ${active ? 'text-pulse-cyan' : 'text-pulse-text'}`}>
                      {label}
                      {badge && (
                        <span className="ml-2 px-1.5 py-0.5 rounded text-[0.6rem] font-mono font-700 tracking-widest bg-pulse-cyan/15 text-pulse-cyan border border-pulse-cyan/30">
                          {badge}
                        </span>
                      )}
                    </div>
                    <div className="text-[0.72rem] text-pulse-muted mt-0.5 font-body">
                      {description}
                    </div>
                  </div>
                </div>
                <ChevronRight
                  size={15}
                  className={`transition-colors ${active ? 'text-pulse-cyan' : 'text-pulse-muted'}`}
                />
              </Link>
            )
          })}

          {/* Live counter — mobile */}
          <div className="mt-3 mx-1 px-4 py-3 rounded-xl bg-pulse-card border border-pulse-border flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="status-online-dot" />
              <span className="font-body text-sm text-pulse-subtext">Players online right now</span>
            </div>
            <span className="font-mono font-700 text-sm text-pulse-cyan">
              {pulseCount.toLocaleString()}
            </span>
          </div>

          {/* CTA */}
          <Link
            href="/trending"
            className="btn-primary mt-2 mx-1 justify-center"
          >
            <TrendingUp size={15} />
            View Trending Games
          </Link>

          <p className="text-center text-[0.68rem] text-pulse-muted font-body pb-1 mt-1">
            gamepulse.online — The Heartbeat of Gaming
          </p>
        </div>
      </div>
    </>
  )
}
