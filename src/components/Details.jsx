import { EVENT, MAP_URL } from '../lib/constants'
import { Reveal } from './Reveal'
import { CalendarIcon, ClockIcon, Divider, PinIcon, Sparkle } from './Ornaments'

function Item({ icon, label, delay, className = '', children }) {
  return (
    <Reveal className={`detail ${className}`} delay={delay}>
      <span className="detail__medal" aria-hidden="true">
        {icon}
      </span>
      <span className="sr-only">{label}: </span>
      {children}
    </Reveal>
  )
}

export default function Details() {
  return (
    <section className="details" aria-label="Detalhes da celebração">
      <Reveal className="ticket">
        <span className="ticket__border" aria-hidden="true" />
        <Sparkle size={20} className="ticket__star ticket__star--tl" />
        <Sparkle size={20} className="ticket__star ticket__star--tr" delay={0.8} />
        <Sparkle size={20} className="ticket__star ticket__star--bl" delay={1.6} />
        <Sparkle size={20} className="ticket__star ticket__star--br" delay={2.4} />

        <h2 className="ticket__title">FORMATURA DAVI ZANATTA</h2>
        <Divider />

        <div className="ticket__grid">
          <Item icon={<CalendarIcon delay={0.1} />} label="Data" delay={0.1} className="detail--date">
            <p className="detail__date">
              <span className="detail__day">{EVENT.date.day}</span>
              <span className="detail__month">{EVENT.date.rest}</span>
            </p>
          </Item>

          <Item icon={<ClockIcon delay={0.3} />} label="Horário" delay={0.25}>
            <p className="detail__value">{EVENT.time}</p>
          </Item>

          <Item icon={<PinIcon delay={0.5} />} label="Local" delay={0.4}>
            <p className="detail__value detail__value--place">{EVENT.place}</p>
            <a className="route" href={MAP_URL} target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                <path d="M3 11l18-8-8 18-2.2-7.8z" />
              </svg>
              Como chegar
            </a>
          </Item>
        </div>
      </Reveal>
    </section>
  )
}
