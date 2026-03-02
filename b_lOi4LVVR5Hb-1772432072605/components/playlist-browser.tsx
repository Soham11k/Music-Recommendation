'use client'

import { usePlayer } from '@/lib/player-context'
import { playlists, type Playlist } from '@/lib/music-data'
import Image from 'next/image'
import { Play, Pause } from 'lucide-react'

function PlaylistCard({ playlist, index }: { playlist: Playlist; index: number }) {
  const { play, currentPlaylist, isPlaying, themeHue, pause, currentTrack } = usePlayer()

  const isActive = currentPlaylist?.id === playlist.id
  const isThisPlaying = isActive && isPlaying

  return (
    <button
      onClick={() => {
        if (isThisPlaying) {
          pause()
        } else if (isActive && currentTrack) {
          play()
        } else {
          play(playlist.tracks[0], playlist)
        }
      }}
      className="group relative flex flex-col gap-3 p-3 rounded-2xl transition-all duration-300 hover:bg-[oklch(0.14_0.015_260)] focus:outline-none"
      style={isActive ? {
        background: `oklch(0.12 0.03 ${themeHue} / 0.5)`,
      } : {}}
    >
      {/* Cover Art */}
      <div className="relative aspect-square w-full rounded-xl overflow-hidden shadow-lg group-hover:shadow-xl transition-shadow duration-500">
        <Image
          src={playlist.coverArt}
          alt={playlist.name}
          fill
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />

        {/* Dark scrim overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0_0_0/0.5)] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Play/Pause button */}
        <div className={`absolute bottom-2.5 right-2.5 transition-all duration-300 ${
          isThisPlaying
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0'
        }`}>
          <div
            className="w-11 h-11 rounded-full flex items-center justify-center shadow-xl transition-transform duration-200 hover:scale-105 active:scale-95"
            style={{
              background: `oklch(0.65 0.2 ${isActive ? themeHue : 15})`,
              boxShadow: `0 6px 20px oklch(0.3 0.15 ${isActive ? themeHue : 15} / 0.4)`,
            }}
          >
            {isThisPlaying ? (
              <Pause className="w-4.5 h-4.5 text-[oklch(0.98_0_0)]" fill="currentColor" />
            ) : (
              <Play className="w-4.5 h-4.5 text-[oklch(0.98_0_0)] ml-0.5" fill="currentColor" />
            )}
          </div>
        </div>

        {/* Active wave bars indicator */}
        {isThisPlaying && (
          <div className="absolute top-2.5 left-2.5 flex items-end gap-[2px] h-3.5 px-1.5 py-1 rounded-md bg-[oklch(0_0_0/0.5)] backdrop-blur-sm">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className="w-[2px] rounded-full animate-wave"
                style={{
                  background: `oklch(0.9 0.15 ${themeHue})`,
                  animationDelay: `${i * 0.12}s`,
                  height: '100%',
                }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Info */}
      <div className="text-left px-0.5">
        <h3
          className="font-semibold text-sm text-foreground truncate transition-colors duration-500"
          style={isActive ? { color: `oklch(0.82 0.12 ${themeHue})` } : {}}
        >
          {playlist.name}
        </h3>
        <p className="text-[11px] text-muted-foreground/60 truncate mt-0.5 leading-relaxed">
          {playlist.description}
        </p>
      </div>
    </button>
  )
}

export function PlaylistBrowser() {
  const { themeHue } = usePlayer()

  return (
    <section className="mt-10">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div
            className="w-1 h-6 rounded-full transition-all duration-700"
            style={{ background: `oklch(0.65 0.2 ${themeHue})` }}
          />
          <h2 className="text-xl font-bold text-foreground tracking-tight">
            Made for You
          </h2>
        </div>
        <button
          className="text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors duration-300 hover:text-foreground px-3 py-1.5 rounded-full border border-border/40 hover:border-border/80"
          style={{ color: `oklch(0.55 0.1 ${themeHue})` }}
        >
          See all
        </button>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-2 stagger-children">
        {playlists.map((playlist, i) => (
          <PlaylistCard key={playlist.id} playlist={playlist} index={i} />
        ))}
      </div>
    </section>
  )
}
