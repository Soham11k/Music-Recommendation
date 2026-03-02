'use client'

import { usePlayer } from '@/lib/player-context'
import Image from 'next/image'
import { Play, Pause, Heart } from 'lucide-react'
import { CanvasVisualizer, FloatingParticles, GlowOrbs } from './visualizer'
import { useRef, useState, useEffect } from 'react'

export function NowPlayingHero() {
  const { currentTrack, isPlaying, togglePlay, themeHue, toggleLike, isLiked } = usePlayer()
  const [imgLoaded, setImgLoaded] = useState(false)
  const prevTrackRef = useRef(currentTrack?.id)
  const [isTransitioning, setIsTransitioning] = useState(false)

  useEffect(() => {
    if (currentTrack?.id !== prevTrackRef.current) {
      setIsTransitioning(true)
      setImgLoaded(false)
      const timer = setTimeout(() => {
        prevTrackRef.current = currentTrack?.id
        setIsTransitioning(false)
      }, 400)
      return () => clearTimeout(timer)
    }
  }, [currentTrack?.id])

  if (!currentTrack) return null

  const liked = isLiked(currentTrack.id)

  return (
    <section
      className="relative w-full overflow-hidden rounded-2xl"
      style={{ minHeight: '380px' }}
    >
      {/* Blurred album art background */}
      <div className="absolute inset-0 z-0">
        <Image
          src={currentTrack.albumArt}
          alt=""
          fill
          className={`object-cover transition-opacity duration-700 ${imgLoaded ? 'opacity-30' : 'opacity-0'}`}
          style={{ filter: 'blur(80px) saturate(1.5)' }}
          onLoad={() => setImgLoaded(true)}
          priority
        />
        {/* Dark overlay for readability */}
        <div
          className="absolute inset-0 transition-colors duration-[1200ms]"
          style={{
            background: `linear-gradient(135deg, oklch(0.06 0.04 ${themeHue} / 0.85) 0%, oklch(0.05 0.02 ${themeHue} / 0.9) 50%, oklch(0.04 0.015 ${themeHue} / 0.95) 100%)`,
          }}
        />
      </div>

      {/* Animated orbs */}
      <GlowOrbs />
      <FloatingParticles />

      {/* Content */}
      <div className="relative z-10 flex flex-col md:flex-row items-center gap-6 md:gap-12 p-6 md:p-10 lg:p-12">
        {/* Album Art Container */}
        <button
          onClick={togglePlay}
          className="relative group shrink-0 focus:outline-none"
          aria-label={isPlaying ? 'Pause' : 'Play'}
        >
          {/* Glow behind art */}
          <div
            className="absolute inset-0 rounded-2xl transition-all duration-700 blur-2xl"
            style={{
              background: `oklch(0.5 0.2 ${themeHue} / ${isPlaying ? 0.35 : 0.15})`,
              transform: `scale(${isPlaying ? 1.15 : 1})`,
            }}
          />
          
          {/* Art wrapper */}
          <div
            className={`relative w-52 h-52 md:w-64 md:h-64 lg:w-72 lg:h-72 overflow-hidden shadow-2xl transition-all duration-[800ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
              isTransitioning ? 'scale-95 opacity-70' : 'scale-100 opacity-100'
            }`}
            style={{
              boxShadow: `0 25px 70px oklch(0.2 0.12 ${themeHue} / 0.45), 0 8px 20px oklch(0 0 0 / 0.3)`,
              borderRadius: isPlaying ? '50%' : '1.25rem',
              animation: isPlaying ? 'spin-slow 25s linear infinite' : 'none',
            }}
          >
            <Image
              src={currentTrack.albumArt}
              alt={currentTrack.album}
              fill
              className="object-cover"
              priority
            />
            {/* Vinyl grooves overlay when spinning */}
            {isPlaying && (
              <>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-[oklch(0.06_0.008_260)] shadow-inner border border-[oklch(0.15_0.01_260)]" />
                </div>
                <div className="absolute inset-0 rounded-full"
                  style={{
                    background: 'repeating-radial-gradient(circle at center, transparent 0px, transparent 8px, oklch(0 0 0 / 0.04) 8px, oklch(0 0 0 / 0.04) 9px)',
                  }}
                />
              </>
            )}
          </div>

          {/* Play/Pause overlay */}
          <div className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${
            isPlaying
              ? 'opacity-0 group-hover:opacity-100 rounded-full'
              : 'opacity-100'
          }`}
            style={{ borderRadius: isPlaying ? '50%' : '1.25rem' }}
          >
            <div className="absolute inset-0 bg-[oklch(0_0_0/0.25)] backdrop-blur-[2px]"
              style={{ borderRadius: 'inherit' }}
            />
            <div
              className="relative w-16 h-16 rounded-full flex items-center justify-center transition-transform duration-200 hover:scale-110 active:scale-95"
              style={{
                background: `oklch(0.65 0.2 ${themeHue})`,
                boxShadow: `0 8px 30px oklch(0.5 0.2 ${themeHue} / 0.4)`,
              }}
            >
              {isPlaying ? (
                <Pause className="w-7 h-7 text-[oklch(0.98_0_0)]" fill="currentColor" />
              ) : (
                <Play className="w-7 h-7 text-[oklch(0.98_0_0)] ml-1" fill="currentColor" />
              )}
            </div>
          </div>
        </button>

        {/* Track Info */}
        <div className={`flex flex-col items-center md:items-start gap-4 text-center md:text-left flex-1 min-w-0 transition-all duration-500 ${
          isTransitioning ? 'opacity-0 translate-y-2' : 'opacity-100 translate-y-0'
        }`}>
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <div
                className="h-1 w-8 rounded-full transition-all duration-700"
                style={{ background: `oklch(0.7 0.2 ${themeHue})` }}
              />
              <p
                className="text-[10px] font-bold uppercase tracking-[0.2em] transition-colors duration-700"
                style={{ color: `oklch(0.7 0.18 ${themeHue})` }}
              >
                Now Playing
              </p>
            </div>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-[1.1] text-balance">
              {currentTrack.title}
            </h1>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              <span className="text-foreground/80 font-medium">{currentTrack.artist}</span>
              <span className="mx-2 text-muted-foreground/30">{'/'}</span>
              <span className="text-muted-foreground/60">{currentTrack.album}</span>
            </p>
          </div>

          {/* Action row */}
          <div className="flex items-center gap-3 mt-1">
            <button
              onClick={(e) => {
                e.stopPropagation()
                toggleLike(currentTrack.id)
              }}
              className="group/like flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-300 border"
              style={{
                borderColor: liked ? `oklch(0.5 0.15 ${themeHue} / 0.5)` : 'oklch(0.25 0.01 260)',
                background: liked ? `oklch(0.15 0.05 ${themeHue} / 0.4)` : 'transparent',
                color: liked ? `oklch(0.75 0.18 ${themeHue})` : 'oklch(0.6 0.02 260)',
              }}
              aria-label={liked ? 'Unlike' : 'Like'}
            >
              <Heart
                className="w-3.5 h-3.5 transition-transform duration-300 group-hover/like:scale-110"
                fill={liked ? 'currentColor' : 'none'}
              />
              {liked ? 'Liked' : 'Like'}
            </button>
          </div>

          {/* Visualizer */}
          <div className="w-full max-w-lg mt-2">
            <CanvasVisualizer />
          </div>
        </div>
      </div>
    </section>
  )
}
