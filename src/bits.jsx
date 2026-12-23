import React, { useEffect, useRef, useState } from 'react'
import { animate, useReducedMotion } from 'framer-motion'

export const EASE = [0.16, 1, 0.3, 1]

/* Counts every number inside a string up from zero, keeping its format ("23,817", "0.66", "69 of 112"). */
export function CountUp({ text, className }) {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const [t, setT] = useState(reduced ? 1 : 0)
  useEffect(() => {
    if (reduced) { setT(1); return }
    let ctl
    // Animate when it scrolls into view; snap to the final value if a jump already carried it past the top.
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { io.disconnect(); ctl = animate(0, 1, { duration: 1.5, ease: EASE, onUpdate: setT }) }
      else if (e.boundingClientRect.bottom < 0) { io.disconnect(); setT(1) }
    }, { threshold: 0.2 })
    io.observe(ref.current)
    return () => { io.disconnect(); ctl && ctl.stop() }
  }, [reduced])
  const shown = String(text).replace(/\d[\d,]*(\.\d+)?/g, (m) => {
    const dec = (m.split('.')[1] || '').length
    const v = parseFloat(m.replace(/,/g, '')) * t
    const out = v.toFixed(dec)
    return m.includes(',') ? Number(out).toLocaleString('en-US', { minimumFractionDigits: dec }) : out
  })
  return <span ref={ref} className={className} aria-label={String(text)}>{shown}</span>
}

export function useMedia(q) {
  const [m, setM] = useState(() => window.matchMedia(q).matches)
  useEffect(() => {
    const mq = window.matchMedia(q); const f = () => setM(mq.matches)
    mq.addEventListener('change', f); return () => mq.removeEventListener('change', f)
  }, [q])
  return m
}

const paths = {
  github: <path fill="currentColor" stroke="none" d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />,
  linkedin: <path fill="currentColor" stroke="none" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.8v1.5h.06c.53-1 1.82-1.8 3.64-1.8 3.9 0 4.5 2.4 4.5 5.6v5.7h-4v-5.05c0-1.2-.02-2.75-1.7-2.75s-1.95 1.3-1.95 2.66v5.14h-4v-11Z" />,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="m4 7 8 6 8-6" /></>,
  play: <path fill="currentColor" stroke="none" d="M8 5.5v13a1 1 0 0 0 1.5.86l11-6.5a1 1 0 0 0 0-1.72l-11-6.5A1 1 0 0 0 8 5.5Z" />,
  arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
  out: <path d="M8 16 17 7m-7 0h7v7" />,
  file: <><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z" /><path d="M14 3v5h5M9 13h6M9 17h4" /></>,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  plus: <path d="M12 5v14M5 12h14" />,
  pin: <><path d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.800 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></>,
}
export function Icon({ name, size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
  )
}
