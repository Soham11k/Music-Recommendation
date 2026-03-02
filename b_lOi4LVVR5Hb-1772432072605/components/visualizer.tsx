'use client'

import { usePlayer } from '@/lib/player-context'
import { useEffect, useRef, useMemo, useCallback } from 'react'

export function CanvasVisualizer() {
  const { isPlaying, themeHue } = usePlayer()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animRef = useRef<number>(0)
  const barsRef = useRef<number[]>([])
  const targetBarsRef = useRef<number[]>([])
  const timeRef = useRef(0)

  const BAR_COUNT = 64

  useEffect(() => {
    if (barsRef.current.length === 0) {
      barsRef.current = Array(BAR_COUNT).fill(0.05)
      targetBarsRef.current = Array(BAR_COUNT).fill(0.05)
    }
  }, [])

  const draw = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = window.devicePixelRatio || 1
    const rect = canvas.getBoundingClientRect()
    canvas.width = rect.width * dpr
    canvas.height = rect.height * dpr
    ctx.scale(dpr, dpr)

    const w = rect.width
    const h = rect.height

    ctx.clearRect(0, 0, w, h)

    timeRef.current += 0.016

    // Generate target values
    if (isPlaying) {
      for (let i = 0; i < BAR_COUNT; i++) {
        const noise = Math.sin(timeRef.current * (2 + i * 0.3)) * 0.3 +
                      Math.sin(timeRef.current * (1.5 + i * 0.15)) * 0.25 +
                      Math.cos(timeRef.current * (0.8 + i * 0.08)) * 0.2
        const center = Math.abs(i - BAR_COUNT / 2) / (BAR_COUNT / 2)
        const envelope = 1 - center * 0.6
        targetBarsRef.current[i] = Math.max(0.08, (noise + 0.75) * envelope * 0.5)
      }
    } else {
      for (let i = 0; i < BAR_COUNT; i++) {
        targetBarsRef.current[i] = 0.04 + Math.sin(timeRef.current * 0.5 + i * 0.2) * 0.02
      }
    }

    // Smooth lerp
    const smoothing = isPlaying ? 0.12 : 0.04
    for (let i = 0; i < BAR_COUNT; i++) {
      barsRef.current[i] += (targetBarsRef.current[i] - barsRef.current[i]) * smoothing
    }

    // Draw bars
    const gap = 2
    const barWidth = (w - gap * (BAR_COUNT - 1)) / BAR_COUNT

    for (let i = 0; i < BAR_COUNT; i++) {
      const val = barsRef.current[i]
      const barH = val * h
      const x = i * (barWidth + gap)
      const y = (h - barH) / 2

      const hue = themeHue
      const alpha = isPlaying ? 0.6 + val * 0.4 : 0.2 + val * 0.3
      
      // Create gradient for each bar
      const gradient = ctx.createLinearGradient(x, y, x, y + barH)
      gradient.addColorStop(0, `oklch(0.75 0.2 ${hue} / ${alpha})`)
      gradient.addColorStop(0.5, `oklch(0.65 0.22 ${hue} / ${alpha * 1.1})`)
      gradient.addColorStop(1, `oklch(0.75 0.2 ${hue} / ${alpha})`)

      ctx.fillStyle = gradient
      ctx.beginPath()
      const radius = Math.min(barWidth / 2, barH / 2, 3)
      ctx.roundRect(x, y, barWidth, barH, radius)
      ctx.fill()
    }

    animRef.current = requestAnimationFrame(draw)
  }, [isPlaying, themeHue])

  useEffect(() => {
    animRef.current = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(animRef.current)
  }, [draw])

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-16 md:h-20"
      style={{ imageRendering: 'auto' }}
    />
  )
}

export function FloatingParticles() {
  const { isPlaying, themeHue } = usePlayer()

  const particles = useMemo(() => {
    return Array.from({ length: 30 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: 1.5 + Math.random() * 3.5,
      delay: Math.random() * 8,
      duration: 6 + Math.random() * 8,
      opacity: 0.15 + Math.random() * 0.35,
    }))
  }, [])

  if (!isPlaying) return null

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full animate-float-up"
          style={{
            left: `${p.left}%`,
            bottom: '-5%',
            width: `${p.size}px`,
            height: `${p.size}px`,
            background: `oklch(0.75 0.2 ${themeHue})`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            opacity: p.opacity,
            filter: `blur(${p.size > 3 ? 1 : 0}px)`,
          }}
        />
      ))}
    </div>
  )
}

export function GlowOrbs() {
  const { isPlaying, themeHue } = usePlayer()

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {/* Primary orb */}
      <div
        className={`absolute -top-1/4 -right-1/4 w-[600px] h-[600px] rounded-full transition-opacity duration-1000 ${
          isPlaying ? 'animate-pulse-glow opacity-100' : 'opacity-20'
        }`}
        style={{
          background: `radial-gradient(circle, oklch(0.35 0.15 ${themeHue} / 0.35) 0%, oklch(0.2 0.08 ${themeHue} / 0.08) 50%, transparent 70%)`,
        }}
      />
      {/* Secondary orb */}
      <div
        className={`absolute -bottom-1/4 -left-1/4 w-[450px] h-[450px] rounded-full transition-opacity duration-1000 ${
          isPlaying ? 'animate-pulse-glow opacity-100' : 'opacity-10'
        }`}
        style={{
          background: `radial-gradient(circle, oklch(0.4 0.18 ${themeHue} / 0.25) 0%, transparent 65%)`,
          animationDelay: '2s',
        }}
      />
      {/* Tertiary small accent orb */}
      <div
        className={`absolute top-1/3 left-1/2 w-[200px] h-[200px] rounded-full transition-opacity duration-1000 ${
          isPlaying ? 'animate-float-drift opacity-60' : 'opacity-5'
        }`}
        style={{
          background: `radial-gradient(circle, oklch(0.55 0.2 ${themeHue} / 0.2) 0%, transparent 70%)`,
          animationDelay: '1s',
        }}
      />
    </div>
  )
}

export function AmbientBackground() {
  const { themeHue, isPlaying } = usePlayer()

  return (
    <div className="fixed inset-0 pointer-events-none z-0" aria-hidden="true">
      {/* Top gradient from theme color */}
      <div
        className="absolute top-0 left-0 right-0 h-[50vh] transition-all duration-[1200ms] ease-out"
        style={{
          background: `radial-gradient(ellipse 80% 50% at 50% 0%, oklch(0.12 0.06 ${themeHue} / ${isPlaying ? 0.5 : 0.2}) 0%, transparent 100%)`,
        }}
      />
      {/* Bottom subtle accent */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[30vh] transition-all duration-[1200ms] ease-out"
        style={{
          background: `radial-gradient(ellipse 60% 40% at 50% 100%, oklch(0.1 0.04 ${themeHue} / ${isPlaying ? 0.25 : 0.1}) 0%, transparent 100%)`,
        }}
      />
    </div>
  )
}
