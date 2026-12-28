import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'

interface ImageModalProps {
  image: string | null
  alt: string
  onClose: () => void
}

export default function ImageModal({ image, alt, onClose }: ImageModalProps) {
  useEffect(() => {
    if (!image) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [image, onClose])

  return (
    <AnimatePresence>
      {image && (
        <motion.div
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose()
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={alt}
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.22 }}
            className="relative w-full max-w-3xl rounded-2xl bg-white p-3 shadow-2xl dark:bg-slate-800 sm:p-5"
          >
            <button type="button" onClick={onClose} aria-label="Tutup preview" className="absolute -right-2 -top-2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-indigo-600 text-white shadow-lg transition hover:bg-indigo-700">
              <X size={19} />
            </button>
            <img src={image} alt={alt} className="max-h-[75vh] w-full rounded-xl object-contain" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
