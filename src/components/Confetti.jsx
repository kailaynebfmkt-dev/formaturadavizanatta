import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import { registerConfetti } from '../lib/confettiBus'

const COLORS = ['#e8cf93', '#d4af61', '#f6ead0', '#fffaf0', '#2a4bd0', '#6f8cf0', '#f1e2bd']

// Confetes delicados. O laço só roda quando há peças ou chuva ativa.
export default function Confetti() {
  const ref = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    let w = 0
    let h = 0
    let dpr = 1
    let pieces = []
    let raining = false
    let raf = 0
    let last = 0
    let spawnAcc = 0

    const rand = (a, b) => a + Math.random() * (b - a)

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 1.75)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    function piece(x, y, vx, vy) {
      return {
        x, y, vx, vy,
        rot: rand(0, Math.PI * 2),
        vr: rand(-4, 4),
        w: rand(4, 8),
        h: rand(7, 13),
        flip: rand(0, Math.PI * 2),
        flipSpeed: rand(4, 9),
        color: COLORS[(Math.random() * COLORS.length) | 0],
        shape: Math.random() < 0.18 ? 'star' : Math.random() < 0.3 ? 'dot' : 'rect',
        life: 0,
        ttl: rand(3.6, 6),
      }
    }

    function start() {
      if (!raf) {
        last = performance.now()
        raf = requestAnimationFrame(frame)
      }
    }

    function onMsg(msg) {
      if (reduced) return
      if (msg.type === 'burst') {
        const n = msg.count
        for (let i = 0; i < n; i++) {
          const a = rand(-Math.PI * 0.95, -Math.PI * 0.05)
          const sp = rand(220, 560)
          pieces.push(piece(msg.x, msg.y, Math.cos(a) * sp, Math.sin(a) * sp))
        }
        start()
      } else if (msg.type === 'rain') {
        raining = msg.on
        if (raining) start()
      }
    }

    function drawStar(r) {
      ctx.beginPath()
      for (let i = 0; i < 10; i++) {
        const rad = i % 2 ? r * 0.45 : r
        const a = (Math.PI / 5) * i - Math.PI / 2
        ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad)
      }
      ctx.closePath()
      ctx.fill()
    }

    function frame(t) {
      const dt = Math.min(0.04, (t - last) / 1000)
      last = t

      if (raining) {
        spawnAcc += dt * 9
        while (spawnAcc >= 1) {
          spawnAcc -= 1
          pieces.push(piece(rand(0, w), -14, rand(-24, 24), rand(40, 90)))
        }
      }

      ctx.clearRect(0, 0, w, h)
      for (let i = pieces.length - 1; i >= 0; i--) {
        const p = pieces[i]
        p.life += dt
        p.vy += 520 * dt
        p.vx *= Math.pow(0.12, dt)
        p.vy = Math.min(p.vy * Math.pow(0.35, dt), 170) // resistência do ar + velocidade terminal suave
        p.x += (p.vx + Math.sin(p.life * 3 + p.flip) * 18) * dt
        p.y += p.vy * dt
        p.rot += p.vr * dt
        p.flip += p.flipSpeed * dt
        if (p.y > h + 20 || p.life > p.ttl) {
          pieces.splice(i, 1)
          continue
        }
        const fade = p.life > p.ttl - 0.8 ? Math.max(0, (p.ttl - p.life) / 0.8) : 1
        ctx.save()
        ctx.globalAlpha = fade
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rot)
        ctx.fillStyle = p.color
        if (p.shape === 'rect') {
          ctx.scale(1, Math.cos(p.flip))
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h)
        } else if (p.shape === 'dot') {
          ctx.beginPath()
          ctx.arc(0, 0, p.w / 2, 0, Math.PI * 2)
          ctx.fill()
        } else {
          drawStar(p.h * 0.6)
        }
        ctx.restore()
      }

      if (pieces.length || raining) raf = requestAnimationFrame(frame)
      else {
        raf = 0
        ctx.clearRect(0, 0, w, h)
      }
    }

    resize()
    window.addEventListener('resize', resize)
    const unregister = registerConfetti(onMsg)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      unregister()
    }
  }, [reduced])

  return <canvas ref={ref} className="confetti" aria-hidden="true" />
}
