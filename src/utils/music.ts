export const MUSIC_TITLE = "Merry Christmas Please Don't Call, What If I Call, About You — Bleachers, Alex Crichton, & The 1975"

export function formatAudioTime(time: number) {
  if (!Number.isFinite(time) || time < 0) return '--:--'
  const minutes = Math.floor(time / 60)
  const seconds = Math.floor(time % 60)
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}
