import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FolderKanban, House, Mail, Moon, Pause, Play, Sun, UserRound, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { useMusic } from '../context/useMusic'
import { formatAudioTime, MUSIC_TITLE } from '../utils/music'

const links = [
  { id: 'home', label: 'Home', icon: House, href: '#home', page: '/#home' },
  { id: 'about', label: 'About', icon: UserRound, href: '#about', page: '/about' },
  { id: 'projects', label: 'Projects', icon: FolderKanban, href: '#projects', page: '/projects' },
  { id: 'contact', label: 'Contact', icon: Mail, href: '#contact', page: '/#contact' },
]

export default function Navbar() {
  const location = useLocation()
  const isLandingPage = location.pathname === '/'
  const { currentTime, duration, isPlaying, playbackError, seekTo, togglePlayback } = useMusic()
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))
  const [activeSection, setActiveSection] = useState('home')
  const [musicPanelOpen, setMusicPanelOpen] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  useEffect(() => {
    if (!isLandingPage) {
      return
    }

    const sectionIds = links.map((link) => link.id)
    let frame = 0
    const updateActiveSection = () => {
      frame = 0
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80) {
        setActiveSection('contact')
        return
      }

      const activationLine = window.innerHeight * 0.35
      let activeId = 'home'
      for (const id of sectionIds) {
        const section = document.getElementById(id)
        if (section && section.getBoundingClientRect().top <= activationLine) activeId = id
      }
      setActiveSection(activeId)
    }
    const scheduleUpdate = () => {
      if (frame === 0) frame = window.requestAnimationFrame(updateActiveSection)
    }

    scheduleUpdate()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)

    return () => {
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      if (frame !== 0) window.cancelAnimationFrame(frame)
    }
  }, [isLandingPage])

  function isLinkActive(id: string) {
    if (isLandingPage) return activeSection === id
    if (location.pathname === '/about') return id === 'about'
    if (location.pathname === '/projects') return id === 'projects'
    return id === 'home'
  }

  return (
    <>
      <header className="theme-color-surface sticky top-0 z-30 border-b border-slate-200/70 bg-slate-50/85 backdrop-blur-md dark:border-slate-800/70 dark:bg-slate-900/85">
        <div className={`mx-auto flex max-w-5xl items-center justify-between px-4 py-4 ${isLandingPage ? 'md:pl-24' : ''}`}>
          <Link to="/#home" className="text-base font-bold tracking-tight text-slate-900 dark:text-white">Muhamad Farhan</Link>
          <button
            type="button"
            onClick={() => setDark((value) => !value)}
            aria-label="Toggle Dark/Light Mode"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            {dark ? <Sun size={17} /> : <Moon size={17} />}
          </button>
        </div>
      </header>

      {isLandingPage && (
        <nav aria-label="Navigasi section landing page" className="theme-color-surface fixed left-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-2 rounded-2xl border border-slate-200/80 bg-white/90 p-2 shadow-lg backdrop-blur-md dark:border-slate-700/80 dark:bg-slate-800/90 md:flex">
          {links.map(({ id, label, icon: Icon, href }) => {
            const active = activeSection === id
            return (
              <Link
                key={id}
                to={`/${href}`}
                aria-label={label}
                aria-current={active ? 'location' : undefined}
                title={label}
                onClick={() => {
                  setActiveSection(id)
                  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
                }}
                className={`relative flex h-10 w-10 items-center justify-center rounded-xl transition ${active ? 'text-white' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-white'}`}
              >
                {active && <motion.span layoutId="sidebar-active-indicator" transition={{ type: 'spring', stiffness: 500, damping: 36 }} className="absolute inset-0 rounded-xl bg-indigo-600" />}
                <span className="relative z-10"><Icon size={19} strokeWidth={1.8} /></span>
              </Link>
            )
          })}
          <span aria-hidden="true" className="my-1 h-px w-8 bg-slate-200 dark:bg-slate-700" />
          <div
            className="group relative"
            onMouseEnter={() => setMusicPanelOpen(true)}
            onMouseLeave={() => setMusicPanelOpen(false)}
            onFocus={() => setMusicPanelOpen(true)}
            onBlur={(event) => {
              const nextTarget = event.relatedTarget
              if (!(nextTarget instanceof Node) || !event.currentTarget.contains(nextTarget)) setMusicPanelOpen(false)
            }}
          >
            <button
              type="button"
              onClick={() => {
                void togglePlayback()
                setMusicPanelOpen(true)
              }}
              aria-label={isPlaying ? 'Jeda musik' : 'Putar musik'}
              aria-expanded={musicPanelOpen}
              className={`relative flex h-10 w-10 items-center justify-center rounded-xl transition ${isPlaying ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300' : 'text-slate-600 hover:bg-slate-100 hover:text-indigo-600 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-indigo-300'}`}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span key={isPlaying ? 'pause' : 'play'} initial={{ opacity: 0, scale: 0.75 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.75 }} transition={{ duration: 0.15 }}>
                  {isPlaying ? <Pause size={17} /> : <Play size={17} />}
                </motion.span>
              </AnimatePresence>
              {isPlaying && (
                <span aria-hidden="true" className="absolute bottom-1 right-1 flex h-2.5 items-end gap-px">
                  {[0, 1, 2].map((bar) => (
                    <motion.span
                      key={bar}
                      animate={{ scaleY: [0.35, 1, 0.5] }}
                      transition={{ duration: 0.55, delay: bar * 0.1, repeat: Infinity, ease: 'easeInOut' }}
                      className="h-2 w-0.5 origin-bottom rounded-full bg-indigo-500 dark:bg-indigo-300"
                    />
                  ))}
                </span>
              )}
            </button>
            <AnimatePresence>
              {musicPanelOpen && (
                <motion.div
                  initial={{ opacity: 0, x: -8, scale: 0.97 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -6, scale: 0.97 }}
                  transition={{ duration: 0.18, ease: 'easeOut' }}
                  className="absolute left-full top-1/2 z-50 w-64 -translate-y-1/2 pl-3"
                >
                  <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xl dark:border-slate-700 dark:bg-slate-800">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-indigo-600 dark:text-indigo-400">Now Playing</p>
                        <p className="mt-1 text-xs font-semibold leading-relaxed text-slate-800 dark:text-slate-100">{MUSIC_TITLE}</p>
                      </div>
                      <button type="button" aria-label="Tutup kontrol musik" onClick={() => setMusicPanelOpen(false)} className="rounded-md p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-700 dark:hover:text-white">
                        <X size={14} />
                      </button>
                    </div>
                    <div className="mt-3 flex items-center gap-2 text-[10px] tabular-nums text-slate-500 dark:text-slate-400">
                      <span>{formatAudioTime(currentTime)}</span>
                      <input
                        type="range"
                        aria-label="Posisi lagu"
                        min={0}
                        max={duration || 0}
                        step={1}
                        value={duration ? Math.min(currentTime, duration) : 0}
                        disabled={!duration}
                        onChange={(event) => seekTo(Number(event.currentTarget.value))}
                        className="h-1 min-w-0 flex-1 cursor-pointer accent-indigo-600 disabled:cursor-not-allowed"
                      />
                      <span>{formatAudioTime(duration)}</span>
                    </div>
                    {playbackError && <p role="alert" className="mt-2 text-[11px] text-rose-600 dark:text-rose-400">{playbackError}</p>}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>
      )}

      <nav aria-label="Navigasi Utama Mobile" className="theme-color-surface fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-1 rounded-2xl border border-slate-200/80 bg-white/90 px-2.5 py-2 shadow-lg backdrop-blur-md dark:border-slate-700/80 dark:bg-slate-800/90 md:hidden">
        {links.map(({ id, label, icon: Icon, href, page }) => {
          const active = isLinkActive(id)
          return (
            <Link
              key={id}
              to={isLandingPage ? `/${href}` : page}
              aria-current={active ? 'page' : undefined}
              onClick={() => {
                if (!isLandingPage) return
                setActiveSection(id)
                document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
              }}
              className={`flex min-w-[3.4rem] flex-col items-center gap-0.5 rounded-xl px-2.5 py-1.5 text-[11px] font-medium transition ${active ? 'bg-indigo-600 text-white' : 'text-slate-600 dark:text-slate-300'}`}
            >
              <Icon size={16} strokeWidth={1.8} />
              <span>{label}</span>
            </Link>
          )
        })}
      </nav>
    </>
  )
}
