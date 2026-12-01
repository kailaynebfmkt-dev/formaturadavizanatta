import { useEffect, useRef } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'
import { burstConfetti, rainConfetti } from '../lib/confettiBus'
import { Reveal, SplitWords } from './Reveal'
import { Capelo, Divider, Sparkle, Wave } from './Ornaments'

export default function Finale() {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const inView = useInView(ref, { amount: 0.45 })
  const fired = useRef(false)

  useEffect(() => {
    if (reduced) return
    rainConfetti(inView)
    if (inView && !fired.current) {
      fired.current = true
      const w = window.innerWidth
      const h = window.innerHeight
      setTimeout(() => {
        burstConfetti(w * 0.22, h * 0.8, 30)
        burstConfetti(w * 0.78, h * 0.8, 30)
      }, 700)
    }
    return () => rainConfetti(false)
  }, [inView, reduced])

  return (
    <section className="finale" ref={ref} aria-label="Encerramento">
      <Wave fill="var(--navy)" />
      <div className="finale__glow" aria-hidden="true" />

      <div className="finale__inner">
        <Reveal y={16}>
          <Capelo size={52} className="bob" />
        </Reveal>

        <SplitWords
          as="p"
          className="finale__msg"
          text="Estamos esperando você para celebrar esse dia tão especial!"
          stagger={0.09}
        />

        <Reveal className="finale__sep" y={8}>
          <Divider>
            <Sparkle size={16} />
          </Divider>
        </Reveal>

        <Reveal as="p" className="finale__sign" delay={0.15} y={22}>
          <strong>Davi Zanatta</strong>
        </Reveal>

        <Reveal as="p" className="finale__bye" delay={0.3} y={14}>
          Com carinho, esperamos por você!
        </Reveal>
      </div>

      <Sparkle size={22} className="finale__sp finale__sp--1" />
      <Sparkle size={14} className="finale__sp finale__sp--2" delay={1.2} />
      <Sparkle size={18} className="finale__sp finale__sp--3" delay={2.1} />
      <Sparkle size={12} className="finale__sp finale__sp--4" delay={0.6} />
    </section>
  )
}
