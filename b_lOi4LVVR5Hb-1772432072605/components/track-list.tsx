'use client'

import { usePlayer } from '@/lib/player-context'
import { formatTime } from '@/lib/music-data'
import Image from 'next/image'
import { Play, Pause, Clock, Heart, MoreHorizontal } from 'lucide-react'

export function TrackList() {
  const { currentPlaylist, currentTrack, isPlaying, play, togglePlay, themeHue, toggleLike, isLiked } = usePlayer()

  if (!currentPlaylist) return null

  return (
    <section className="mt-10 mb-32">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div
            className="w-1 h-6 rounded-full transition-all duration-700"
            style={{ background: `oklch(0.65 0.2 ${themeHue})` }}
          />
          <div>
            <h2 className="text-xl font-bold text-foreground tracking-tight">
              {currentPlaylist.name}
            </h2>
            <p className="text-xs text-muted-foreground/50 mt-0.5">
              {currentPlaylist.description} &middot; {currentPlaylist.tracks.length} tracks
            </p>
          </div>
        </div>
      </div>

      {/* Column headers */}
      <div className="grid grid-cols-[2rem_1fr_1fr_auto] md:grid-cols-[2rem_1fr_1fr_5rem_3rem] gap-4 px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground/35 border-b border-border/25">
        <span className="text-center">{'#'}</span>
        <span>Title</span>
        <span className="hidden sm:block">Album</span>
        <span className="hidden md:flex items-center justify-end">
          <Clock className="w-3 h-3" />
        </span>
        <span className="sr-only">Actions</span>
      </div>

      {/* Track rows */}
      <div className="flex flex-col stagger-children">
        {currentPlaylist.tracks.map((track, idx) => {
          const isCurrentTrack = currentTrack?.id === track.id
          const isTrackPlaying = isCurrentTrack && isPlaying
          const liked = isLiked(track.id)

          return (
            <div
              key={`${track.id}-${idx}`}
              className={`group grid grid-cols-[2rem_1fr_1fr_auto] md:grid-cols-[2rem_1fr_1fr_5rem_3rem] gap-4 items-center px-4 py-2.5 rounded-xl transition-all duration-300 cursor-pointer ${
                isCurrentTrack
                  ? ''
                  : 'hover:bg-[oklch(0.13_0.01_260)]'
              }`}
              style={isCurrentTrack ? {
                background: `oklch(0.12 0.025 ${themeHue} / 0.4)`,
              } : {}}
              onClick={() => {
                if (isCurrentTrack) {
                  togglePlay()
                } else {
                  play(track, currentPlaylist)
                }
              }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  if (isCurrentTrack) togglePlay()
                  else play(track, currentPlaylist)
                }
              }}
            >
              {/* Number / Play indicator */}
              <span className="w-8 flex items-center justify-center">
                {isTrackPlaying ? (
                  <div className="flex items-end gap-[2px] h-3.5">
                    {[0, 1, 2].map((i) => (
                      <div
                        key={i}
                        className="w-[2.5px] rounded-full animate-wave"
                        style={{
                          background: `oklch(0.7 0.18 ${themeHue})`,
                          animationDelay: `${i * 0.12}s`,
                          height: '100%',
                        }}
                      />
                    ))}
                  </div>
                ) : isCurrentTrack ? (
                  <Pause
                    className="w-3.5 h-3.5 transition-colors duration-300"
                    style={{ color: `oklch(0.7 0.18 ${themeHue})` }}
                    fill="currentColor"
                  />
                ) : (
                  <>
                    <span className="text-xs text-muted-foreground/40 tabular-nums group-hover:hidden font-medium">
                      {idx + 1}
                    </span>
                    <Play
                      className="w-3.5 h-3.5 text-foreground hidden group-hover:block"
                      fill="currentColor"
                    />
                  </>
                )}
              </span>

              {/* Title + Artist + Art */}
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative w-10 h-10 rounded-lg overflow-hidden shrink-0 shadow-sm">
                  <Image
                    src={track.albumArt}
                    alt={track.album}
                    width={40}
                    height={40}
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col items-start min-w-0">
                  <span
                    className={`text-sm font-medium truncate w-full text-left transition-colors duration-500 ${
                      isCurrentTrack ? '' : 'text-foreground'
                    }`}
                    style={isCurrentTrack ? { color: `oklch(0.75 0.18 ${themeHue})` } : {}}
                  >
                    {track.title}
                  </span>
                  <span className="text-[11px] text-muted-foreground/50 truncate w-full text-left">
                    {track.artist}
                  </span>
                </div>
              </div>

              {/* Album */}
              <span className="text-xs text-muted-foreground/40 truncate hidden sm:block text-left font-medium">
                {track.album}
              </span>

              {/* Duration */}
              <span className="hidden md:block text-xs text-muted-foreground/40 tabular-nums text-right font-medium">
                {formatTime(track.duration)}
              </span>

              {/* Actions */}
              <div className="flex items-center justify-end gap-1">
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    toggleLike(track.id)
                  }}
                  className={`p-1 rounded-full transition-all duration-300 ${
                    liked ? '' : 'opacity-0 group-hover:opacity-100'
                  }`}
                  aria-label={liked ? 'Unlike' : 'Like'}
                >
                  <Heart
                    className="w-3.5 h-3.5 transition-transform duration-200 hover:scale-110"
                    fill={liked ? 'currentColor' : 'none'}
                    style={{
                      color: liked ? `oklch(0.65 0.18 ${themeHue})` : 'oklch(0.5 0.02 260)',
                    }}
                  />
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
