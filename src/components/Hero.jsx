import { useState, useEffect, lazy, Suspense } from 'react'
import { motion } from 'framer-motion'

const HeroScene = lazy(() => import('./HeroScene'))

const ROLES = [
  'AI & Full Stack Developer',
  'LLM Pipeline Engineer',
  'RAG Systems Builder',
  'Backend Architect',
  'Production ML Developer',
]

const ORBS = [
  { color: 'rgba(255,45,149,.22)', size: 320, style: { top: '18%', left: '12%' }, delay: 0 },
  { color: 'rgba(0,229,255,.18)',  size: 260, style: { top: '58%', right: '10%' }, delay: 2 },
  { color: 'rgba(139,92,246,.18)', size: 220, style: { top: '38%', left: '4%'  }, delay: 4 },
  { color: 'rgba(255,45,149,.13)', size: 190, style: { bottom: '18%', right: '28%' }, delay: 1 },
  { color: 'rgba(0,229,255,.12)',  size: 160, style: { top: '12%', right: '22%' }, delay: 3 },
]

export default function Hero() {
  const [idx,     setIdx]     = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const id = setInterval(() => {
      setVisible(false)
      setTimeout(() => { setIdx(i => (i + 1) % ROLES.length); setVisible(true) }, 380)
    }, 2800)
    return () => clearInterval(id)
  }, [])

  return (
    <section
      id="hero"
      style={{ position: 'relative', height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}
    >
      {/* Grid overlay */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: 'linear-gradient(rgba(0,229,255,.025) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,255,.025) 1px, transparent 1px)',
        backgroundSize: '50px 50px',
      }} />

      {/* Aura rings */}
      <div className="aura-ring aura-ring-1" />
      <div className="aura-ring aura-ring-2" />
      <div className="aura-ring aura-ring-3" />

      {/* Floating orbs */}
      {ORBS.map((o, i) => (
        <motion.div
          key={i}
          animate={{ y: [0, -28, 0] }}
          transition={{ duration: 8 + i * 1.5, repeat: Infinity, ease: 'easeInOut', delay: o.delay }}
          style={{
            position: 'absolute', width: o.size, height: o.size,
            borderRadius: '50%', background: o.color,
            filter: 'blur(50px)', pointerEvents: 'none',
            ...o.style,
          }}
        />
      ))}

      {/* Three.js 3D scene */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
        <Suspense fallback={null}>
          <HeroScene />
        </Suspense>
      </div>

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', padding: '0 1.5rem', maxWidth: 700 }}>
        <motion.p
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          style={{
            display: 'inline-block', padding: '.35rem 1.1rem',
            border: '1px solid rgba(255,45,149,.4)', borderRadius: 100,
            fontSize: '.82rem', color: '#ff2d95',
            background: 'rgba(255,45,149,.1)', marginBottom: '1.4rem',
            letterSpacing: '.05em',
          }}
        >
          Hello, I'm
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.7 }}
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 'clamp(2.8rem, 8vw, 5.5rem)',
            fontWeight: 800,
            lineHeight: 1.05,
            marginBottom: '1rem',
            background: 'linear-gradient(135deg, #fff 0%, #ff2d95 55%, #00e5ff 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            animation: 'titleGlow 5s ease-in-out infinite',
          }}
        >
          Marco Hanna
        </motion.h1>

        {/* Role cycling */}
        <div style={{ height: '2.2rem', marginBottom: '1.2rem', overflow: 'hidden', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <motion.p
            key={idx}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : -12 }}
            transition={{ duration: 0.35 }}
            style={{ fontSize: 'clamp(1rem, 2.5vw, 1.35rem)', color: '#00e5ff', fontWeight: 500 }}
          >
            {ROLES[idx]}
          </motion.p>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.65 }}
          style={{ color: '#8892a4', maxWidth: 480, margin: '0 auto 2.2rem', fontSize: '1rem', lineHeight: 1.75 }}
        >
          I build production-grade AI systems and backend services — designing LLM
          pipelines, deploying cloud-based applications, and shipping end-to-end
          products from API to user interface.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85 }}
          style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}
        >
          <a href="#projects" className="btn-neon" onClick={e => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }) }}>
            <i className="fas fa-rocket" /> View My Work
          </a>
          <a href="#contact" className="btn-outline" onClick={e => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }}>
            <i className="fas fa-envelope" /> Get in Touch
          </a>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        style={{
          position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '.4rem',
          color: '#8892a4', fontSize: '.72rem', letterSpacing: '.12em',
          textTransform: 'uppercase', zIndex: 2,
        }}
      >
        <span>Scroll</span>
        <div style={{ width: 22, height: 38, border: '1px solid rgba(255,255,255,.25)', borderRadius: 12, display: 'flex', justifyContent: 'center', paddingTop: 5 }}>
          <motion.div
            animate={{ y: [0, 14, 0], opacity: [1, 0, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            style={{ width: 4, height: 8, borderRadius: 2, background: '#00e5ff' }}
          />
        </div>
      </motion.div>
    </section>
  )
}
