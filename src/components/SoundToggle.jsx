import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

/** Botão discreto de som. O áudio só inicia após o toque do visitante. */
export default function SoundToggle({ playing, onToggle, visible }) {
  const [hint, setHint] = useState(false)
  const [touched, setTouched] = useState(false)

  useEffect(() => {
    if (!visible || touched) return
    const show = setTimeout(() => setHint(true), 600)
    const hide = setTimeout(() => setHint(false), 9000)
    return () => {
      clearTimeout(show)
      clearTimeout(hide)
    }
  }, [visible, touched])

  function click() {
    setTouched(true)
    setHint(false)
    onToggle()
  }

  return (
    <motion.div
      className="sound"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={visible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      style={{ pointerEvents: visible ? 'auto' : 'none' }}
    >
      <AnimatePresence>
        {hint && !playing && (
          <motion.span
            className="sound__hint"
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 8 }}
            transition={{ duration: 0.5 }}
          >
            Ativar música
          </motion.span>
        )}
      </AnimatePresence>

      <button
        type="button"
        className={`sound__btn ${playing ? 'is-on' : ''}`}
        onClick={click}
        aria-pressed={playing}
        aria-label={playing ? 'Desativar música' : 'Ativar música'}
        tabIndex={visible ? 0 : -1}
      >
        {playing ? (
          <span className="sound__eq" aria-hidden="true">
            <i /><i /><i /><i />
          </span>
        ) : (
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 9.5v5h3.6L12 18.5v-13L7.6 9.5z" />
            <path d="M17 9l4 6M21 9l-4 6" />
          </svg>
        )}
      </button>
    </motion.div>
  )
}
