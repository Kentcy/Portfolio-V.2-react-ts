import { useCallback, useMemo, useRef, useState, type ReactNode } from 'react'
import { MusicContext } from './music-context'
import { publicAssetUrl } from '../utils/publicAssetUrl'

const MUSIC_SOURCE = publicAssetUrl('assets/audio/about-music.mp3')

export function MusicProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [playbackError, setPlaybackError] = useState<string | null>(null)

  const togglePlayback = useCallback(async () => {
    const audio = audioRef.current
    if (!audio) return

    if (audio.paused) {
      try {
        await audio.play()
        setPlaybackError(null)
      } catch (error) {
        console.error('Background music could not be played.', error)
        setPlaybackError('Musik tidak dapat diputar. Periksa file atau izin audio browser.')
      }
    } else {
      audio.pause()
    }
  }, [])

  const seekTo = useCallback((time: number) => {
    const audio = audioRef.current
    if (!audio || !Number.isFinite(audio.duration) || audio.duration <= 0) return

    const nextTime = Math.max(0, Math.min(time, audio.duration))
    audio.currentTime = nextTime
    setCurrentTime(nextTime)
  }, [])

  const value = useMemo(
    () => ({ currentTime, duration, isPlaying, playbackError, seekTo, togglePlayback }),
    [currentTime, duration, isPlaying, playbackError, seekTo, togglePlayback],
  )

  return (
    <MusicContext.Provider value={value}>
      <audio
        ref={audioRef}
        src={MUSIC_SOURCE}
        loop
        preload="metadata"
        className="hidden"
        aria-hidden="true"
        onPlay={() => {
          setIsPlaying(true)
          setPlaybackError(null)
        }}
        onPause={() => setIsPlaying(false)}
        onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
        onLoadedMetadata={(event) => setDuration(Number.isFinite(event.currentTarget.duration) ? event.currentTarget.duration : 0)}
        onDurationChange={(event) => setDuration(Number.isFinite(event.currentTarget.duration) ? event.currentTarget.duration : 0)}
        onError={() => {
          setIsPlaying(false)
          setPlaybackError('File musik tidak dapat dimuat.')
        }}
      />
      {children}
    </MusicContext.Provider>
  )
}
