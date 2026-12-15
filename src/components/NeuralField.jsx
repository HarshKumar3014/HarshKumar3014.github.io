import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import { useTheme } from '../useTheme'

/**
 * The backdrop: a slowly drifting attention network on a fixed canvas.
 * Nearby nodes link up; the pointer acts as a query token, wiring the nodes
 * around it in heat colours by how close they are; signals pulse along edges.
 * Pauses when the tab is hidden; draws one still frame under reduced motion.
 */

const PALETTES = {
  dark: {
    node: [225, 225, 230],
    nodeAlpha: 0.3,
    edge: [225, 225, 230],
    edgeAlpha: 0.08,
    heat: [
      [124, 149, 255],
      [124, 149, 255],
      [150, 160, 200],
      [150, 150, 160],
    ],
    pulse: [124, 149, 255],
  },
  light: {
    node: [23, 24, 28],
    nodeAlpha: 0.22,
    edge: [23, 24, 28],
    edgeAlpha: 0.07,
    heat: [
      [35, 70, 216],
      [35, 70, 216],
      [90, 105, 170],
      [140, 140, 150],
    ],
    pulse: [35, 70, 216],
  },
}

const LINK = 132
const REACH = 230

function heatColor(stops, w) {
  // w: 1 = closest (warmest) → 0 = farthest (coolest)
  const t = (1 - w) * (stops.length - 1)
  const i = Math.min(stops.length - 2, Math.floor(t))
  const f = t - i
  return stops[i].map((v, j) => Math.round(v + (stops[i + 1][j] - v) * f))
}

export default function NeuralField() {
  const ref = useRef(null)
  const { theme } = useTheme()
  const still = useReducedMotion()

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const pal = PALETTES[theme === 'dark' ? 'dark' : 'light']
    const pointer = { x: -1e4, y: -1e4, on: false }
    let w = 0
    let h = 0
    let nodes = []
    let pulses = []
    let raf = 0
    let lastPulse = 0

    const seed = () => {
      const count = Math.round(Math.min(130, Math.max(36, (w * h) / 12500)))
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        r: 0.7 + Math.random() * 1.5,
      }))
      pulses = []
    }

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      seed()
      if (still) draw(0)
    }

    const spawnPulse = (now) => {
      const a = nodes[Math.floor(Math.random() * nodes.length)]
      let best = null
      let bestD = LINK
      for (const b of nodes) {
        if (b === a) continue
        const d = Math.hypot(a.x - b.x, a.y - b.y)
        if (d < bestD && d > 30) {
          best = b
          bestD = d
        }
      }
      if (best) pulses.push({ a, b: best, t0: now, dur: 700 + Math.random() * 600 })
    }

    function draw(now) {
      ctx.clearRect(0, 0, w, h)
      const [er, eg, eb] = pal.edge

      // edges between nearby nodes
      ctx.lineWidth = 0.7
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const d2 = dx * dx + dy * dy
          if (d2 > LINK * LINK) continue
          const alpha = (1 - Math.sqrt(d2) / LINK) * pal.edgeAlpha
          ctx.strokeStyle = `rgba(${er},${eg},${eb},${alpha})`
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
          ctx.stroke()
        }
      }

      // the pointer as a query: attention lines to nearby nodes
      if (pointer.on) {
        for (const n of nodes) {
          const d = Math.hypot(n.x - pointer.x, n.y - pointer.y)
          if (d > REACH) continue
          const wgt = 1 - d / REACH
          const [r, g, b] = heatColor(pal.heat, wgt)
          ctx.strokeStyle = `rgba(${r},${g},${b},${0.12 + wgt * 0.6})`
          ctx.lineWidth = 0.5 + wgt * 1.6
          ctx.beginPath()
          ctx.moveTo(pointer.x, pointer.y)
          ctx.lineTo(n.x, n.y)
          ctx.stroke()
          ctx.fillStyle = `rgba(${r},${g},${b},${0.25 * wgt})`
          ctx.beginPath()
          ctx.arc(n.x, n.y, n.r + 5 * wgt, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      // nodes
      const [nr, ng, nb] = pal.node
      ctx.fillStyle = `rgba(${nr},${ng},${nb},${pal.nodeAlpha})`
      for (const n of nodes) {
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
        ctx.fill()
      }

      // signals travelling along edges
      const [pr, pg, pb] = pal.pulse
      pulses = pulses.filter((p) => now - p.t0 < p.dur)
      for (const p of pulses) {
        const t = (now - p.t0) / p.dur
        const x = p.a.x + (p.b.x - p.a.x) * t
        const y = p.a.y + (p.b.y - p.a.y) * t
        const fade = Math.sin(Math.PI * t)
        ctx.strokeStyle = `rgba(${pr},${pg},${pb},${0.35 * fade})`
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.moveTo(p.a.x, p.a.y)
        ctx.lineTo(x, y)
        ctx.stroke()
        ctx.fillStyle = `rgba(${pr},${pg},${pb},${0.9 * fade})`
        ctx.beginPath()
        ctx.arc(x, y, 1.8, 0, Math.PI * 2)
        ctx.fill()
        ctx.fillStyle = `rgba(${pr},${pg},${pb},${0.18 * fade})`
        ctx.beginPath()
        ctx.arc(x, y, 6, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const step = (now) => {
      for (const n of nodes) {
        if (pointer.on) {
          const dx = pointer.x - n.x
          const dy = pointer.y - n.y
          const d = Math.hypot(dx, dy)
          if (d < REACH && d > 1) {
            n.vx += (dx / d) * 0.004
            n.vy += (dy / d) * 0.004
          }
        }
        n.vx *= 0.995
        n.vy *= 0.995
        // keep a minimum drift so the field never freezes
        const sp = Math.hypot(n.vx, n.vy)
        if (sp < 0.06) {
          n.vx += (Math.random() - 0.5) * 0.02
          n.vy += (Math.random() - 0.5) * 0.02
        }
        n.x += n.vx
        n.y += n.vy
        if (n.x < -20) n.x = w + 20
        if (n.x > w + 20) n.x = -20
        if (n.y < -20) n.y = h + 20
        if (n.y > h + 20) n.y = -20
      }
      if (now - lastPulse > 260) {
        spawnPulse(now)
        lastPulse = now
      }
      draw(now)
      raf = requestAnimationFrame(step)
    }

    const onMove = (e) => {
      pointer.x = e.clientX
      pointer.y = e.clientY
      pointer.on = true
    }
    const onLeave = () => {
      pointer.on = false
    }
    const onVisibility = () => {
      cancelAnimationFrame(raf)
      if (!document.hidden && !still) raf = requestAnimationFrame(step)
    }

    resize()
    window.addEventListener('resize', resize)
    if (!still) {
      window.addEventListener('pointermove', onMove, { passive: true })
      document.documentElement.addEventListener('pointerleave', onLeave)
      document.addEventListener('visibilitychange', onVisibility)
      raf = requestAnimationFrame(step)
    }

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [theme, still])

  return (
    <div className="pointer-events-none fixed inset-0 -z-10" aria-hidden="true">
      <canvas ref={ref} className="absolute inset-0" />
    </div>
  )
}
