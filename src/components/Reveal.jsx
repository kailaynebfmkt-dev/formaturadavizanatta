import { Fragment } from 'react'
import { motion } from 'framer-motion'

const EASE = [0.22, 1, 0.36, 1]

/** Entrada suave de elementos conforme aparecem na tela (fade + movimento vertical). */
export function Reveal({ children, delay = 0, y = 28, as = 'div', className = '', ...rest }) {
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 1.1, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

/**
 * Texto que sobe palavra por palavra por trás de uma máscara.
 * `animate` permite controlar por estado (abertura); sem ele usa whileInView.
 */
export function SplitWords({ text, as = 'span', className = '', delay = 0, stagger = 0.07, animate, trigger = 'view' }) {
  const Tag = motion[as]
  const words = text.split(' ')
  const control =
    trigger === 'state'
      ? { initial: 'hidden', animate: animate ? 'show' : 'hidden' }
      : { initial: 'hidden', whileInView: 'show', viewport: { once: true, margin: '0px 0px -10% 0px' } }
  return (
    <Tag
      className={`split ${className}`}
      aria-label={text}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
      {...control}
    >
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="split__mask" aria-hidden="true">
            <motion.span
              className="split__word"
              variants={{
                hidden: { y: '108%', opacity: 0 },
                show: { y: '0%', opacity: 1, transition: { duration: 1.05, ease: EASE } },
              }}
            >
              {w}
            </motion.span>
          </span>
          {i < words.length - 1 ? ' ' : ''}
        </Fragment>
      ))}
    </Tag>
  )
}

/** Letras surgindo uma a uma, usado no nome em destaque. */
export function SplitLetters({ text, className = '', delay = 0, stagger = 0.06, animate = true }) {
  const letters = Array.from(text)
  return (
    <motion.span
      className={`letters ${className}`}
      aria-label={text}
      initial="hidden"
      animate={animate ? 'show' : 'hidden'}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
    >
      {letters.map((c, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          className="letters__char"
          variants={{
            hidden: { opacity: 0, y: 26, filter: 'blur(10px)' },
            show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 1.1, ease: EASE } },
          }}
        >
          {c === ' ' ? ' ' : c}
        </motion.span>
      ))}
    </motion.span>
  )
}
