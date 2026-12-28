import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, type Variants } from 'framer-motion'
import { ArrowUpRight, Check, Copy } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

const socials = [
  { name: 'GitHub', href: 'https://github.com/Kentcy' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/muhamad-farhan-kentcy/' },
  { name: 'Instagram', href: 'https://www.instagram.com/farhanfrisia.id?igsh=c3UyM2kyMnpmYzVo' },
  { name: 'Discord', href: 'https://discord.com/users/902901601549815808' },
]

const staggerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.075, delayChildren: 0.08 } },
}

const revealVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.38, ease: 'easeOut' } },
}

export default function Footer() {
  const location = useLocation()
  const isLandingPage = location.pathname === '/'
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle')
  const [contactHighlighted, setContactHighlighted] = useState(false)
  const copyTimer = useRef<number | null>(null)
  const highlightTimer = useRef<number | null>(null)
  const copied = copyStatus === 'copied'

  useEffect(() => () => {
    if (copyTimer.current !== null) window.clearTimeout(copyTimer.current)
    if (highlightTimer.current !== null) window.clearTimeout(highlightTimer.current)
  }, [])

  useEffect(() => {
    if (location.pathname !== '/' || location.hash !== '#contact') return
    const handleContactArrival = () => {
      setContactHighlighted(true)
      if (highlightTimer.current !== null) window.clearTimeout(highlightTimer.current)
      highlightTimer.current = window.setTimeout(() => {
        setContactHighlighted(false)
        highlightTimer.current = null
      }, 1500)
    }

    window.addEventListener('portfolio:contact-arrived', handleContactArrival)
    return () => window.removeEventListener('portfolio:contact-arrived', handleContactArrival)
  }, [location.hash, location.pathname])

  async function copyEmail() {
    let nextStatus: 'copied' | 'error'
    try {
      await navigator.clipboard.writeText('farhangentong6@gmail.com')
      nextStatus = 'copied'
    } catch (error) {
      console.error('Email could not be copied.', error)
      nextStatus = 'error'
    }

    if (copyTimer.current !== null) window.clearTimeout(copyTimer.current)
    setCopyStatus(nextStatus)
    copyTimer.current = window.setTimeout(() => {
      setCopyStatus('idle')
      copyTimer.current = null
    }, 2000)
  }

  return (
    <motion.footer
      id="contact"
      initial={{ opacity: 0, y: 28, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`mx-auto w-full max-w-5xl scroll-mt-12 px-4 pb-28 pt-16 md:pb-10 md:pt-20 ${isLandingPage ? 'md:pl-24' : ''}`}
    >
      <div className="theme-color-surface relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white/80 px-6 py-8 shadow-sm dark:border-slate-700/80 dark:bg-slate-800/70 sm:px-8 sm:py-9">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-500/70 to-transparent" />
        <AnimatePresence>
          {contactHighlighted && (
            <motion.span
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.99 }}
              animate={{ opacity: [0, 0.9, 0], scale: [0.99, 1, 1.01] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5, ease: 'easeInOut' }}
              className="pointer-events-none absolute inset-0 z-0 rounded-3xl border-2 border-indigo-400/50"
              style={{ boxShadow: '0 0 26px rgba(99, 102, 241, 0.2)' }}
            />
          )}
        </AnimatePresence>

        <motion.div
          variants={staggerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          className="relative z-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-center"
        >
          <motion.div variants={staggerVariants} className="space-y-1">
            <motion.p variants={revealVariants} className="text-xs font-semibold uppercase tracking-[0.25em] text-indigo-600 dark:text-indigo-400">Contact</motion.p>
            <motion.div variants={revealVariants}>
              <Link to="/#contact" className="inline-block text-3xl font-bold tracking-tight text-slate-900 transition-colors hover:text-indigo-600 dark:text-white dark:hover:text-indigo-400">Mari Terhubung</Link>
            </motion.div>
            <motion.p variants={revealVariants} className="text-sm text-slate-600 dark:text-slate-400">Kabupaten Bogor, Indonesia</motion.p>
            <motion.div variants={revealVariants} className="flex flex-wrap items-center gap-2 pt-2 text-sm">
              <a href="mailto:farhangentong6@gmail.com" className="font-medium text-slate-700 transition hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400">farhangentong6@gmail.com</a>
              <span className="relative inline-flex">
                <motion.button
                  type="button"
                  onClick={copyEmail}
                  whileTap={{ scale: 0.92 }}
                  animate={{ scale: copied ? [1, 1.1, 1] : 1 }}
                  transition={copied ? { type: 'spring', stiffness: 460, damping: 18 } : { duration: 0.2 }}
                  aria-live="polite"
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${copied ? 'border-emerald-200 bg-emerald-50 text-emerald-600 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-400' : copyStatus === 'error' ? 'border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/15 dark:text-rose-300' : 'border-slate-300 text-slate-600 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 dark:border-slate-600 dark:text-slate-300 dark:hover:border-indigo-400 dark:hover:bg-indigo-500/10 dark:hover:text-indigo-300'}`}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={copyStatus}
                      initial={{ opacity: 0, y: 5, scale: 0.85 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -4, scale: 0.9 }}
                      transition={{ duration: 0.16 }}
                      className="inline-flex items-center gap-1.5"
                    >
                      {copied ? <Check size={14} /> : <Copy size={14} />}
                      {copied ? 'Disalin!' : copyStatus === 'error' ? 'Gagal menyalin' : 'Salin'}
                    </motion.span>
                  </AnimatePresence>
                </motion.button>
                <AnimatePresence>
                  {copyStatus !== 'idle' && (
                    <motion.span
                      role="status"
                      initial={{ opacity: 0, y: 6, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -4, scale: 0.96 }}
                      transition={{ duration: 0.2, ease: 'easeOut' }}
                      className={`absolute bottom-full left-1/2 z-20 mb-2 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-[11px] font-medium text-white shadow-lg ${copied ? 'bg-emerald-600' : 'bg-rose-600'}`}
                    >
                      {copied ? 'Email tersalin!' : 'Tidak dapat menyalin email.'}
                    </motion.span>
                  )}
                </AnimatePresence>
              </span>
            </motion.div>
          </motion.div>

          <motion.div variants={staggerVariants} className="flex flex-wrap gap-3 sm:justify-end">
            {socials.map(({ name, href }) => (
              <motion.a
                key={name}
                variants={revealVariants}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 420, damping: 26 }}
                className="inline-flex items-center justify-center rounded-xl border border-slate-200/90 bg-white/70 px-4 py-2.5 text-sm font-medium text-slate-600 shadow-sm transition-colors duration-200 hover:border-indigo-400 hover:bg-indigo-50 hover:text-indigo-700 hover:shadow-md dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:border-indigo-400 dark:hover:bg-indigo-500/15 dark:hover:text-indigo-300"
              >
                {name}<ArrowUpRight size={14} className="ml-1" />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        <motion.div variants={revealVariants} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.2 }} className="relative z-10 mt-8 border-t border-slate-200/80 pt-6 dark:border-slate-700/80">
          <p className="text-xs text-slate-500 dark:text-slate-400">© 2026 Muhamad Farhan. All rights reserved.</p>
        </motion.div>
      </div>
    </motion.footer>
  )
}
