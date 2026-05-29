import { useRef, useState, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import { EVOLUTION, NARRATIVE } from '../data/journey'
import { useProjectModal } from '../context/ModalContext'

function useIsMobile(bp = 760) {
  const [m, setM] = useState(typeof window !== 'undefined' ? window.innerWidth <= bp : false)
  useEffect(() => {
    const on = () => setM(window.innerWidth <= bp)
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [bp])
  return m
}

function Node({ proj, arc, index, inView, onOpen, mobile }) {
  const accent = proj.accentColor
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.9 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ delay: index * 0.18, type: 'spring', stiffness: 200, damping: 20 }}
      onClick={() => onOpen(proj.id)}
      whileHover={{ y: -6 }}
      style={{
        flex: 1, cursor: 'pointer', position: 'relative',
        padding: mobile ? '1.2rem 1.2rem 1.2rem 2.6rem' : '0 .6rem',
        textAlign: mobile ? 'left' : 'center',
        minWidth: 0,
      }}
    >
      {/* Numbered orb */}
      <div style={{
        position: mobile ? 'absolute' : 'relative',
        left: mobile ? -2 : 'auto',
        top: mobile ? '1.2rem' : 'auto',
        width: mobile ? 44 : 64, height: mobile ? 44 : 64, borderRadius: '50%',
        margin: mobile ? 0 : '0 auto 1rem',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: `radial-gradient(circle at 35% 30%, ${accent}, ${accent}66)`,
        boxShadow: `0 0 26px ${accent}77, 0 0 0 6px ${accent}14`,
        fontFamily: "'Space Grotesk', sans-serif", fontWeight: 800,
        fontSize: mobile ? '1.05rem' : '1.4rem', color: '#080b12',
        zIndex: 2, flexShrink: 0,
      }}>
        {index + 1}
        <motion.span
          animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeOut', delay: index * 0.3 }}
          style={{ position: 'absolute', inset: 0, borderRadius: '50%', border: `2px solid ${accent}` }}
        />
      </div>

      <div className="glass-card" style={{ padding: '1.1rem', borderColor: `${accent}33` }}>
        <div style={{ fontSize: '.66rem', letterSpacing: '.1em', textTransform: 'uppercase', color: accent, fontWeight: 700, marginBottom: '.35rem' }}>
          {arc?.stepLabel || proj.journeySubtitle}
        </div>
        <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1rem', fontWeight: 700, color: '#f0f4ff', marginBottom: '.4rem', lineHeight: 1.25 }}>
          {proj.journeyTitle}
        </h3>
        <p style={{ fontSize: '.8rem', color: '#8892a4', lineHeight: 1.55, marginBottom: '.7rem' }}>
          {proj.journeyRole}
        </p>
        <span style={{ fontSize: '.74rem', color: accent, fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '.35rem' }}>
          Explore <i className="fas fa-arrow-right" style={{ fontSize: '.65rem' }} />
        </span>
      </div>

      {arc?.transition && index > 0 && !mobile && (
        <p style={{ fontSize: '.68rem', color: '#6b7488', marginTop: '.7rem', lineHeight: 1.4, fontStyle: 'italic', padding: '0 .3rem' }}>
          ↑ {arc.transition}
        </p>
      )}
    </motion.div>
  )
}

function Connector({ accent, nextAccent, inView, delay, mobile }) {
  if (mobile) {
    return (
      <div style={{ position: 'absolute', left: 20, top: 0, bottom: 0, width: 2, background: 'rgba(255,255,255,.07)' }}>
        <motion.div
          initial={{ scaleY: 0 }} animate={inView ? { scaleY: 1 } : {}}
          transition={{ delay, duration: 0.5 }}
          style={{ position: 'absolute', inset: 0, transformOrigin: 'top', background: `linear-gradient(180deg, ${accent}, ${nextAccent})`, borderRadius: 2 }}
        />
      </div>
    )
  }
  return (
    <div style={{ flex: '0 0 40px', height: 2, alignSelf: 'flex-start', marginTop: 31, position: 'relative', background: 'rgba(255,255,255,.07)', borderRadius: 2 }}>
      <motion.div
        initial={{ scaleX: 0 }} animate={inView ? { scaleX: 1 } : {}}
        transition={{ delay, duration: 0.45 }}
        style={{ position: 'absolute', inset: 0, transformOrigin: 'left', background: `linear-gradient(90deg, ${accent}, ${nextAccent})`, borderRadius: 2 }}
      />
    </div>
  )
}

export default function JourneyTimeline() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const { openProject } = useProjectModal()
  const mobile = useIsMobile()

  const arcById = Object.fromEntries((NARRATIVE.arc || []).map(a => [a.id, a]))

  return (
    <section
      id="journey"
      ref={ref}
      style={{ padding: 'clamp(5rem,10vw,8rem) 2rem 2rem', maxWidth: 1180, margin: '0 auto', position: 'relative', zIndex: 1 }}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        style={{ textAlign: 'center', marginBottom: '3.5rem' }}
      >
        <span style={{ display: 'inline-block', padding: '.3rem .9rem', border: '1px solid rgba(0,229,255,.35)', borderRadius: 100, fontSize: '.78rem', color: '#00e5ff', background: 'rgba(0,229,255,.08)', marginBottom: '.8rem', letterSpacing: '.08em', textTransform: 'uppercase' }}>
          The Journey
        </span>
        <h2 className="section-title">{NARRATIVE.sectionTitle}</h2>
        <div className="section-line" />
        <p style={{ color: '#8892a4', maxWidth: 640, margin: '1.2rem auto 0', lineHeight: 1.7, fontSize: '1rem' }}>
          {NARRATIVE.intro}
        </p>
      </motion.div>

      <div
        className="journey-track"
        style={{
          display: 'flex',
          flexDirection: mobile ? 'column' : 'row',
          alignItems: mobile ? 'stretch' : 'flex-start',
          gap: mobile ? '1.2rem' : 0,
          position: 'relative',
        }}
      >
        {EVOLUTION.map((proj, i) => (
          <div key={proj.id} style={{ display: 'contents' }}>
            <Node
              proj={proj}
              arc={arcById[proj.id]}
              index={i}
              inView={inView}
              onOpen={openProject}
              mobile={mobile}
            />
            {i < EVOLUTION.length - 1 && (
              <Connector
                accent={proj.accentColor}
                nextAccent={EVOLUTION[i + 1].accentColor}
                inView={inView}
                delay={i * 0.18 + 0.25}
                mobile={mobile}
              />
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
