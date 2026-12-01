import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { WHATSAPP_URL } from '../lib/constants'
import { burstConfetti } from '../lib/confettiBus'
import { WhatsAppIcon } from './Ornaments'

/** Botão principal: abre o WhatsApp da Carla com a mensagem já preenchida. */
export default function RsvpButton() {
  const ref = useRef(null)
  const [ripples, setRipples] = useState([])

  function handleClick(e) {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = e.clientX ? e.clientX - rect.left : rect.width / 2
    const y = e.clientY ? e.clientY - rect.top : rect.height / 2
    const id = performance.now()
    setRipples((r) => [...r, { id, x, y }])
    setTimeout(() => setRipples((r) => r.filter((p) => p.id !== id)), 800)
    burstConfetti(rect.left + (e.clientX ? e.clientX - rect.left : rect.width / 2), rect.top + (e.clientY ? e.clientY - rect.top : rect.height / 2), 46)
  }

  return (
    <div className="rsvp">
      <span className="rsvp__halo" aria-hidden="true" />
      <motion.a
        ref={ref}
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="rsvp__btn"
        onClick={handleClick}
        whileHover={{ y: -4, scale: 1.035 }}
        whileTap={{ scale: 0.94, y: 0 }}
        transition={{ type: 'spring', stiffness: 380, damping: 22 }}
      >
        <span className="rsvp__ring" aria-hidden="true" />
        <span className="rsvp__sheen" aria-hidden="true" />
        <span className="rsvp__icon">
          <WhatsAppIcon size={22} />
        </span>
        <span className="rsvp__label">CONFIRMAR PRESENÇA</span>
        {ripples.map((r) => (
          <span key={r.id} className="rsvp__ripple" style={{ left: r.x, top: r.y }} aria-hidden="true" />
        ))}
      </motion.a>
    </div>
  )
}
