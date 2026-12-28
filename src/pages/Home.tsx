import { useEffect, useState } from 'react'
import { ArrowRight, Download, MoveRight } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import ProjectCard from '../components/ProjectCard'
import { projects } from '../data/projects'
import { publicAssetUrl } from '../utils/publicAssetUrl'

const featuredProjects = projects.filter((project) => project.featured)

export default function Home() {
  const location = useLocation()
  const [profileActive, setProfileActive] = useState(false)
  const [aboutPhotoColor, setAboutPhotoColor] = useState(false)

  useEffect(() => {
    if (location.pathname !== '/' || location.hash !== '#contact') return
    const contact = document.getElementById('contact')
    if (!contact) return
    let frame = 0
    let settleTimer: number | null = null
    let didSignalArrival = false
    const signalArrival = () => {
      if (didSignalArrival) return
      const bounds = contact.getBoundingClientRect()
      if (bounds.top >= window.innerHeight || bounds.bottom <= 0) return
      didSignalArrival = true
      window.dispatchEvent(new Event('portfolio:contact-arrived'))
    }
    const handleScroll = () => {
      if (settleTimer !== null) window.clearTimeout(settleTimer)
      settleTimer = window.setTimeout(signalArrival, 160)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    frame = window.requestAnimationFrame(() => {
      contact.scrollIntoView({ behavior: 'smooth', block: 'start' })
      handleScroll()
    })
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', handleScroll)
      if (settleTimer !== null) window.clearTimeout(settleTimer)
    }
  }, [location.hash, location.pathname])

  return (
    <main className="mx-auto max-w-5xl px-4 pb-24 sm:px-6 md:pb-0 md:pl-24">
      <motion.section
        id="home"
        initial={{ opacity: 0, y: 22, scale: 0.985 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: false, amount: 0.25 }}
        transition={{ duration: 0.65, ease: 'easeOut' }}
        className="flex min-h-[calc(100svh-4rem)] items-center py-12"
      >
        <div className="grid w-full grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-12">
          <div className="order-2 space-y-5 md:order-1 md:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-indigo-600 dark:text-indigo-400">MUHAMAD FARHAN</p>
            <h1 className="text-3xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-5xl">Front-End Web Developer &amp; UI/UX Enthusiast</h1>
            <p className="max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300">Mahasiswa Sistem Informasi (Semester 5, FINKOM UNBIN) asal Kota Bogor yang berfokus membangun antarmuka web modern, responsif, dan terus berkembang menuju Full-Stack Developer.</p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link to="/projects" className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-slate-950">Lihat Projects <MoveRight size={16} /></Link>
              <Link to="/#contact" className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700">Hubungi Saya</Link>
              <a href={publicAssetUrl('assets/cv/CV_Muhamad_Farhan.pdf')} download="CV_Muhamad_Farhan.pdf" className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-transparent px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"><Download size={16} /> Download CV</a>
            </div>
          </div>
          <div className="order-1 flex justify-center md:order-2 md:col-span-5 md:justify-end">
            <div className="relative w-56 sm:w-64 md:w-72">
              <motion.button
                type="button"
                aria-label="Ubah efek foto profil"
                aria-pressed={profileActive}
                onClick={() => setProfileActive((value) => !value)}
                whileHover={{ scale: 1.035, rotate: 1 }}
                whileTap={{ scale: 0.96, rotate: -1.5 }}
                animate={{ boxShadow: profileActive ? '0 16px 42px rgba(79, 70, 229, 0.28)' : '0 12px 30px rgba(15, 23, 42, 0.13)' }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className={`block w-full overflow-hidden rounded-full border-2 bg-slate-200 dark:bg-slate-800 ${profileActive ? 'border-indigo-500' : 'border-slate-200 dark:border-slate-800'}`}
              >
                <img src={publicAssetUrl('assets/img/profile.jpg')} alt="Foto Profil Muhamad Farhan" className={`aspect-square w-full object-cover transition duration-500 hover:grayscale-0 ${profileActive ? '' : 'grayscale'}`} />
              </motion.button>
              <span className="absolute bottom-3 right-0 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 shadow dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"> kabupaten bogor, Indonesia</span>
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section
        id="about"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.1 }}
        transition={{ duration: 0.55 }}
        className="flex min-h-[70svh] scroll-mt-20 items-center border-t border-slate-200/80 py-16 dark:border-slate-800/80"
      >
        <div className="grid w-full grid-cols-1 items-center gap-10 md:grid-cols-12">
          <div className="space-y-5 md:col-span-7">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">About Me</h2>
            <div className="mb-4 h-1 w-16 rounded-full bg-indigo-600" />
            <p className="max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300">Catatan singkat perjalanan saya sebagai mahasiswa Sistem Informasi yang merakit antarmuka web bersih lewat front-end dan UI/UX, sembari melangkah ke full-stack dan tetap membumi di ruang organisasi serta aksi sosial.</p>
            <Link to="/about" className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700">Learn More <ArrowRight size={16} /></Link>
          </div>
          <div className="md:col-span-5 md:mt-4">
            <motion.button
              type="button"
              onClick={() => setAboutPhotoColor((value) => !value)}
              aria-label={aboutPhotoColor ? 'Ubah foto menjadi hitam-putih' : 'Tampilkan foto berwarna'}
              aria-pressed={aboutPhotoColor}
              whileHover={{ scale: 1.03, y: -4, boxShadow: '0 18px 36px rgba(79, 70, 229, 0.2)' }}
              whileTap={{ scale: 0.96 }}
              animate={{
                scale: aboutPhotoColor ? [1, 1.02, 1] : 1,
                boxShadow: aboutPhotoColor ? '0 18px 36px rgba(79, 70, 229, 0.15)' : '0 8px 20px rgba(15, 23, 42, 0.12)',
              }}
              transition={{ scale: { type: 'spring', stiffness: 360, damping: 20 }, boxShadow: { duration: 0.4 } }}
              className={`group relative block w-full cursor-pointer overflow-hidden rounded-2xl border bg-slate-200 transition-colors dark:bg-slate-800 ${aboutPhotoColor ? 'border-indigo-500/40 ring-2 ring-indigo-500/40 shadow-xl shadow-indigo-500/15' : 'border-slate-200/80 dark:border-slate-700/80'}`}
            >
              <motion.img
                src={publicAssetUrl('assets/img/about-preview.jpg')}
                alt="Preview Tentang Muhamad Farhan"
                loading="lazy"
                animate={{ filter: aboutPhotoColor ? 'grayscale(0%)' : 'grayscale(100%)' }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="aspect-[4/3] w-full object-cover"
              />
              <AnimatePresence initial={false}>
                {!aboutPhotoColor && (
                  <motion.span
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 5 }}
                    transition={{ duration: 0.2 }}
                    className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-slate-950/75 px-3 py-1.5 text-[11px] font-medium text-white shadow-sm"
                  >
                    Klik untuk warna
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </motion.section>

      <motion.section
        id="projects"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.1 }}
        transition={{ duration: 0.55 }}
        className="scroll-mt-20 border-t border-slate-200/80 py-16 dark:border-slate-800/80"
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">Projects</h2>
            <div className="mt-3 h-1 w-16 rounded-full bg-indigo-600" />
          </div>
          <Link to="/projects" className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 transition hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300">View All Projects <ArrowRight size={16} /></Link>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {featuredProjects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}
        </div>
      </motion.section>
    </main>
  )
}
