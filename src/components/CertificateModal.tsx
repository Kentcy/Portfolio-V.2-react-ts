import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, X } from 'lucide-react'
import type { Certificate, CertificateDocument } from '../data/about'

interface CertificateModalProps {
  certificate: Certificate | null
  document: CertificateDocument | null
  onClose: () => void
}

export default function CertificateModal({ certificate, document, onClose }: CertificateModalProps) {
  useEffect(() => {
    if (!certificate || !document) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [certificate, document, onClose])

  const isPdf = document?.file.toLowerCase().endsWith('.pdf')

  return (
    <AnimatePresence>
      {certificate && document && (
        <motion.div
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose()
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-md"
        >
          <motion.section
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-preview-title"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-y-auto rounded-2xl border border-white/10 bg-white p-5 shadow-2xl dark:bg-slate-800 sm:p-7"
          >
            <header className="mb-4 flex items-start justify-between gap-4">
              <div>
                <h2 id="certificate-preview-title" className="text-lg font-bold text-slate-900 dark:text-white sm:text-xl">{certificate.title}</h2>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{document.label}</p>
              </div>
              <button type="button" onClick={onClose} aria-label="Tutup lightbox" className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white">
                <X size={20} />
              </button>
            </header>
            <div className="flex min-h-[50vh] items-center justify-center overflow-hidden rounded-xl bg-slate-100 p-3 dark:bg-slate-900">
              {isPdf
                ? <iframe title={`Sertifikat ${certificate.title}`} src={document.file} className="h-[70vh] w-full rounded-lg border-0 bg-white" />
                : <img src={document.file} alt={`Sertifikat ${certificate.title}`} className="max-h-[70vh] max-w-full rounded-lg object-contain shadow-xl" />}
            </div>
            <footer className="mt-4 flex flex-wrap items-end justify-between gap-4 border-t border-slate-200 pt-4 dark:border-slate-800">
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-slate-900 dark:text-white">{certificate.issuer}</p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{certificate.date}</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{certificate.description}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {certificate.verificationUrl && <a href={certificate.verificationUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-indigo-500 hover:text-indigo-700 dark:border-slate-700 dark:text-slate-200 dark:hover:text-indigo-400">Verifikasi <ArrowUpRight size={14} /></a>}
                <a href={document.file} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700">Buka file asli <ArrowUpRight size={14} /></a>
              </div>
            </footer>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
