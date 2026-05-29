import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { EVOLUTION, OTHER_PROJECTS, NARRATIVE } from '../data/journey'
import { useProjectModal } from '../context/ModalContext'
import FlowChain from './FlowChain'

const arcById = Object.fromEntries(NARRATIVE.arc.map(a => [a.id, a]))

function useTilt(strength = 9) {
  const ref = useRef(null)
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width  - 0.5
    const y = (e.clientY - r.top)  / r.height - 0.5
    ref.current.style.transform = `perspective(900px) rotateY(${x * strength}deg) rotateX(${-y * strength}deg) translateY(-5px)`
    ref.current.style.transition = 'transform .07s ease'
  }
  const onLeave = () => {
    ref.current.style.transform = 'perspective(900px) rotateY(0) rotateX(0) translateY(0)'
    ref.current.style.transition = 'transform .5s ease'
  }
  return { ref, onMove, onLeave }
}

function EvolutionCard({ proj, delay, inView, onOpen }) {
  const { ref, onMove, onLeave } = useTilt(8)
  const accent = proj.accentColor
  const arc = arcById[proj.id]

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay }}
      ref={ref} onMouseMove={onMove} onMouseLeave={onLeave}
    >
      <div
        className="glass-card"
        onClick={() => onOpen(proj.id)}
        style={{
          padding: '1.7rem', height: '100%', display: 'flex', flexDirection: 'column',
          cursor: 'pointer', borderColor: `${accent}33`,
        }}
      >
        {/* Milestone badge */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', gap: '.5rem' }}>
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: '.4rem',
            padding: '.2rem .7rem', borderRadius: 100, fontSize: '.68rem', fontWeight: 700, letterSpacing: '.05em',
            background: `${accent}1a`, border: `1px solid ${accent}44`, color: accent,
          }}>
            <span style={{
              width: 16, height: 16, borderRadius: '50%', background: accent, color: '#080b12',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '.6rem', fontWeight: 800,
            }}>{proj.milestone}</span>
            {arc?.stepLabel}
          </span>
          <div style={{
            width: 40, height: 40, borderRadius: 10, flexShrink: 0,
            background: `${accent}14`, border: `1px solid ${accent}33`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <i className={`fas fa-${proj.cardIcon}`} style={{ color: accent, fontSize: '1.05rem' }} />
          </div>
        </div>

        <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.15rem', fontWeight: 700, color: '#f0f4ff', marginBottom: '.5rem', lineHeight: 1.25 }}>
          {proj.title}
        </h3>
        <p style={{ color: '#8892a4', fontSize: '.88rem', lineHeight: 1.7, marginBottom: '1.2rem', flex: 1 }}>
          {proj.cardDesc}
        </p>

        {/* Flow chain */}
        <div style={{ marginBottom: '1.2rem', padding: '.9rem .4rem', background: 'rgba(255,255,255,.02)', borderRadius: 10, border: '1px solid rgba(255,255,255,.05)' }}>
          <FlowChain steps={proj.flowChain} accent={accent} variant="compact" />
        </div>

        {/* Tech */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.4rem', marginBottom: '1.2rem' }}>
          {proj.cardTech.map(t => <span key={t} className="tech-tag">{t}</span>)}
        </div>

        {/* CTAs */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.55rem', alignItems: 'center' }}>
          <button
            onClick={(e) => { e.stopPropagation(); onOpen(proj.id) }}
            className="cta-neon"
            style={{ background: `linear-gradient(135deg, ${accent}, ${accent}aa)`, boxShadow: `0 0 14px ${accent}40`, border: 'none', cursor: 'pointer' }}
          >
            <i className="fas fa-layer-group" /> View Details
          </button>
          {proj.links.slice(0, 2).map(l => (
            <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="cta-ghost">
              <i className={l.icon} /> {l.label.replace('View ', '').replace('Try ', '')}
            </a>
          ))}
        </div>

        <div style={{ marginTop: '1rem', fontSize: '.72rem', color: accent, opacity: 0.8, display: 'flex', alignItems: 'center', gap: '.4rem' }}>
          <i className="fas fa-hand-pointer" /> Tap the card for the full breakdown
        </div>
      </div>
    </motion.div>
  )
}

function SimpleCard({ proj, delay, inView }) {
  const { ref, onMove, onLeave } = useTilt(9)
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay }}
      ref={ref} onMouseMove={onMove} onMouseLeave={onLeave}
    >
      <div className="glass-card" style={{ padding: '1.7rem', height: '100%', display: 'flex', flexDirection: 'column' }}>
        <div style={{
          width: 44, height: 44, borderRadius: 10, marginBottom: '1rem',
          background: 'rgba(0,229,255,.1)', border: '1px solid rgba(0,229,255,.2)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <i className={`fas fa-${proj.icon}`} style={{ color: '#00e5ff', fontSize: '1.1rem' }} />
        </div>
        <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.05rem', fontWeight: 700, color: '#f0f4ff', marginBottom: '.6rem', lineHeight: 1.35 }}>
          {proj.title}
        </h3>
        <p style={{ color: '#8892a4', fontSize: '.9rem', lineHeight: 1.72, marginBottom: '1.1rem', flex: 1 }}>
          {proj.desc}
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.4rem', marginBottom: '1.2rem' }}>
          {proj.tech.map(t => <span key={t} className="tech-tag">{t}</span>)}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.6rem' }}>
          {proj.links.map(l => (
            <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer"
              className={l.ghost ? 'cta-ghost' : 'cta-neon'}>
              <i className={l.icon} /> {l.label}
              {!l.ghost && <i className="fas fa-arrow-right" style={{ fontSize: '.7rem' }} />}
            </a>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const sectionRef = useRef(null)
  const inView = useInView(sectionRef, { once: true, margin: '-60px' })
  const { openProject } = useProjectModal()

  return (
    <section
      id="projects"
      ref={sectionRef}
      style={{ padding: 'clamp(4rem,8vw,6rem) 2rem clamp(5rem,10vw,8rem)', maxWidth: 1180, margin: '0 auto', position: 'relative', zIndex: 1 }}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        style={{ textAlign: 'center', marginBottom: '3rem' }}
      >
        <span style={{ display: 'inline-block', padding: '.3rem .9rem', border: '1px solid rgba(255,45,149,.35)', borderRadius: 100, fontSize: '.78rem', color: '#ff2d95', background: 'rgba(255,45,149,.08)', marginBottom: '.8rem', letterSpacing: '.08em', textTransform: 'uppercase' }}>
          Projects
        </span>
        <h2 className="section-title">Things I've Built</h2>
        <div className="section-line" />
        <p style={{ color: '#8892a4', maxWidth: 560, margin: '1rem auto 0', fontSize: '.92rem' }}>
          The four milestones below trace my evolution — <strong style={{ color: '#c2c9d6' }}>tap any card</strong> for the full technical breakdown.
        </p>
      </motion.div>

      {/* Evolution projects */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
        {EVOLUTION.map((proj, i) => (
          <EvolutionCard key={proj.id} proj={proj} delay={0.1 + i * 0.08} inView={inView} onOpen={openProject} />
        ))}
      </div>

      {/* Divider */}
      <motion.div
        initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.5 }}
        style={{ display: 'flex', alignItems: 'center', gap: '1rem', margin: '1rem 0 2rem' }}
      >
        <div style={{ flex: 1, height: 1, background: 'linear-gradient(90deg, transparent, rgba(255,255,255,.12))' }} />
        <span style={{ color: '#6b7488', fontSize: '.8rem', letterSpacing: '.05em' }}>More work</span>
        <div style={{ flex: 1, height: 1, background: 'linear-gradient(90deg, rgba(255,255,255,.12), transparent)' }} />
      </motion.div>

      {/* Other projects */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))', gap: '1.5rem' }}>
        {OTHER_PROJECTS.map((proj, i) => (
          <SimpleCard key={proj.title} proj={proj} delay={0.1 + i * 0.1} inView={inView} />
        ))}
      </div>
    </section>
  )
}
