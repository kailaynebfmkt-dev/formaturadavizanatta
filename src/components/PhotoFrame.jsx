import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { PHOTO } from '../lib/constants'
import { Sparkle } from './Ornaments'

const EASE = [0.22, 1, 0.36, 1]

/**
 * Foto do Davi em moldura em arco: preservada por inteiro (sem recorte nem distorção,
 * a proporção do arco é a mesma da fotografia), com brilho dourado, profundidade
 * e parallax muito sutil no scroll.
 */
export default function PhotoFrame({ revealed }) {
  const reduced = useReducedMotion()
  const { scrollY } = useScroll()
  const frameY = useTransform(scrollY, [0, 900], [0, -46])
  const glowY = useTransform(scrollY, [0, 900], [0, 40])
  const sparkY = useTransform(scrollY, [0, 900], [0, -90])

  return (
    <motion.div className="frame" style={reduced ? undefined : { y: frameY }}>
      <motion.div className="frame__glow" style={reduced ? undefined : { y: glowY }} aria-hidden="true" />

      <motion.div
        className="frame__stage"
        initial={{ opacity: 0, y: 70, scale: 1.05, filter: 'brightness(0.35) blur(10px)' }}
        animate={
          revealed
            ? { opacity: 1, y: 0, scale: 1, filter: 'brightness(1) blur(0px)' }
            : { opacity: 0, y: 70, scale: 1.05, filter: 'brightness(0.35) blur(10px)' }
        }
        transition={{ duration: 2.1, ease: EASE, delay: revealed ? 0.55 : 0 }}
      >
        <span className="frame__ring" aria-hidden="true" />
        <span className="frame__ring frame__ring--inner" aria-hidden="true" />

        <div className="frame__photo">
          <img
            src={PHOTO.src}
            srcSet={PHOTO.srcSet}
            sizes="(max-width: 600px) 80vw, 440px"
            width={PHOTO.width}
            height={PHOTO.height}
            alt={PHOTO.alt}
            decoding="async"
            fetchPriority="high"
            draggable="false"
          />
          <span className="frame__sheen" aria-hidden="true" />
        </div>

        {/* Estrelas ao redor, em profundidades diferentes */}
        <motion.span className="frame__stars" style={reduced ? undefined : { y: sparkY }} aria-hidden="true">
          <Sparkle size={26} className="fs fs1" delay={0} />
          <Sparkle size={16} className="fs fs2" delay={0.9} />
          <Sparkle size={20} className="fs fs3" delay={1.7} />
          <Sparkle size={13} className="fs fs4" delay={0.4} />
          <Sparkle size={22} className="fs fs5" delay={2.3} />
        </motion.span>
      </motion.div>
    </motion.div>
  )
}
