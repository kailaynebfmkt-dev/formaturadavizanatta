import { motion } from 'framer-motion'

/* Gradiente dourado champagne compartilhado (definido uma única vez, usado por url(#gold)) */
export function GoldDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6e7bd" />
          <stop offset="0.45" stopColor="#d9b86c" />
          <stop offset="1" stopColor="#b88f3e" />
        </linearGradient>
      </defs>
    </svg>
  )
}

/** Estrela de quatro pontas com brilho. */
export function Sparkle({ size = 18, className = '', style, delay = 0, color = 'url(#gold)' }) {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={`sparkle ${className}`}
      style={{ ...style, animationDelay: `${delay}s` }}
      aria-hidden="true"
      focusable="false"
    >
      <path d="M12 0c.6 6.2 5.8 11.4 12 12-6.2.6-11.4 5.8-12 12-.6-6.2-5.8-11.4-12-12C6.2 11.4 11.4 6.2 12 0z" fill={color} />
    </motion.svg>
  )
}

/** Capelo de formatura em traço fino. */
export function Capelo({ size = 64, className = '' }) {
  return (
    <svg viewBox="0 0 80 64" width={size} height={size * 0.8} className={className} fill="none" aria-hidden="true" focusable="false">
      <path d="M40 8 4 24l36 16 36-16z" stroke="url(#gold)" strokeWidth="2" strokeLinejoin="round" fill="rgba(217,184,108,.14)" />
      <path d="M20 33v13c0 5 9 10 20 10s20-5 20-10V33" stroke="url(#gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M72 27v18" stroke="url(#gold)" strokeWidth="2" strokeLinecap="round" />
      <circle cx="72" cy="49" r="3" fill="url(#gold)" />
      <path d="M40 24 72 27" stroke="url(#gold)" strokeWidth="1.4" strokeLinecap="round" opacity=".7" />
    </svg>
  )
}

/** Diploma enrolado com fita. */
export function Diploma({ size = 64, className = '' }) {
  return (
    <svg viewBox="0 0 80 56" width={size} height={size * 0.7} className={className} fill="none" aria-hidden="true" focusable="false">
      <rect x="10" y="12" width="60" height="30" rx="6" stroke="url(#gold)" strokeWidth="2" fill="rgba(217,184,108,.12)" />
      <ellipse cx="10" cy="27" rx="5" ry="15" stroke="url(#gold)" strokeWidth="2" fill="rgba(255,255,255,.4)" />
      <ellipse cx="70" cy="27" rx="5" ry="15" stroke="url(#gold)" strokeWidth="2" fill="rgba(255,255,255,.4)" />
      <path d="M40 12v30" stroke="#2646c9" strokeWidth="5" opacity=".85" />
      <path d="M40 38l-8 14 8-4 8 4z" fill="#2646c9" opacity=".9" />
      <circle cx="40" cy="30" r="5" fill="url(#gold)" />
    </svg>
  )
}

/** Divisor delicado com ornamento central. */
export function Divider({ children, className = '' }) {
  return (
    <div className={`divider ${className}`} aria-hidden="true">
      <span className="divider__line" />
      <span className="divider__center">{children ?? <Sparkle size={16} />}</span>
      <span className="divider__line divider__line--r" />
    </div>
  )
}

/** Onda de transição entre seções. `fill` é a cor da seção seguinte. */
export function Wave({ fill = 'var(--cream)', flip = false }) {
  return (
    <svg
      className={`wave ${flip ? 'wave--flip' : ''}`}
      viewBox="0 0 1440 90"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M0 90V52C240 8 480 0 720 22s480 44 720 4v64z" fill={fill} />
      <path d="M0 52C240 8 480 0 720 22s480 44 720 4" fill="none" stroke="url(#gold)" strokeWidth="2" opacity=".85" />
    </svg>
  )
}

/* ---------- Ícones ---------- */

const draw = (delay) => ({
  initial: { pathLength: 0, opacity: 0 },
  whileInView: { pathLength: 1, opacity: 1 },
  viewport: { once: true, margin: '-12%' },
  transition: { duration: 1.4, delay, ease: [0.45, 0, 0.2, 1] },
})

export function CalendarIcon({ delay = 0 }) {
  return (
    <svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="url(#gold)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <motion.rect x="7" y="10" width="34" height="31" rx="6" {...draw(delay)} />
      <motion.path d="M7 20h34M16 6v8M32 6v8" {...draw(delay + 0.2)} />
      <motion.path d="M24 25.5l1.9 3.8 4.2.6-3 3 .7 4.2-3.8-2-3.8 2 .7-4.2-3-3 4.2-.6z" {...draw(delay + 0.5)} />
    </svg>
  )
}

export function ClockIcon({ delay = 0 }) {
  return (
    <svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="url(#gold)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <motion.circle cx="24" cy="24" r="17" {...draw(delay)} />
      <motion.path d="M24 13v11l-7.5 4.5" {...draw(delay + 0.4)} />
      <motion.path d="M24 7.5v2M24 38.5v2M7.5 24h2M38.5 24h2" {...draw(delay + 0.6)} />
    </svg>
  )
}

export function PinIcon({ delay = 0 }) {
  return (
    <svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="url(#gold)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <motion.path d="M24 43s-13-12.2-13-22A13 13 0 0 1 37 21c0 9.800-13 22-13 22z" {...draw(delay)} />
      <motion.circle cx="24" cy="21" r="4.8" {...draw(delay + 0.5)} />
    </svg>
  )
}

export function WhatsAppIcon({ size = 24 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}
