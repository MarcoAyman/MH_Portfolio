import { useEffect, useRef } from 'react'

const COLORS = ['#ff2d95', '#00e5ff', '#8b5cf6', '#ffffff', '#ffffff']

export default function StarField() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let raf
    let scrollY = 0

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()

    const stars = Array.from({ length: 140 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 1.4 + 0.3,
      vx: (Math.random() - 0.5) * 0.12,
      vy: (Math.random() - 0.5) * 0.12,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      phase: Math.random() * Math.PI * 2,
      speed: 0.01 + Math.random() * 0.02,
    }))

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const py = scrollY * 0.18

      for (const s of stars) {
        s.phase += s.speed
        const alpha = 0.45 + Math.sin(s.phase) * 0.45
        const ry = s.y - py

        // soft halo
        ctx.save()
        ctx.globalAlpha = alpha * 0.25
        ctx.fillStyle = s.color
        ctx.shadowColor = s.color
        ctx.shadowBlur = 12
        ctx.beginPath()
        ctx.arc(s.x, ry, s.r * 3.5, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()

        // bright core
        ctx.save()
        ctx.globalAlpha = alpha
        ctx.fillStyle = s.color
        ctx.shadowColor = s.color
        ctx.shadowBlur = 8
        ctx.beginPath()
        ctx.arc(s.x, ry, s.r, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()

        s.x += s.vx
        s.y += s.vy
        if (s.x < 0) s.x = canvas.width
        if (s.x > canvas.width) s.x = 0
        if (s.y < -20) s.y = canvas.height + 20
        if (s.y > canvas.height + 20) s.y = -20
      }

      raf = requestAnimationFrame(draw)
    }

    const onScroll = () => { scrollY = window.scrollY }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', resize)
    draw()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{ position: 'fixed', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 0 }}
      aria-hidden="true"
    />
  )
}
