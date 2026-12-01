import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { GUEST } from '../lib/constants'
import { SplitLetters, SplitWords } from './Reveal'
import PhotoFrame from './PhotoFrame'
import { Capelo, Diploma, Sparkle } from './Ornaments'

export default function Hero({ revealed }) {
  const reduced = useReducedMotion()
  const { scrollY } = useScroll()
  const raysY = useTransform(scrollY, [0, 900], [0, 120])

  return (
    <section className="hero" id="inicio" aria-label="Apresentação do convite">
      <div className="hero__bg" aria-hidden="true">
        <motion.div className="hero__rays" style={reduced ? undefined : { y: raysY }} />
        <div className="hero__vignette" />
        <div className="hero__texture" />
      </div>

      {/* Elementos decorativos em movimento (visíveis em telas maiores) */}
      <div className="hero__decor" aria-hidden="true">
        <Capelo size={74} className="float float--a" />
        <Diploma size={84} className="float float--b" />
        <Sparkle size={22} className="float float--c" />
        <Sparkle size={14} className="float float--d" delay={1.2} />
      </div>

      <div className="hero__inner">
        <SplitWords
          as="p"
          className="hero__eyebrow"
          text="Você é nosso convidado!"
          trigger="state"
          animate={revealed}
          delay={0.7}
          stagger={0.12}
        />

        <PhotoFrame revealed={revealed} />

        <h1 className="hero__name">
          <SplitLetters text={GUEST.name} animate={revealed} delay={1.9} stagger={0.07} />
        </h1>

        <motion.span
          className="hero__rule"
          aria-hidden="true"
          initial={{ scaleX: 0, opacity: 0 }}
          animate={revealed ? { scaleX: 1, opacity: 1 } : {}}
          transition={{ duration: 1.4, delay: 2.9, ease: [0.22, 1, 0.36, 1] }}
        />

        <motion.a
          href="#convite"
          className="hero__cue"
          aria-label="Rolar para o convite"
          initial={{ opacity: 0 }}
          animate={revealed ? { opacity: 1 } : {}}
          transition={{ duration: 1.2, delay: 3.4 }}
        >
          <span className="hero__cue-line" />
        </motion.a>
      </div>
    </section>
  )
}
