'use client'

import { usePlayer } from '@/lib/player-context'
import { playlists } from '@/lib/music-data'
import {
  Home,
  Search,
  Library,
  Heart,
  Clock,
  Radio,
  ListMusic,
  Disc3,
  Headphones,
} from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'

const navItems = [
  { icon: Home, label: 'Home', id: 'home' },
  { icon: Search, label: 'Search', id: 'search' },
  { icon: Radio, label: 'Radio', id: 'radio' },
]

const libraryItems = [
  { icon: Heart, label: 'Liked Songs', id: 'liked', count: 24 },
  { icon: Clock, label: 'Recently Played', id: 'recent' },
  { icon: ListMusic, label: 'Your Playlists', id: 'playlists' },
]

export function Sidebar() {
  const { currentTrack, selectPlaylist, currentPlaylist, play, isPlaying, themeHue } = usePlayer()
  const [activeNav, setActiveNav] = useState('home')

  return (
    <aside className="hidden md:flex flex-col w-[260px] lg:w-[280px] h-full border-r border-border/30 shrink-0"
      style={{ background: 'oklch(0.06 0.006 260)' }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-6">
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-700 shadow-lg"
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

      {/* Navigation */}
      <nav className="px-3 mt-1">
        <ul className="flex flex-col gap-0.5">
          {navItems.map((item) => {
            const isActive = activeNav === item.id
            return (
              <li key={item.id}>
                <button
                  onClick={() => setActiveNav(item.id)}
                  className={`relative flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                    isActive
                      ? 'text-foreground'
                      : 'text-muted-foreground hover:text-foreground hover:bg-[oklch(0.12_0.01_260)]'
                  }`}
                  style={isActive ? {
                    background: `oklch(0.12 0.025 ${themeHue} / 0.5)`,
                    color: `oklch(0.85 0.1 ${themeHue})`,
                  } : {}}
                >
                  {isActive && (
                    <div
                      className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r-full transition-all duration-500"
                      style={{ background: `oklch(0.65 0.2 ${themeHue})` }}
                    />
                  )}
                  <item.icon className="w-[18px] h-[18px]" />
                  {item.label}
                </button>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Library */}
      <div className="px-3 mt-7">
        <h3 className="px-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-muted-foreground/40 mb-2">
          Your Library
        </h3>
        <ul className="flex flex-col gap-0.5">
          {libraryItems.map((item) => (
            <li key={item.id}>
              <button className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-[oklch(0.12_0.01_260)] transition-all duration-200">
                <item.icon className="w-[18px] h-[18px]" />
                <span className="flex-1 text-left">{item.label}</span>
                {item.count && (
                  <span className="text-[10px] font-medium text-muted-foreground/50 tabular-nums">
                    {item.count}
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Playlists */}
      <div className="px-3 mt-7 flex-1 overflow-y-auto">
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
                  }}
                  className={`relative flex items-center gap-3 w-full px-3 py-2 rounded-xl text-sm transition-all duration-300 group ${
                    isActive
                      ? 'text-foreground'
                      : 'text-muted-foreground hover:text-foreground hover:bg-[oklch(0.12_0.01_260)]'
                  }`}
                  style={isActive ? {
                    background: `oklch(0.12 0.025 ${themeHue} / 0.4)`,
                  } : {}}
                >
                  <div className="relative w-9 h-9 rounded-lg overflow-hidden shrink-0">
                    <Image
                      src={playlist.coverArt}
                      alt={playlist.name}
                      width={36}
                      height={36}
                      className="object-cover w-full h-full"
                    />
                    {/* Active playing indicator overlay */}
                    {isActive && isPlaying && (
                      <div className="absolute inset-0 flex items-center justify-center bg-[oklch(0_0_0/0.45)]">
                        <div className="flex items-end gap-[2px] h-3">
                          {[0, 1, 2].map((i) => (
                            <div
                              key={i}
                              className="w-[2px] rounded-full animate-wave"
                              style={{
                                background: `oklch(0.9 0.15 ${themeHue})`,
                                animationDelay: `${i * 0.15}s`,
                                height: '100%',
                              }}
                            />
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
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

      {/* Now playing mini card */}
      {currentTrack && (
        <div className="p-4 border-t border-border/20">
          <div
            className="flex items-center gap-3 p-2.5 rounded-xl transition-all duration-700"
            style={{
              background: `oklch(0.1 0.02 ${themeHue} / 0.5)`,
              border: `1px solid oklch(0.2 0.03 ${themeHue} / 0.3)`,
            }}
          >
            <div className="relative w-10 h-10 rounded-lg overflow-hidden shrink-0">
              <Image
                src={currentTrack.albumArt}
                alt={currentTrack.album}
                fill
                className="object-cover"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold truncate text-foreground">
                {currentTrack.title}
              </p>
              <p className="text-[10px] truncate text-muted-foreground/60">
                {currentTrack.artist}
              </p>
            </div>
            {isPlaying && (
              <Headphones
                className="w-3.5 h-3.5 shrink-0 animate-breathe"
                style={{ color: `oklch(0.6 0.15 ${themeHue})` }}
              />
            )}
          </div>
        </div>
      )}
    </aside>
  )
}
