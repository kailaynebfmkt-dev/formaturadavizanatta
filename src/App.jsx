import { useCallback, useEffect, useRef, useState } from 'react'
import { MotionConfig, useReducedMotion } from 'framer-motion'
import useAssetsReady from './hooks/useAssetsReady'
import { createMusic } from './lib/music'
import GoldDust from './components/GoldDust'
import Confetti from './components/Confetti'
import Intro from './components/Intro'
import Hero from './components/Hero'
import Invitation from './components/Invitation'
import Details from './components/Details'
import RsvpButton from './components/RsvpButton'
import Finale from './components/Finale'
import SoundToggle from './components/SoundToggle'
import { GoldDefs, Sparkle } from './components/Ornaments'
import { Reveal } from './components/Reveal'

const TEXT_MS = 3600 // tempo da frase de abertura
const OPEN_MS = 2700 // tempo das cortinas se abrindo

export default function App() {
  const reduced = useReducedMotion()
  const ready = useAssetsReady()
  const [rawStage, setStage] = useState(reduced ? 'done' : 'wait')
  const [playing, setPlaying] = useState(false)
  const music = useRef(null)

  // Sequência da abertura: espera os recursos, mostra a frase, abre as cortinas.
  const stage = rawStage === 'wait' && ready ? 'text' : rawStage

  useEffect(() => {
    if (stage === 'text') {
      const t = setTimeout(() => setStage('open'), TEXT_MS)
      return () => clearTimeout(t)
    }
    if (stage === 'open') {
      const t = setTimeout(() => setStage('done'), OPEN_MS)
      return () => clearTimeout(t)
    }
  }, [stage])

  // Trava a rolagem durante a abertura
  useEffect(() => {
    const root = document.documentElement
    if (stage !== 'done') {
      root.classList.add('is-locked')
      window.scrollTo(0, 0)
    } else {
      root.classList.remove('is-locked')
    }
    return () => root.classList.remove('is-locked')
  }, [stage])

  const skip = useCallback(() => setStage((s) => (s === 'wait' || s === 'text' ? 'open' : s)), [])

  // Música: nunca inicia sozinha; pausa quando a aba fica oculta.
  useEffect(() => {
    music.current = createMusic()
    const onVis = () => (document.hidden ? music.current?.suspend() : music.current?.resume())
    document.addEventListener('visibilitychange', onVis)
    return () => {
      document.removeEventListener('visibilitychange', onVis)
      music.current?.stop()
    }
  }, [])

  const toggleMusic = useCallback(async () => {
    const m = music.current
    if (!m) return
    if (m.isPlaying()) {
      m.stop()
      setPlaying(false)
    } else {
      const ok = await m.play()
      setPlaying(!!ok)
    }
  }, [])

  const revealed = stage === 'open' || stage === 'done'

  return (
    <MotionConfig reducedMotion="user">
      <GoldDefs />
      <GoldDust />
      <Confetti />
      <SoundToggle playing={playing} onToggle={toggleMusic} visible={stage === 'open' || stage === 'done'} />

      {stage !== 'done' && <Intro stage={stage} onSkip={skip} />}

      <main className="page">
        <Hero revealed={revealed} />
        <Invitation />
        <Details />

        <section className="rsvp-section" aria-label="Confirmação de presença">
          <Reveal y={20}>
            <RsvpButton />
          </Reveal>
          <Sparkle size={16} className="rsvp-section__sp rsvp-section__sp--1" />
          <Sparkle size={12} className="rsvp-section__sp rsvp-section__sp--2" delay={1.4} />
        </section>

        <Finale />
      </main>
    </MotionConfig>
  )
}
