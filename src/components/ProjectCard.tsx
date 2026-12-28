import { useState } from 'react'
import { ArrowUpRight, Code2, ExternalLink, Maximize2 } from 'lucide-react'
import { motion } from 'framer-motion'
import type { Project } from '../data/projects'
import ImageModal from './ImageModal'

interface ProjectCardProps {
  project: Project
  index?: number
}

export default function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  const [previewOpen, setPreviewOpen] = useState(false)
  const isDesign = project.category === 'UI/UX Design'

  return (
    <>
      <motion.article
        layout
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.1 }}
        transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.24) }}
        className="theme-color-surface group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md dark:border-slate-700/80 dark:bg-slate-800"
      >
        <button type="button" onClick={() => setPreviewOpen(true)} aria-label={`Perbesar gambar ${project.title}`} className="relative block aspect-video w-full cursor-zoom-in overflow-hidden bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-indigo-500 dark:bg-slate-800">
          <img src={project.image} alt={project.title} loading="lazy" className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-[1.03]" />
          <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-slate-700 opacity-0 shadow transition group-hover:opacity-100 group-focus-within:opacity-100"><Maximize2 size={16} /></span>
        </button>
        <div className="flex flex-1 flex-col p-6">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">{project.title}</h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{project.description}</p>
          <div className="mt-auto">
            <span className="mt-4 inline-block w-fit rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">{project.category}</span>
            <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4 dark:border-slate-700">
              {isDesign ? (
                project.figmaUrl && <a href={project.figmaUrl} target="_blank" rel="noopener noreferrer" className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700">Lihat di Figma <ArrowUpRight size={14} /></a>
              ) : (
                <>
                  {project.demoUrl && <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-w-fit flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"><ExternalLink size={14} /> Live Demo</a>}
                  {project.repoUrl && <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-w-fit flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100 dark:hover:bg-slate-600"><Code2 size={14} /> GitHub Repo</a>}
                </>
              )}
            </div>
          </div>
        </div>
      </motion.article>
      <ImageModal image={previewOpen ? project.image : null} alt={project.title} onClose={() => setPreviewOpen(false)} />
    </>
  )
}
