import { motion } from 'framer-motion'
import { SplitWords } from './Reveal'
import { Sparkle } from './Ornaments'

const CURTAIN_EASE = [0.76, 0, 0.18, 1]

/**
 * Abertura cinematográfica: cortinas de veludo azul com acabamento dourado,
 * luz atravessando a tela e a frase de boas vindas. Ao abrir, revela o convite.
 *
 * stage: 'wait' | 'text' | 'open' (o pai desmonta em 'done')
 */
export default function Intro({ stage, onSkip }) {
  const open = stage === 'open'
  const showText = stage === 'text'

  return (
    <div className="intro" aria-hidden={open ? 'true' : undefined}>
      {/* Cortina esquerda */}
      <motion.div
        className="curtain curtain--l"
        initial={false}
        animate={{ x: open ? '-104%' : '0%', scaleX: open ? 0.55 : 1 }}
        transition={{ duration: 2.3, ease: CURTAIN_EASE }}
      >
        <span className="curtain__trim" />
      </motion.div>

      {/* Cortina direita */}
      <motion.div
        className="curtain curtain--r"
        initial={false}
        animate={{ x: open ? '104%' : '0%', scaleX: open ? 0.55 : 1 }}
        transition={{ duration: 2.3, ease: CURTAIN_EASE }}
      >
        <span className="curtain__trim" />
      </motion.div>

      {/* Luz suave atravessando a tela */}
      {!open && <div className="intro__beam" />}

      {/* Frase de abertura */}
      <motion.div
        className="intro__text"
        initial={false}
        animate={{ opacity: open ? 0 : 1, y: open ? -14 : 0, filter: open ? 'blur(6px)' : 'blur(0px)' }}
        transition={{ duration: 0.9, ease: 'easeInOut' }}
      >
        <Sparkle size={20} className="intro__spark" />
        <SplitWords
          as="p"
          text="Um momento especial está chegando..."
          className="intro__phrase"
          trigger="state"
          animate={showText || open}
          delay={0.25}
          stagger={0.16}
        />
      </motion.div>

      {!open && (
        <button type="button" className="intro__skip" onClick={onSkip}>
          Pular abertura
        </button>
      )}
    </div>
  )
}
