import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import ProjectCard from '../components/ProjectCard'
import { projects } from '../data/projects'

const filters = ['Semua', 'Front-End Project', 'Python / BI & ML', 'UI/UX Design'] as const
type ProjectFilter = typeof filters[number]

export default function Projects() {
  const [filter, setFilter] = useState<ProjectFilter>('Semua')
  const visibleProjects = useMemo(
    () => filter === 'Semua' ? projects : projects.filter((project) => project.category === filter || (filter === 'Python / BI & ML' && project.category === 'Python / Backend RBAC')),
    [filter],
  )

  return (
    <main className="mx-auto max-w-5xl px-4 pb-24 pt-10 sm:px-6 md:pb-16 md:pt-14">
      <motion.header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }} className="mb-12">
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.22em] text-indigo-600 dark:text-indigo-400">Portfolio</p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">Projects Showcase</h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300">Kumpulan proyek website, aplikasi Python dan Business Intelligence, serta eksplorasi desain UI/UX yang pernah saya kerjakan.</p>
      </motion.header>
      <div role="group" aria-label="Filter kategori proyek" className="mb-8 flex flex-wrap gap-2">
        {filters.map((item) => <button key={item} type="button" onClick={() => setFilter(item)} aria-pressed={filter === item} className={`rounded-full px-4 py-2.5 text-xs font-medium transition sm:text-sm ${filter === item ? 'bg-indigo-600 text-white' : 'border border-slate-200 text-slate-600 hover:border-indigo-300 hover:text-indigo-700 dark:border-slate-700 dark:text-slate-300 dark:hover:border-indigo-700 dark:hover:text-indigo-400'}`}>{item}</button>)}
      </div>
      <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visibleProjects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}
      </motion.div>
      <motion.section className="border-t border-slate-200/80 py-20 text-center dark:border-slate-800/80">
        <p className="mb-3 text-xs uppercase tracking-[0.25em] text-slate-500 dark:text-slate-400 md:text-sm">Tertarik untuk berkolaborasi?</p>
        <motion.div
          whileHover={{ y: -5, scale: 1.04, boxShadow: '0 18px 36px rgba(79, 70, 229, 0.14)' }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 280, damping: 20 }}
          className="inline-flex rounded-lg"
        >
          <Link to="/#contact" className="relative text-3xl font-bold tracking-tight text-slate-900 transition-colors hover:text-indigo-600 after:absolute after:-bottom-2 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-indigo-500 after:transition-transform after:duration-300 after:content-[''] hover:after:scale-x-100 dark:text-white dark:hover:text-indigo-400 sm:text-4xl md:text-6xl">Hubungi Saya</Link>
        </motion.div>
      </motion.section>
    </main>
  )
}
