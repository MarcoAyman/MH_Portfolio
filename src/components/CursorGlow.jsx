import { useEffect, useRef } from 'react'

export default function CursorGlow() {
  const ref = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    const el = ref.current
    let tx = -500, ty = -500
    let cx = -500, cy = -500

    const onMove = (e) => { tx = e.clientX; ty = e.clientY }
    window.addEventListener('mousemove', onMove)

    let raf
    const animate = () => {
      cx += (tx - cx) * 0.1
      cy += (ty - cy) * 0.1
      el.style.left = cx + 'px'
      el.style.top  = cy + 'px'
      raf = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return <div ref={ref} className="cursor-glow" />
}
