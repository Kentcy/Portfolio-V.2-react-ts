import { useState } from 'react'
import { ArrowUpRight, BookOpen, BriefcaseBusiness, Check, ChevronDown, GraduationCap, MapPin, Pause, Play, Target, Wrench } from 'lucide-react'
import { AnimatePresence, motion, type Variants } from 'framer-motion'
import { Link } from 'react-router-dom'
import CertificateModal from '../components/CertificateModal'
import { aboutProfile, achievements, certificates, experiences, skillCategories } from '../data/about'
import { useMusic } from '../context/useMusic'
import { formatAudioTime, MUSIC_TITLE } from '../utils/music'
import { publicAssetUrl } from '../utils/publicAssetUrl'
import type { Certificate, CertificateDocument } from '../data/about'

const linkedinExperience = 'https://www.linkedin.com/in/muhamad-farhan-kentcy/details/experience/'
const skillBadgeContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.045 } },
}
const skillBadge: Variants = {
  hidden: { opacity: 0, y: 8, scale: 0.96 },
  visible: { opacity: 1, y: 0, scale: 1 },
}
const quoteStagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.08 } },
}
const quoteLine: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.42, ease: 'easeOut' } },
}
const marqueeItems = [
  ...skillCategories[0].skills.slice(0, 8),
  ...achievements.slice(0, 4).map((achievement) => achievement.title),
]

export default function About() {
  const [activeSkill, setActiveSkill] = useState(skillCategories[0].id)
  const [showCertificates, setShowCertificates] = useState(false)
  const [showExperience, setShowExperience] = useState(false)
  const [showAchievements, setShowAchievements] = useState(false)
  const [preview, setPreview] = useState<{ certificate: Certificate; document: CertificateDocument } | null>(null)
  const [introPhotoColor, setIntroPhotoColor] = useState(false)
  const [openCertificates, setOpenCertificates] = useState<Set<string>>(() => new Set())
  const [openExperiences, setOpenExperiences] = useState<Set<string>>(() => new Set())
  const [hoveredEducationPhoto, setHoveredEducationPhoto] = useState<number | null>(null)
  const [selectedEducationPhoto, setSelectedEducationPhoto] = useState<number | null>(null)
  const { currentTime, duration, isPlaying, playbackError, seekTo, togglePlayback } = useMusic()
  const activeEducationPhoto = hoveredEducationPhoto ?? selectedEducationPhoto
  const selectedSkills = skillCategories.find((category) => category.id === activeSkill) ?? skillCategories[0]
  const visibleCertificates = showCertificates ? certificates : certificates.slice(0, 2)
  const visibleExperiences = showExperience ? experiences : experiences.slice(0, 2)
  const visibleAchievements = showAchievements ? achievements : achievements.slice(0, 4)

  function openCertificate(certificate: Certificate, document: CertificateDocument) {
    setPreview({ certificate, document })
  }

  function toggleCertificateDetails(title: string) {
    setOpenCertificates((current) => {
      const next = new Set(current)
      if (next.has(title)) next.delete(title)
      else next.add(title)
      return next
    })
  }

  function toggleExperienceDetails(title: string) {
    setOpenExperiences((current) => {
      const next = new Set(current)
      if (next.has(title)) next.delete(title)
      else next.add(title)
      return next
    })
  }

  return (
    <main className="mx-auto max-w-5xl px-4 pb-24 pt-10 sm:px-6 md:pb-16 md:pt-14">
      <motion.section initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }} className="pb-14">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-12">
          <div className="space-y-5 md:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-indigo-600 dark:text-indigo-400">About Me</p>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">Muhamad Farhan</h1>
            <p className="leading-relaxed text-slate-600 dark:text-slate-300">{aboutProfile.birth}</p>
            <p className="leading-relaxed text-slate-600 dark:text-slate-300">{aboutProfile.journey}</p>
            <p className="leading-relaxed text-slate-600 dark:text-slate-300">{aboutProfile.purpose}</p>
          </div>
          <div className="md:col-span-5">
            <motion.button
              type="button"
              onClick={() => setIntroPhotoColor((value) => !value)}
              aria-label={introPhotoColor ? 'Ubah foto menjadi hitam-putih' : 'Tampilkan foto berwarna'}
              aria-pressed={introPhotoColor}
              whileHover={{ scale: 1.03, y: -4, boxShadow: '0 18px 36px rgba(79, 70, 229, 0.2)' }}
              whileTap={{ scale: 0.96 }}
              animate={{
                scale: introPhotoColor ? [1, 1.02, 1] : 1,
                boxShadow: introPhotoColor ? '0 18px 36px rgba(79, 70, 229, 0.16)' : '0 10px 24px rgba(15, 23, 42, 0.12)',
              }}
              transition={{ scale: { type: 'spring', stiffness: 360, damping: 20 }, boxShadow: { duration: 0.4 } }}
              className={`relative block aspect-[4/3] w-full overflow-hidden rounded-2xl bg-slate-200 transition-colors dark:bg-slate-800 ${introPhotoColor ? 'ring-2 ring-indigo-500/40 shadow-xl shadow-indigo-500/15' : 'ring-1 ring-slate-200 dark:ring-slate-700'}`}
            >
              <motion.img
                src={publicAssetUrl('assets/img/about-preview.jpg')}
                alt="Muhamad Farhan"
                loading="lazy"
                animate={{ filter: introPhotoColor ? 'grayscale(0%)' : 'grayscale(100%)' }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="absolute inset-0 h-full w-full object-cover object-center"
              />
            </motion.button>
            <div className="mt-3 flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm dark:border-slate-700 dark:bg-slate-800/70">
              <button type="button" onClick={() => void togglePlayback()} aria-label={isPlaying ? 'Pause background music' : 'Play background music'} aria-pressed={isPlaying} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-900 text-white transition hover:bg-indigo-600 dark:bg-white dark:text-slate-900 dark:hover:bg-indigo-300">
                {isPlaying ? <Pause size={15} /> : <Play size={15} />}
              </button>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-slate-900 dark:text-white">Now Playing</p>
                <p title={MUSIC_TITLE} className="truncate text-[11px] text-slate-500 dark:text-slate-400">{MUSIC_TITLE}</p>
                <div className="mt-1 flex items-center gap-2 text-[10px] tabular-nums text-slate-500 dark:text-slate-400">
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
                {playbackError && <p role="alert" className="mt-1 text-[10px] text-rose-600 dark:text-rose-400">{playbackError}</p>}
              </div>
              <div className={`flex h-4 items-end gap-0.5 ${isPlaying ? 'animate-pulse' : ''}`} aria-hidden="true">
                <span className="h-2 w-1 rounded-full bg-indigo-600 dark:bg-indigo-400" />
                <span className="h-3 w-1 rounded-full bg-indigo-600 dark:bg-indigo-400" />
                <span className="h-2.5 w-1 rounded-full bg-indigo-600 dark:bg-indigo-400" />
              </div>
            </div>
          </div>
        </div>
        <div className="mt-10 grid grid-cols-1 divide-y divide-slate-200/80 md:grid-cols-3 md:divide-x md:divide-y-0 dark:divide-slate-700">
          {[
            { label: 'Domisili', value: 'Provinsi Jawa Barat, Kabupaten Bogor', icon: MapPin },
            { label: 'Pendidikan', value: 'Sistem Informasi, Universitas Binaniaga Indonesia', icon: GraduationCap },
            { label: 'Fokus', value: 'Front-End Web, UI/UX & Transisi ke Full-Stack', icon: Target },
          ].map(({ label, value, icon: Icon }) => (
            <div key={label} className="flex gap-3 py-4 first:pt-0 last:pb-0 md:px-4 md:py-0 md:first:pl-0 md:last:pr-0">
              <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300"><Icon size={16} strokeWidth={1.8} /></span>
              <div>
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">{label}</p>
                <p className="mt-1 text-sm font-medium leading-relaxed text-slate-900 dark:text-white">{value}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      <motion.section id="skills" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: 0.1 }} className="scroll-mt-20 border-t border-slate-200/80 py-14 dark:border-slate-800/80">
        <h2 className="text-center text-3xl font-bold text-slate-900 dark:text-white md:text-4xl">Skills &amp; Expertise</h2>
        <p className="mx-auto mb-10 mt-2 max-w-2xl text-center text-slate-600 dark:text-slate-400">Eksplorasi keahlian teknis saya di berbagai bidang. Pilih kategori untuk melihat teknologi dan tools yang saya gunakan.</p>
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skillCategories.map((category) => {
            const active = activeSkill === category.id
            return (
              <motion.button
                key={category.id}
                type="button"
                onClick={() => setActiveSkill(category.id)}
                aria-pressed={active}
                whileHover={{ y: -4, scale: 1.02, boxShadow: '0 14px 28px rgba(79, 70, 229, 0.12)', borderColor: 'rgba(99, 102, 241, 0.55)' }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                className={`theme-color-surface rounded-2xl border-2 p-5 text-left shadow-sm transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${active ? 'border-indigo-600 bg-white dark:bg-slate-800' : 'border-slate-200 bg-slate-50/70 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-800/50 dark:hover:border-slate-600'}`}
              >
                <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300"><Wrench size={19} /></span>
                <span className="block text-sm font-bold text-slate-900 dark:text-white">{category.title}</span>
                <span className="mt-1 block text-xs leading-relaxed text-slate-600 dark:text-slate-400">{category.description}</span>
              </motion.button>
            )
          })}
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeSkill}
            layout
            initial={{ opacity: 0, y: 12, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.985 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="theme-color-surface rounded-2xl border border-slate-200 bg-white p-6 text-center dark:border-slate-700 dark:bg-slate-800/60 md:p-8"
          >
            <h3 className="mb-5 text-lg font-bold text-slate-900 dark:text-white">{selectedSkills.title} · Technology Stack</h3>
            <motion.div variants={skillBadgeContainer} initial="hidden" animate="visible" className="flex flex-wrap justify-center gap-2">
              {selectedSkills.skills.map((skill) => <motion.span key={skill} variants={skillBadge} className="rounded-full bg-indigo-50 px-3 py-1.5 text-sm font-medium text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">{skill}</motion.span>)}
            </motion.div>
            <div className="mt-7 border-t border-slate-200 pt-5 dark:border-slate-700">
              <h4 className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">Tools &amp; Environment</h4>
              <motion.div variants={skillBadgeContainer} initial="hidden" animate="visible" className="flex flex-wrap justify-center gap-2">
                {selectedSkills.tools.map((tool) => <motion.span key={tool} variants={skillBadge} className="rounded-full border border-slate-200 px-3 py-1.5 text-xs text-slate-600 dark:border-slate-600 dark:text-slate-300">{tool}</motion.span>)}
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>
        <div role="region" aria-label="Teknologi dan pencapaian" className="tech-marquee mt-10 overflow-hidden border-y border-indigo-200/70 py-4 dark:border-indigo-400/20">
          <div className="tech-marquee-track flex w-max items-center">
            {[0, 1].map((repeat) => (
              <div key={repeat} aria-hidden={repeat === 1} className="flex shrink-0 items-center gap-6 pr-6">
                {marqueeItems.map((item, index) => (
                  <span key={`${repeat}-${index}`} className="inline-flex items-center gap-6 whitespace-nowrap text-xs font-medium text-slate-600 dark:text-slate-300">
                    <span className="rounded-full bg-indigo-50 px-3 py-1.5 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300">{item}</span>
                    <span aria-hidden="true" className="h-1 w-1 rounded-full bg-indigo-400" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section id="certifications" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: 0.1 }} className="scroll-mt-20 border-t border-slate-200/80 py-14 dark:border-slate-800/80">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-indigo-600 dark:text-indigo-400">Credentials</p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Sertifikasi &amp; Kompetisi</h2>
        <motion.div layout className="mt-8 grid grid-cols-1 items-start gap-6 md:grid-cols-2">
          <AnimatePresence initial={false}>
          {visibleCertificates.map((certificate, index) => (
            <motion.article
              key={certificate.title}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12, transition: { duration: 0.2, delay: Math.max(0, certificates.length - index) * 0.025 } }}
              transition={{ duration: 0.28, delay: showCertificates ? Math.max(0, index - 1) * 0.065 : 0 }}
              whileHover={{ y: -4, borderColor: 'rgba(99, 102, 241, 0.45)', boxShadow: '0 14px 28px rgba(79, 70, 229, 0.1)' }}
              className="group theme-color-surface rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-700/80 dark:bg-slate-800"
            >
              <button type="button" onClick={() => openCertificate(certificate, certificate.documents[0])} className="w-full text-left">
                <span className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 dark:bg-indigo-900/30 dark:text-indigo-300"><BookOpen size={19} /></span>
                <span className="block text-base font-bold text-slate-900 dark:text-white">{certificate.title}</span>
                <span className="mt-2 block text-sm leading-relaxed text-slate-600 dark:text-slate-300">{certificate.description}</span>
              </button>
              <div className="mt-4 border-t border-slate-100 pt-4 dark:border-slate-800">
                <button
                  type="button"
                  aria-expanded={openCertificates.has(certificate.title)}
                  aria-controls={`certificate-details-${index}`}
                  onClick={() => toggleCertificateDetails(certificate.title)}
                  className="flex w-full cursor-pointer list-none items-center gap-2 text-sm font-semibold text-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-indigo-400"
                >
                  Lihat Detail
                  <motion.span animate={{ rotate: openCertificates.has(certificate.title) ? 180 : 0 }} transition={{ duration: 0.22, ease: 'easeInOut' }}>
                    <ChevronDown size={16} />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {openCertificates.has(certificate.title) && (
                    <motion.div
                      id={`certificate-details-${index}`}
                      key="certificate-details"
                      initial={{ height: 0, opacity: 0, y: -6 }}
                      animate={{ height: 'auto', opacity: 1, y: 0 }}
                      exit={{ height: 0, opacity: 0, y: -6 }}
                      transition={{ duration: 0.28, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="mt-3 space-y-3">
                        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{certificate.details}</p>
                        <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400"><strong>Penerbit:</strong> {certificate.issuer}<br /><strong>Tanggal:</strong> {certificate.date}</p>
                        <div className="flex flex-wrap gap-2">
                          {certificate.documents.map((document) => <button key={document.file} type="button" onClick={() => openCertificate(certificate, document)} className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-indigo-500 hover:text-indigo-700 dark:border-slate-700 dark:text-slate-200 dark:hover:text-indigo-400">{document.label}</button>)}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.article>
          ))}
          </AnimatePresence>
        </motion.div>
        <button type="button" onClick={() => {
          const collapsing = showCertificates
          setShowCertificates(!collapsing)
          if (collapsing) window.requestAnimationFrame(() => document.getElementById('certifications')?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
        }} aria-expanded={showCertificates} className="mx-auto mt-6 flex w-fit items-center gap-2 rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-indigo-500 hover:text-indigo-700 dark:border-slate-700 dark:text-slate-200 dark:hover:text-indigo-400">
          {showCertificates ? 'Lihat Lebih Sedikit' : 'Lihat Selengkapnya'} <ChevronDown size={16} className={`transition-transform ${showCertificates ? 'rotate-180' : ''}`} />
        </button>
      </motion.section>

      <motion.section id="experience" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: 0.1 }} className="scroll-mt-20 border-t border-slate-200/80 py-14 dark:border-slate-800/80">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-indigo-600 dark:text-indigo-400">Experience</p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Organisasi &amp; Volunteer</h2>
        <motion.div layout className="mt-8 grid grid-cols-1 items-start gap-6 md:grid-cols-2">
          <AnimatePresence initial={false}>
          {visibleExperiences.map((experience, index) => (
            <motion.article
              key={experience.title}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12, transition: { duration: 0.2, delay: Math.max(0, experiences.length - index) * 0.035 } }}
              transition={{ duration: 0.28, delay: showExperience ? Math.max(0, index - 1) * 0.08 : 0 }}
              className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-700/80 dark:bg-slate-800"
            >
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{experience.period}</p>
              <h3 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">{experience.title}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300">{experience.organization}</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{experience.summary}</p>
              <div className="mt-4 border-t border-slate-100 pt-4 dark:border-slate-800">
                <button
                  type="button"
                  aria-expanded={openExperiences.has(experience.title)}
                  aria-controls={`experience-details-${index}`}
                  onClick={() => toggleExperienceDetails(experience.title)}
                  className="flex w-full cursor-pointer list-none items-center gap-2 text-sm font-semibold text-indigo-700 dark:text-indigo-400"
                >
                  Lihat Detail
                  <motion.span animate={{ rotate: openExperiences.has(experience.title) ? 180 : 0 }} transition={{ duration: 0.22, ease: 'easeInOut' }}>
                    <ChevronDown size={16} />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {openExperiences.has(experience.title) && (
                    <motion.div
                      id={`experience-details-${index}`}
                      key="experience-details"
                      initial={{ height: 0, opacity: 0, y: -6 }}
                      animate={{ height: 'auto', opacity: 1, y: 0 }}
                      exit={{ height: 0, opacity: 0, y: -6 }}
                      transition={{ duration: 0.28, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="mt-4">
                        {experience.image && <motion.img src={experience.image} alt={`Dokumentasi ${experience.organization}`} loading="lazy" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.32, ease: 'easeOut' }} className="aspect-video w-full rounded-lg object-cover" />}
                        <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{experience.details}</p>
                        <a href={linkedinExperience} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-indigo-700 hover:underline dark:text-indigo-400">Lihat di LinkedIn <ArrowUpRight size={13} /></a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.article>
          ))}
          </AnimatePresence>
        </motion.div>
        <button type="button" onClick={() => {
          const collapsing = showExperience
          setShowExperience(!collapsing)
          if (collapsing) window.requestAnimationFrame(() => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
        }} aria-expanded={showExperience} className="mx-auto mt-6 flex w-fit items-center gap-2 rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-indigo-500 hover:text-indigo-700 dark:border-slate-700 dark:text-slate-200 dark:hover:text-indigo-400">
          {showExperience ? 'Lihat Lebih Sedikit' : 'Lihat Selengkapnya'} <ChevronDown size={16} className={`transition-transform ${showExperience ? 'rotate-180' : ''}`} />
        </button>
      </motion.section>

      <motion.section id="education" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: 0.1 }} className="scroll-mt-20 border-t border-slate-200/80 py-20 dark:border-slate-800/80 md:py-24">
        <h2 className="text-center text-3xl font-bold text-slate-900 dark:text-white md:text-4xl">Pendidikan</h2>
        <p className="mb-12 mt-2 text-center text-slate-600 dark:text-slate-400">Mengenal lebih dekat latar belakang pendidikan dan perjalanan saya.</p>
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">2024 – Sekarang</p>
            <h3 className="mt-1 text-xl font-bold text-slate-900 dark:text-white">Universitas Binaniaga Indonesia (UNBIN)</h3>
            <p className="mb-5 text-sm text-slate-600 dark:text-slate-400">S1 Sistem Informasi · Fakultas Ilmu Komputer</p>
            <div className="mb-6 flex h-64 gap-2 overflow-hidden rounded-xl md:h-72">
              {['edu-1.jpg', 'edu-2.jpg', 'edu-3.jpg'].map((image, index) => {
                const active = activeEducationPhoto === index
                return (
                  <motion.button
                    key={image}
                    type="button"
                    aria-label={`Dominasi foto kampus ${index + 1}`}
                    aria-pressed={selectedEducationPhoto === index}
                    onMouseEnter={() => setHoveredEducationPhoto(index)}
                    onMouseLeave={() => setHoveredEducationPhoto(null)}
                    onFocus={() => setHoveredEducationPhoto(index)}
                    onBlur={() => setHoveredEducationPhoto(null)}
                    onClick={() => setSelectedEducationPhoto((selected) => selected === index ? null : index)}
                    animate={{ flexGrow: active ? 2.2 : activeEducationPhoto === null ? 1 : 0.7 }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                    className="basis-0 min-w-0 cursor-pointer overflow-hidden rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
                  >
                    <motion.img
                      src={publicAssetUrl(`assets/img/${image}`)}
                      alt={`Foto kampus Universitas Binaniaga Indonesia ${index + 1}`}
                      loading="lazy"
                      animate={{ filter: active ? 'grayscale(0%)' : 'grayscale(100%)', scale: active ? 1.04 : 1 }}
                      transition={{ duration: 0.5, ease: 'easeOut' }}
                      className="h-full w-full object-cover"
                    />
                  </motion.button>
                )
              })}
            </div>
            <div className="space-y-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              <p>{aboutProfile.education}</p>
              <p>{aboutProfile.technical}</p>
              <p>{aboutProfile.growth}</p>
            </div>
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Pencapaian &amp; Pengalaman</h3>
            <p className="mb-6 text-sm text-slate-600 dark:text-slate-400">Beberapa pencapaian, sertifikasi, dan peran selama masa studi.</p>
            <div className="space-y-6">
              <AnimatePresence initial={false}>
              {Array.from(new Set(visibleAchievements.map((achievement) => achievement.year))).map((year, yearIndex) => (
                <motion.section key={year} aria-label={`Pencapaian ${year}`} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10, transition: { duration: 0.18 } }} transition={{ duration: 0.25, delay: showAchievements ? yearIndex * 0.09 : 0 }}>
                  <div className="mb-3 flex items-center gap-3"><h4 className="text-sm font-bold tracking-wide text-slate-900 dark:text-white">{year}</h4><span className="h-px flex-1 bg-slate-200 dark:bg-slate-800" /></div>
                  <div className="space-y-3">
                    <AnimatePresence initial={false}>
                    {visibleAchievements.filter((achievement) => achievement.year === year).map((achievement, index) => (
                      <motion.a key={`${achievement.year}-${achievement.title}`} href={achievement.href} target="_blank" rel="noopener noreferrer" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.24, delay: showAchievements ? index * 0.055 : 0 }} className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md dark:border-slate-700 dark:bg-slate-800/60 dark:hover:border-indigo-800">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400">{year === '2026' ? <BriefcaseBusiness size={18} /> : <Check size={18} />}</span>
                        <span className="min-w-0"><span className="block text-sm font-semibold text-slate-900 dark:text-white">{achievement.title}</span><span className="mt-1 block text-xs text-slate-500 dark:text-slate-400">{achievement.context}</span></span>
                        <ArrowUpRight size={15} className="ml-auto shrink-0 text-slate-400 transition group-hover:text-indigo-600" />
                      </motion.a>
                    ))}
                    </AnimatePresence>
                  </div>
                </motion.section>
              ))}
              </AnimatePresence>
            </div>
            <button type="button" onClick={() => {
              const collapsing = showAchievements
              setShowAchievements(!collapsing)
              if (collapsing) window.requestAnimationFrame(() => document.getElementById('education')?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
            }} aria-expanded={showAchievements} className="mx-auto mt-6 flex w-fit items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-indigo-300 hover:text-indigo-600 dark:border-slate-700 dark:text-slate-300 dark:hover:border-indigo-700 dark:hover:text-indigo-400">
              {showAchievements ? 'Lihat Lebih Sedikit' : 'Lihat Selengkapnya'} <ChevronDown size={16} className={`transition-transform ${showAchievements ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </div>
      </motion.section>

      <motion.section
        id="quote"
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: false, amount: 0.25 }}
        whileHover={{ y: -4, boxShadow: '0 20px 50px rgba(79, 70, 229, 0.12)', borderColor: 'rgba(99, 102, 241, 0.35)' }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="flex min-h-[50vh] flex-col items-center justify-center rounded-3xl border border-slate-300/60 bg-slate-200 px-5 py-16 text-center text-slate-900 transition-colors duration-300 sm:px-6 sm:py-20 dark:border-indigo-400/10 dark:bg-slate-800 dark:text-slate-100"
      >
        <motion.div
          variants={quoteStagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.25 }}
          className="flex flex-col items-center"
        >
          <motion.p variants={quoteLine} className="max-w-3xl text-xl font-semibold leading-relaxed tracking-tight sm:text-2xl md:text-3xl">{aboutProfile.quote}</motion.p>
          <motion.p variants={quoteLine} className="mt-4 text-xs uppercase tracking-[0.22em] sm:text-sm">Abadi napas perjuangan</motion.p>
          <motion.p variants={quoteLine} className="mt-3 text-sm font-medium leading-relaxed sm:text-base md:text-lg">Hidup mahasiswa! · Hidup rakyat Indonesia! · Hidup pendidikan Indonesia!</motion.p>
        </motion.div>
      </motion.section>

      <div className="py-16 text-center">
        <p className="mb-3 text-xs uppercase tracking-[0.25em] text-slate-500 dark:text-slate-400 md:text-sm">Tertarik untuk berkolaborasi?</p>
        <motion.div
          whileHover={{ y: -5, scale: 1.04, boxShadow: '0 18px 36px rgba(79, 70, 229, 0.14)' }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 280, damping: 20 }}
          className="inline-flex rounded-lg"
        >
          <Link to="/#contact" className="relative text-3xl font-bold tracking-tight text-slate-900 transition-colors hover:text-indigo-600 after:absolute after:-bottom-2 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-indigo-500 after:transition-transform after:duration-300 after:content-[''] hover:after:scale-x-100 dark:text-white dark:hover:text-indigo-400 sm:text-4xl md:text-6xl">Hubungi Saya</Link>
        </motion.div>
      </div>
      <CertificateModal certificate={preview?.certificate ?? null} document={preview?.document ?? null} onClose={() => setPreview(null)} />
    </main>
  )
}
