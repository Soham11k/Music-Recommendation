'use client'

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  useRef,
  type ReactNode,
} from 'react'
import { tracks, type Track, type Playlist, playlists } from '@/lib/music-data'

interface PlayerState {
  currentTrack: Track | null
  isPlaying: boolean
  progress: number
  volume: number
  queue: Track[]
  currentPlaylist: Playlist | null
  shuffle: boolean
  repeat: 'off' | 'all' | 'one'
  themeHue: number
  liked: Set<string>
}

interface PlayerContextType extends Omit<PlayerState, 'liked'> {
  play: (track?: Track, playlist?: Playlist) => void
  pause: () => void
  togglePlay: () => void
  next: () => void
  previous: () => void
  seek: (progress: number) => void
  setVolume: (volume: number) => void
  toggleShuffle: () => void
  toggleRepeat: () => void
  selectPlaylist: (playlist: Playlist) => void
  toggleLike: (trackId: string) => void
  isLiked: (trackId: string) => boolean
}

const PlayerContext = createContext<PlayerContextType | null>(null)

export function usePlayer() {
  const ctx = useContext(PlayerContext)
  if (!ctx) throw new Error('usePlayer must be used within PlayerProvider')
  return ctx
}

function lerpHue(from: number, to: number, t: number): number {
  let diff = to - from
  if (diff > 180) diff -= 360
  if (diff < -180) diff += 360
  let result = from + diff * t
  if (result < 0) result += 360
  if (result >= 360) result -= 360
  return result
}

export function PlayerProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PlayerState>({
    currentTrack: tracks[0],
    isPlaying: false,
    progress: 0,
    volume: 0.75,
    queue: tracks.slice(0, 6),
    currentPlaylist: playlists[0],
    shuffle: false,
    repeat: 'off',
    themeHue: tracks[0].themeHue,
    liked: new Set<string>(),
  })

  const progressRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const hueAnimRef = useRef<number | null>(null)
  const currentHueRef = useRef(state.themeHue)
  const targetHueRef = useRef(state.themeHue)

  // Smooth hue transition animation
  useEffect(() => {
    targetHueRef.current = state.themeHue
    
    if (hueAnimRef.current) cancelAnimationFrame(hueAnimRef.current)
    
    const startHue = currentHueRef.current
    const startTime = performance.now()
    const duration = 1200

    function animate(now: number) {
      const elapsed = now - startTime
      const t = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - t, 3) // ease-out cubic
      
      const hue = lerpHue(startHue, targetHueRef.current, eased)
      currentHueRef.current = hue
      document.documentElement.style.setProperty('--theme-hue', String(Math.round(hue)))
      
      if (t < 1) {
        hueAnimRef.current = requestAnimationFrame(animate)
      }
    }

    hueAnimRef.current = requestAnimationFrame(animate)
    return () => {
      if (hueAnimRef.current) cancelAnimationFrame(hueAnimRef.current)
    }
  }, [state.themeHue])

  // Progress ticker
  useEffect(() => {
    if (state.isPlaying && state.currentTrack) {
      progressRef.current = setInterval(() => {
        setState((prev) => {
          const step = 1 / (prev.currentTrack?.duration ?? 240) / 10
          const newProgress = prev.progress + step
          if (newProgress >= 1) return prev
          return { ...prev, progress: newProgress }
        })
      }, 100)
    } else if (progressRef.current) {
      clearInterval(progressRef.current)
    }
    return () => {
      if (progressRef.current) clearInterval(progressRef.current)
    }
  }, [state.isPlaying, state.currentTrack?.id])

  // Auto-advance
  useEffect(() => {
    if (state.progress >= 1 && state.isPlaying) {
      if (state.repeat === 'one') {
        setState((prev) => ({ ...prev, progress: 0 }))
      } else {
        nextTrack()
      }
    }
  }, [state.progress])

  const play = useCallback((track?: Track, playlist?: Playlist) => {
    if (track) {
      setState((prev) => ({
        ...prev,
        currentTrack: track,
        isPlaying: true,
        progress: 0,
        themeHue: track.themeHue,
        queue: playlist?.tracks ?? prev.queue,
        currentPlaylist: playlist ?? prev.currentPlaylist,
      }))
    } else {
      setState((prev) => ({ ...prev, isPlaying: true }))
    }
  }, [])

  const pause = useCallback(() => {
    setState((prev) => ({ ...prev, isPlaying: false }))
  }, [])

  const togglePlay = useCallback(() => {
    setState((prev) => ({ ...prev, isPlaying: !prev.isPlaying }))
  }, [])

  const nextTrack = useCallback(() => {
    setState((prev) => {
      const currentIdx = prev.queue.findIndex((t) => t.id === prev.currentTrack?.id)
      let nextIdx: number
      if (prev.shuffle) {
        do {
          nextIdx = Math.floor(Math.random() * prev.queue.length)
        } while (nextIdx === currentIdx && prev.queue.length > 1)
      } else {
        nextIdx = currentIdx + 1
      }
      if (nextIdx >= prev.queue.length) {
        if (prev.repeat === 'off') {
          return { ...prev, isPlaying: false, progress: 0 }
        }
        nextIdx = 0
      }
      const nextT = prev.queue[nextIdx]
      return {
        ...prev,
        currentTrack: nextT,
        progress: 0,
        themeHue: nextT.themeHue,
      }
    })
  }, [])

  const previous = useCallback(() => {
    setState((prev) => {
      if (prev.progress > 0.05) {
        return { ...prev, progress: 0 }
      }
      const currentIdx = prev.queue.findIndex((t) => t.id === prev.currentTrack?.id)
      const prevIdx = currentIdx <= 0 ? prev.queue.length - 1 : currentIdx - 1
      const prevT = prev.queue[prevIdx]
      return {
        ...prev,
        currentTrack: prevT,
        progress: 0,
        themeHue: prevT.themeHue,
      }
    })
  }, [])

  const seek = useCallback((progress: number) => {
    setState((prev) => ({ ...prev, progress: Math.max(0, Math.min(1, progress)) }))
  }, [])

  const setVolume = useCallback((volume: number) => {
    setState((prev) => ({ ...prev, volume: Math.max(0, Math.min(1, volume)) }))
  }, [])

  const toggleShuffle = useCallback(() => {
    setState((prev) => ({ ...prev, shuffle: !prev.shuffle }))
  }, [])

  const toggleRepeat = useCallback(() => {
    setState((prev) => ({
      ...prev,
      repeat: prev.repeat === 'off' ? 'all' : prev.repeat === 'all' ? 'one' : 'off',
    }))
  }, [])

  const selectPlaylist = useCallback((playlist: Playlist) => {
    setState((prev) => ({
      ...prev,
      currentPlaylist: playlist,
      queue: playlist.tracks,
    }))
  }, [])

  const toggleLike = useCallback((trackId: string) => {
    setState((prev) => {
      const next = new Set(prev.liked)
      if (next.has(trackId)) {
        next.delete(trackId)
      } else {
        next.add(trackId)
      }
      return { ...prev, liked: next }
    })
  }, [])

  const isLiked = useCallback((trackId: string) => {
    return state.liked.has(trackId)
  }, [state.liked])

  return (
    <PlayerContext.Provider
      value={{
        currentTrack: state.currentTrack,
        isPlaying: state.isPlaying,
        progress: state.progress,
        volume: state.volume,
        queue: state.queue,
        currentPlaylist: state.currentPlaylist,
        shuffle: state.shuffle,
        repeat: state.repeat,
        themeHue: state.themeHue,
        play,
        pause,
        togglePlay,
        next: nextTrack,
        previous,
        seek,
        setVolume,
        toggleShuffle,
        toggleRepeat,
        selectPlaylist,
        toggleLike,
        isLiked,
      }}
    >
      {children}
    </PlayerContext.Provider>
  )
}
