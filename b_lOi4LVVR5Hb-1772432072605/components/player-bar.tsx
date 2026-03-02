'use client'

import { usePlayer } from '@/lib/player-context'
import { formatTime } from '@/lib/music-data'
import Image from 'next/image'
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Shuffle,
  Repeat,
  Repeat1,
  Volume2,
  Volume1,
  VolumeX,
  Heart,
  ListMusic,
  Maximize2,
} from 'lucide-react'
import { Slider } from '@/components/ui/slider'
import { useRef, useState } from 'react'

export function PlayerBar() {
  const {
    currentTrack,
    isPlaying,
    progress,
    volume,
    shuffle,
    repeat,
    togglePlay,
    next,
    previous,
    seek,
    setVolume,
    toggleShuffle,
    toggleRepeat,
    themeHue,
    toggleLike,
    isLiked,
  } = usePlayer()

  const progressBarRef = useRef<HTMLDivElement>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [hoverProgress, setHoverProgress] = useState<number | null>(null)

  if (!currentTrack) return null

  const elapsed = Math.floor(progress * currentTrack.duration)
  const liked = isLiked(currentTrack.id)

  function handleProgressClick(e: React.MouseEvent) {
    if (!progressBarRef.current) return
    const rect = progressBarRef.current.getBoundingClientRect()
    seek((e.clientX - rect.left) / rect.width)
  }

  function handleProgressHover(e: React.MouseEvent) {
    if (!progressBarRef.current) return
    const rect = progressBarRef.current.getBoundingClientRect()
    setHoverProgress((e.clientX - rect.left) / rect.width)
  }

  const VolumeIcon = volume === 0 ? VolumeX : volume < 0.5 ? Volume1 : Volume2

  return (
    <footer
      className="fixed bottom-0 left-0 right-0 z-50 border-t backdrop-blur-2xl transition-all duration-700"
      style={{
        borderColor: `oklch(0.18 0.02 ${themeHue} / 0.4)`,
        background: `linear-gradient(180deg, oklch(0.08 0.015 ${themeHue} / 0.92) 0%, oklch(0.06 0.01 ${themeHue} / 0.97) 100%)`,
      }}
    >
      {/* Progress bar */}
      <div
        ref={progressBarRef}
        className="absolute top-0 left-0 right-0 h-1.5 cursor-pointer group/progress"
        onClick={handleProgressClick}
        onMouseMove={handleProgressHover}
        onMouseLeave={() => setHoverProgress(null)}
      >
        {/* Track background */}
        <div className="absolute inset-0 bg-[oklch(0.2_0.01_260)]" />

        {/* Hover preview */}
        {hoverProgress !== null && (
          <div
            className="absolute top-0 left-0 h-full bg-[oklch(0.3_0.01_260)] transition-none"
            style={{ width: `${hoverProgress * 100}%` }}
          />
        )}

        {/* Filled progress */}
        <div
          className="absolute top-0 left-0 h-full transition-[width] duration-100"
          style={{
            width: `${progress * 100}%`,
            background: `linear-gradient(90deg, oklch(0.55 0.18 ${themeHue}), oklch(0.7 0.22 ${themeHue}))`,
          }}
        />

        {/* Scrub dot */}
        <div
          className="absolute top-1/2 w-3.5 h-3.5 rounded-full opacity-0 group-hover/progress:opacity-100 transition-opacity duration-200 z-10"
          style={{
            left: `${progress * 100}%`,
            transform: 'translate(-50%, -50%)',
            background: `oklch(0.9 0.12 ${themeHue})`,
            boxShadow: `0 0 8px oklch(0.6 0.2 ${themeHue} / 0.5)`,
          }}
        />

        {/* Time tooltip on hover */}
        {hoverProgress !== null && (
          <div
            className="absolute -top-8 px-2 py-1 rounded-md text-[10px] font-medium tabular-nums bg-[oklch(0.15_0.01_260)] text-foreground shadow-lg pointer-events-none"
            style={{
              left: `${hoverProgress * 100}%`,
              transform: 'translateX(-50%)',
            }}
          >
            {formatTime(Math.floor(hoverProgress * currentTrack.duration))}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between px-4 md:px-6 py-3 max-w-full mt-0.5">
        {/* Left: Track info */}
        <div className="flex items-center gap-3 min-w-0 w-[30%] md:w-1/4">
          <div
            className={`relative w-12 h-12 rounded-xl overflow-hidden shrink-0 shadow-lg transition-all duration-500 ${
              isPlaying ? 'animate-breathe' : ''
            }`}
            style={{
              boxShadow: `0 4px 20px oklch(0.25 0.1 ${themeHue} / 0.35)`,
            }}
          >
            <Image
              src={currentTrack.albumArt}
              alt={currentTrack.album}
              fill
              className="object-cover"
            />
          </div>
          <div className="min-w-0 flex-1 hidden sm:block">
            <p
              className="text-sm font-semibold truncate transition-colors duration-500"
              style={{ color: `oklch(0.88 0.08 ${themeHue})` }}
            >
              {currentTrack.title}
            </p>
            <p className="text-[11px] truncate text-muted-foreground/50">
              {currentTrack.artist}
            </p>
          </div>
          <button
            onClick={() => toggleLike(currentTrack.id)}
            className="shrink-0 hidden sm:flex items-center justify-center w-8 h-8 rounded-full transition-all duration-300 hover:bg-[oklch(0.15_0.01_260)]"
            aria-label={liked ? 'Unlike' : 'Like'}
          >
            <Heart
              className={`w-4 h-4 transition-all duration-300 ${liked ? 'scale-110' : 'text-muted-foreground/40 hover:text-muted-foreground'}`}
              fill={liked ? 'currentColor' : 'none'}
              style={liked ? { color: `oklch(0.65 0.2 ${themeHue})` } : {}}
            />
          </button>
        </div>

        {/* Center: Controls */}
        <div className="flex flex-col items-center gap-1.5 w-[40%] md:w-2/4">
          <div className="flex items-center gap-2 md:gap-4">
            <button
              onClick={toggleShuffle}
              className={`hidden sm:flex items-center justify-center w-8 h-8 rounded-full transition-all duration-300 ${
                shuffle ? '' : 'text-muted-foreground/40 hover:text-muted-foreground hover:bg-[oklch(0.15_0.01_260)]'
              }`}
              style={shuffle ? {
                color: `oklch(0.7 0.18 ${themeHue})`,
                background: `oklch(0.15 0.03 ${themeHue} / 0.4)`,
              } : {}}
              aria-label="Toggle shuffle"
            >
              <Shuffle className="w-4 h-4" />
            </button>

            <button
              onClick={previous}
              className="flex items-center justify-center w-9 h-9 rounded-full text-muted-foreground/60 hover:text-foreground hover:bg-[oklch(0.15_0.01_260)] transition-all duration-200 active:scale-90"
              aria-label="Previous track"
            >
              <SkipBack className="w-4.5 h-4.5" fill="currentColor" />
            </button>

            <button
              onClick={togglePlay}
              className="w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95"
              style={{
                background: `oklch(0.65 0.2 ${themeHue})`,
                boxShadow: `0 4px 20px oklch(0.4 0.18 ${themeHue} / 0.4)`,
              }}
              aria-label={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? (
                <Pause className="w-5 h-5 text-[oklch(0.98_0_0)]" fill="currentColor" />
              ) : (
                <Play className="w-5 h-5 text-[oklch(0.98_0_0)] ml-0.5" fill="currentColor" />
              )}
            </button>

            <button
              onClick={next}
              className="flex items-center justify-center w-9 h-9 rounded-full text-muted-foreground/60 hover:text-foreground hover:bg-[oklch(0.15_0.01_260)] transition-all duration-200 active:scale-90"
              aria-label="Next track"
            >
              <SkipForward className="w-4.5 h-4.5" fill="currentColor" />
            </button>

            <button
              onClick={toggleRepeat}
              className={`hidden sm:flex items-center justify-center w-8 h-8 rounded-full transition-all duration-300 ${
                repeat !== 'off' ? '' : 'text-muted-foreground/40 hover:text-muted-foreground hover:bg-[oklch(0.15_0.01_260)]'
              }`}
              style={repeat !== 'off' ? {
                color: `oklch(0.7 0.18 ${themeHue})`,
                background: `oklch(0.15 0.03 ${themeHue} / 0.4)`,
              } : {}}
              aria-label={`Repeat: ${repeat}`}
            >
              {repeat === 'one' ? (
                <Repeat1 className="w-4 h-4" />
              ) : (
                <Repeat className="w-4 h-4" />
              )}
            </button>
          </div>

          {/* Time stamps */}
          <div className="hidden md:flex items-center gap-2 text-[10px] tabular-nums text-muted-foreground/40 font-medium">
            <span className="w-8 text-right">{formatTime(elapsed)}</span>
            <div
              className="w-1 h-1 rounded-full"
              style={{ background: `oklch(0.4 0.1 ${themeHue})` }}
            />
            <span className="w-8">{formatTime(currentTrack.duration)}</span>
          </div>
        </div>

        {/* Right: Volume + extras */}
        <div className="flex items-center justify-end gap-2 w-[30%] md:w-1/4">
          <button
            className="hidden lg:flex items-center justify-center w-8 h-8 rounded-full text-muted-foreground/40 hover:text-muted-foreground hover:bg-[oklch(0.15_0.01_260)] transition-all duration-200"
            aria-label="Queue"
          >
            <ListMusic className="w-4 h-4" />
          </button>

          <div className="hidden md:flex items-center gap-2 w-32">
            <button
              onClick={() => setVolume(volume === 0 ? 0.75 : 0)}
              className="flex items-center justify-center w-8 h-8 rounded-full text-muted-foreground/40 hover:text-muted-foreground hover:bg-[oklch(0.15_0.01_260)] transition-all duration-200"
              aria-label={volume === 0 ? 'Unmute' : 'Mute'}
            >
              <VolumeIcon className="w-4 h-4" />
            </button>
            <Slider
              value={[volume * 100]}
              max={100}
              step={1}
              onValueChange={([v]) => setVolume(v / 100)}
              className="flex-1"
              aria-label="Volume"
            />
          </div>

          <button
            className="hidden lg:flex items-center justify-center w-8 h-8 rounded-full text-muted-foreground/40 hover:text-muted-foreground hover:bg-[oklch(0.15_0.01_260)] transition-all duration-200"
            aria-label="Fullscreen"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  )
}
