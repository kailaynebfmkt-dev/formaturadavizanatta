import { Reveal, SplitWords } from './Reveal'
import { Capelo, Divider, Sparkle, Wave } from './Ornaments'

export default function Invitation() {
  return (
    <section className="invite" id="convite">
      <Wave fill="var(--offwhite)" />
      <div className="invite__inner">
        <Reveal y={20} className="invite__icon">
          <Capelo size={58} className="bob" />
        </Reveal>

        <SplitWords as="h2" className="invite__title" text="Você é nosso convidado!" stagger={0.1} />

        <Reveal as="p" className="invite__text" delay={0.15}>
          Com muita alegria, convidamos você para celebrar um momento muito especial:{' '}
          <em>a formatura do Davi Zanatta!</em>
        </Reveal>

        <Reveal className="invite__sep" y={10}>
          <Divider>
            <Sparkle size={15} />
          </Divider>
        </Reveal>

        <Reveal as="p" className="invite__text" delay={0.1}>
          Uma noite de alegria, conquistas e momentos inesquecíveis. Sua presença tornará essa celebração ainda mais
          especial!
        </Reveal>
      </div>

      <Sparkle size={18} className="invite__sp invite__sp--1" />
      <Sparkle size={12} className="invite__sp invite__sp--2" delay={1.1} />
      <Sparkle size={16} className="invite__sp invite__sp--3" delay={2} />
    </section>
  )
}
