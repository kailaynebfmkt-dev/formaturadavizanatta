import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

// Partículas douradas flutuando lentamente. Um único canvas fixo, com sprites
// pré-renderizados (sem shadowBlur), pausa automática em abas ocultas.

function makeGlowSprite() {
  const s = 64
  const c = document.createElement('canvas')
  c.width = c.height = s
  const g = c.getContext('2d')
  const grad = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2)
  grad.addColorStop(0, 'rgba(255, 244, 214, 1)')
  grad.addColorStop(0.18, 'rgba(240, 212, 140, 0.95)')
  grad.addColorStop(0.5, 'rgba(214, 176, 96, 0.28)')
  grad.addColorStop(1, 'rgba(214, 176, 96, 0)')
  g.fillStyle = grad
  g.fillRect(0, 0, s, s)
  return c
}

function makeSparkleSprite() {
  const s = 64
  const c = document.createElement('canvas')
  c.width = c.height = s
  const g = c.getContext('2d')
  const m = s / 2
  g.fillStyle = 'rgba(255, 240, 200, 1)'
  g.beginPath()
  g.moveTo(m, 2)
  g.quadraticCurveTo(m, m, s - 2, m)
  g.quadraticCurveTo(m, m, m, s - 2)
  g.quadraticCurveTo(m, m, 2, m)
  g.quadraticCurveTo(m, m, m, 2)
  g.fill()
  return c
}

export default function GoldDust() {
  const ref = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const glow = makeGlowSprite()
    const sparkle = makeSparkleSprite()
    let w = 0
    let h = 0
    let dpr = 1
    let parts = []
    let raf = 0
    let last = 0

    const rand = (a, b) => a + Math.random() * (b - a)

    function spawn(initial) {
      const isSparkle = Math.random() < 0.16
      return {
        x: rand(0, w),
        y: initial ? rand(0, h) : h + rand(10, 60),
        size: isSparkle ? rand(7, 13) : rand(4, 11),
        vy: -rand(5, 16),
        sway: rand(6, 20),
        phase: rand(0, Math.PI * 2),
        speed: rand(0.2, 0.7),
        tw: rand(0.6, 1.6),
        base: rand(0.35, 0.95),
        sparkle: isSparkle,
      }
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 1.75)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const target = Math.round(Math.min(78, Math.max(26, (w * h) / 12000)))
      const count = reduced ? Math.min(target, 22) : target
      parts = Array.from({ length: count }, () => spawn(true))
      if (reduced) draw(0, true)
    }

    function draw(t, still) {
      ctx.clearRect(0, 0, w, h)
      for (const p of parts) {
        const x = p.x + (still ? 0 : Math.sin(t * 0.001 * p.speed + p.phase) * p.sway)
        const twinkle = still ? 0.7 : 0.55 + 0.45 * Math.sin(t * 0.001 * p.tw + p.phase)
        ctx.globalAlpha = p.base * twinkle
        const img = p.sparkle ? sparkle : glow
        const sz = p.sparkle ? p.size * (0.8 + 0.4 * twinkle) : p.size
        ctx.drawImage(img, x - sz / 2, p.y - sz / 2, sz, sz)
      }
      ctx.globalAlpha = 1
    }

    function frame(t) {
      const dt = Math.min(0.05, (t - last) / 1000 || 0.016)
      last = t
      for (let i = 0; i < parts.length; i++) {
        const p = parts[i]
        p.y += p.vy * dt
        if (p.y < -20) parts[i] = spawn(false)
      }
      draw(t, false)
      raf = requestAnimationFrame(frame)
    }

    resize()
    window.addEventListener('resize', resize)
    if (!reduced) raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [reduced])

  return <canvas ref={ref} className="gold-dust" aria-hidden="true" />
}
