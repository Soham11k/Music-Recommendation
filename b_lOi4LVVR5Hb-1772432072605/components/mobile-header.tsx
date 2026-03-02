'use client'

import { usePlayer } from '@/lib/player-context'
import { Menu, Search, X, Disc3, Home, Heart, Clock, Radio, ListMusic } from 'lucide-react'
import { useState, useEffect, useCallback } from 'react'
import { playlists } from '@/lib/music-data'
import Image from 'next/image'

const navItems = [
  { icon: Home, label: 'Home' },
  { icon: Search, label: 'Search' },
  { icon: Radio, label: 'Radio' },
  { icon: Heart, label: 'Liked Songs' },
  { icon: Clock, label: 'Recently Played' },
  { icon: ListMusic, label: 'Playlists' },
]

export function MobileHeader() {
  const { currentTrack, play, selectPlaylist, currentPlaylist, themeHue } = usePlayer()
  const [menuOpen, setMenuOpen] = useState(false)

  // Lock body scroll when menu open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const closeMenu = useCallback(() => setMenuOpen(false), [])

  return (
    <>
      <header
        className="md:hidden flex items-center justify-between px-4 py-3 sticky top-0 z-40 backdrop-blur-2xl border-b border-border/20"
        style={{
          background: `oklch(0.08 0.01 ${themeHue} / 0.85)`,
        }}
      >
        <button
          onClick={() => setMenuOpen(true)}
          className="w-9 h-9 rounded-xl flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-[oklch(0.15_0.01_260)] transition-all duration-200"
          aria-label="Open menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center transition-all duration-700"
            style={{
              background: `oklch(0.6 0.2 ${currentTrack?.themeHue ?? 15})`,
              boxShadow: `0 2px 10px oklch(0.4 0.15 ${currentTrack?.themeHue ?? 15} / 0.3)`,
            }}
          >
            <Disc3 className="w-4 h-4 text-[oklch(0.98_0_0)]" />
          </div>
          <span className="text-base font-bold tracking-tight text-foreground">
            Wavelength
          </span>
        </div>

        <button
          className="w-9 h-9 rounded-xl flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-[oklch(0.15_0.01_260)] transition-all duration-200"
          aria-label="Search"
        >
          <Search className="w-5 h-5" />
        </button>
      </header>

      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-50 md:hidden transition-all duration-300 ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        style={{ background: 'oklch(0 0 0 / 0.65)', backdropFilter: 'blur(4px)' }}
        onClick={closeMenu}
      />

      {/* Slide-out drawer */}
      <div
        className={`fixed top-0 left-0 bottom-0 w-[280px] z-50 md:hidden overflow-y-auto border-r border-border/20 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          menuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        style={{ background: 'oklch(0.06 0.006 260)' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-5">
          <div className="flex items-center gap-2.5">
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center transition-all duration-700"
              style={{
                background: `oklch(0.6 0.2 ${themeHue})`,
                boxShadow: `0 4px 15px oklch(0.4 0.15 ${themeHue} / 0.3)`,
              }}
            >
              <Disc3 className="w-5 h-5 text-[oklch(0.98_0_0)]" />
            </div>
            <span className="text-lg font-bold tracking-tight text-foreground">
              Wavelength
            </span>
          </div>
          <button
            onClick={closeMenu}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-[oklch(0.15_0.01_260)] transition-all duration-200"
            aria-label="Close menu"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Nav links */}
        <nav className="px-3 mt-2">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={closeMenu}
              className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-[oklch(0.12_0.01_260)] transition-all duration-200"
            >
              <item.icon className="w-[18px] h-[18px]" />
              {item.label}
            </button>
          ))}
        </nav>

        {/* Playlists */}
        <div className="px-3 mt-6">
          <h3 className="px-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-muted-foreground/40 mb-2">
            Playlists
          </h3>
          <ul className="flex flex-col gap-0.5">
            {playlists.map((playlist) => {
              const isActive = currentPlaylist?.id === playlist.id
              return (
                <li key={playlist.id}>
                  <button
                    onClick={() => {
                      selectPlaylist(playlist)
                      play(playlist.tracks[0], playlist)
                      closeMenu()
                    }}
                    className={`flex items-center gap-3 w-full px-3 py-2 rounded-xl text-sm transition-all duration-300 ${
                      isActive
                        ? 'text-foreground'
                        : 'text-muted-foreground hover:text-foreground hover:bg-[oklch(0.12_0.01_260)]'
                    }`}
                    style={isActive ? {
                      background: `oklch(0.12 0.025 ${themeHue} / 0.4)`,
                    } : {}}
                  >
                    <Image
                      src={playlist.coverArt}
                      alt={playlist.name}
                      width={36}
                      height={36}
                      className="rounded-lg object-cover shrink-0"
                    />
                    <div className="flex flex-col items-start text-left min-w-0">
                      <span
                        className="truncate w-full font-medium text-[13px]"
                        style={isActive ? { color: `oklch(0.8 0.12 ${themeHue})` } : {}}
                      >
                        {playlist.name}
                      </span>
                      <span className="truncate w-full text-[11px] text-muted-foreground/50">
                        {playlist.tracks.length} tracks
                      </span>
                    </div>
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </>
  )
}
