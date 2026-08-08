import React from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useLanguage } from '../../i18n/LanguageContext'

function CloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6 6l12 12"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M18 6L6 18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}

export default function SearchOverlay({ openSearch, setOpenSearch }) {
  const inputRef = React.useRef(null)
  const navigate = useNavigate()
  const { language } = useLanguage()

  const open = Boolean(openSearch)
  const onClose = React.useCallback(() => setOpenSearch?.(false), [setOpenSearch])

  React.useEffect(() => {
    if (!open) return
    const id = setTimeout(() => inputRef.current && inputRef.current.focus(), 50)
    return () => clearTimeout(id)
  }, [open])

  React.useEffect(() => {
    if (!open) return

    function onKeyDown(e) {
      if (e.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  function handleSearch(e) {
    e.preventDefault()
    const q = inputRef.current?.value?.trim()
    if (!q) return
    inputRef.current.value = ''
    onClose()
    navigate(`/search?q=${encodeURIComponent(q)}`)
  }

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          aria-modal="true"
          role="dialog"
        >
          <motion.div
            className="absolute inset-0 bg-[rgba(0,115,106,0.92)] backdrop-blur"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            onClick={onClose}
          />

          <motion.div
            className="relative mx-auto w-full max-w-3xl"
            initial={{ opacity: 0, scale: 0.98, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 10 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            <div className="text-center">
              <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs tracking-wide text-white/80">
                Green World
              </div>
              <h2 className="mt-5 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                {language === 'ar' ? 'ما الذي تبحث عنه؟' : 'What are you looking for?'}
              </h2>

              <form className="mx-auto mt-8 w-full max-w-2xl" onSubmit={handleSearch}>
                <input
                  name="q"
                  ref={inputRef}
                  className="w-full bg-transparent px-1 pb-4 text-center text-2xl text-white placeholder:text-white/70 focus:outline-none sm:text-3xl"
                  placeholder={language === 'ar' ? 'البحث عن المنتجات والمقالات والصفحات...' : 'Search products, blogs, and pages...'}
                />
                <div className="h-px w-full bg-white" />
              </form>

              <div className="mt-10 flex items-center justify-center">
                <motion.button
                  type="button"
                  onClick={onClose}
                  whileHover={{ rotate: 90 }}
                  transition={{ duration: 0.3 }}
                  className="group inline-flex h-12 w-12 items-center justify-center rounded-full border border-white text-white transition duration-300 hover:bg-brand-light"
                  aria-label="Close"
                >
                  <CloseIcon />
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
