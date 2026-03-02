export interface Track {
  id: string
  title: string
  artist: string
  album: string
  albumArt: string
  duration: number // seconds
  themeHue: number // oklch hue for dynamic theming
}

export interface Playlist {
  id: string
  name: string
  description: string
  coverArt: string
  tracks: Track[]
}

export const tracks: Track[] = [
  {
    id: '1',
    title: 'Shattered Reality',
    artist: 'Distorsonic',
    album: 'Crimson Echoes',
    albumArt: '/images/album-1.jpg',
    duration: 234,
    themeHue: 15,
  },
  {
    id: '2',
    title: 'Deep Currents',
    artist: 'Oceanic',
    album: 'Abyssal',
    albumArt: '/images/album-2.jpg',
    duration: 198,
    themeHue: 220,
  },
  {
    id: '3',
    title: 'Golden Hour',
    artist: 'Solaris',
    album: 'Amber Skies',
    albumArt: '/images/album-3.jpg',
    duration: 267,
    themeHue: 55,
  },
  {
    id: '4',
    title: 'Bioluminescence',
    artist: 'Forest Protocol',
    album: 'Emerald Depths',
    albumArt: '/images/album-4.jpg',
    duration: 312,
    themeHue: 155,
  },
  {
    id: '5',
    title: 'Cosmic Drift',
    artist: 'Nebula Theory',
    album: 'Violet Expanse',
    albumArt: '/images/album-5.jpg',
    duration: 289,
    themeHue: 290,
  },
  {
    id: '6',
    title: 'Neon Nights',
    artist: 'Synthwave Collective',
    album: 'Electric Rose',
    albumArt: '/images/album-6.jpg',
    duration: 245,
    themeHue: 340,
  },
  {
    id: '7',
    title: 'Shattered Glass',
    artist: 'Distorsonic',
    album: 'Crimson Echoes',
    albumArt: '/images/album-1.jpg',
    duration: 178,
    themeHue: 15,
  },
  {
    id: '8',
    title: 'Tidal Wave',
    artist: 'Oceanic',
    album: 'Abyssal',
    albumArt: '/images/album-2.jpg',
    duration: 256,
    themeHue: 220,
  },
  {
    id: '9',
    title: 'Sunset Boulevard',
    artist: 'Solaris',
    album: 'Amber Skies',
    albumArt: '/images/album-3.jpg',
    duration: 301,
    themeHue: 55,
  },
  {
    id: '10',
    title: 'Mystic Grove',
    artist: 'Forest Protocol',
    album: 'Emerald Depths',
    albumArt: '/images/album-4.jpg',
    duration: 223,
    themeHue: 155,
  },
  {
    id: '11',
    title: 'Stardust',
    artist: 'Nebula Theory',
    album: 'Violet Expanse',
    albumArt: '/images/album-5.jpg',
    duration: 276,
    themeHue: 290,
  },
  {
    id: '12',
    title: 'Midnight Drive',
    artist: 'Synthwave Collective',
    album: 'Electric Rose',
    albumArt: '/images/album-6.jpg',
    duration: 318,
    themeHue: 340,
  },
]

export const playlists: Playlist[] = [
  {
    id: 'featured',
    name: 'Featured Mix',
    description: 'Curated tracks for your sonic journey',
    coverArt: '/images/album-1.jpg',
    tracks: tracks.slice(0, 6),
  },
  {
    id: 'chill',
    name: 'Deep Focus',
    description: 'Ambient soundscapes for concentration',
    coverArt: '/images/album-2.jpg',
    tracks: [tracks[1], tracks[3], tracks[4], tracks[7], tracks[9], tracks[10]],
  },
  {
    id: 'energy',
    name: 'High Energy',
    description: 'Fuel your workout with high-octane beats',
    coverArt: '/images/album-6.jpg',
    tracks: [tracks[0], tracks[2], tracks[5], tracks[6], tracks[8], tracks[11]],
  },
  {
    id: 'discover',
    name: 'Discover Weekly',
    description: 'Fresh picks based on your taste',
    coverArt: '/images/album-3.jpg',
    tracks: [tracks[2], tracks[4], tracks[5], tracks[8], tracks[10], tracks[11]],
  },
  {
    id: 'night',
    name: 'Late Night',
    description: 'Smooth vibes for the after hours',
    coverArt: '/images/album-5.jpg',
    tracks: [tracks[1], tracks[4], tracks[5], tracks[7], tracks[10], tracks[11]],
  },
  {
    id: 'sunrise',
    name: 'Morning Rise',
    description: 'Start your day with positive energy',
    coverArt: '/images/album-4.jpg',
    tracks: [tracks[2], tracks[3], tracks[8], tracks[9], tracks[0], tracks[6]],
  },
]

export function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60)
  const s = Math.floor(seconds % 60)
  return `${m}:${s.toString().padStart(2, '0')}`
}
