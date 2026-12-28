import { createContext } from 'react'

export interface MusicContextValue {
  currentTime: number
  duration: number
  isPlaying: boolean
  playbackError: string | null
  seekTo: (time: number) => void
  togglePlayback: () => Promise<void>
}

export const MusicContext = createContext<MusicContextValue | null>(null)
