'use client'

import { PlayerProvider } from '@/lib/player-context'
import { Sidebar } from '@/components/sidebar'
import { NowPlayingHero } from '@/components/now-playing-hero'
import { PlaylistBrowser } from '@/components/playlist-browser'
import { TrackList } from '@/components/track-list'
import { PlayerBar } from '@/components/player-bar'
import { MobileHeader } from '@/components/mobile-header'
import { AmbientBackground } from '@/components/visualizer'

export default function Home() {
  return (
    <PlayerProvider>
      <div className="flex h-dvh w-full overflow-hidden bg-background">
        {/* Ambient reactive background glow */}
        <AmbientBackground />

        {/* Sidebar (desktop) */}
        <Sidebar />

        {/* Main content area */}
        <main className="relative z-10 flex-1 flex flex-col min-w-0 overflow-hidden">
          {/* Mobile header */}
          <MobileHeader />

          {/* Scrollable content */}
          <div className="flex-1 overflow-y-auto px-4 md:px-8 lg:px-10 py-4 md:py-6">
            <NowPlayingHero />
            <PlaylistBrowser />
            <TrackList />
          </div>
        </main>

        {/* Bottom player bar */}
        <PlayerBar />
      </div>
    </PlayerProvider>
  )
}
