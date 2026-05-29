import { useEffect, lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import FlowChain from './FlowChain'

const ModalScene = lazy(() => import('./ModalScene'))

function Section({ title, accent, children }) {
  return (
    <div style={{ marginBottom: '1.6rem' }}>
      <h4 style={{
        fontFamily: "'Space Grotesk', sans-serif", fontSize: '.78rem', fontWeight: 700,
        letterSpacing: '.12em', textTransform: 'uppercase', color: accent, marginBottom: '.6rem',
      }}>{title}</h4>
      {children}
    </div>
  )
}

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [onClose])

  if (!project) return null
  const { accentColor: accent, modal: m, links = [] } = project

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 2000,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '1.2rem',
        background: 'rgba(4,6,11,.78)', backdropFilter: 'blur(8px)',
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 20 }}
        transition={{ type: 'spring', stiffness: 240, damping: 26 }}
        onClick={(e) => e.stopPropagation()}
        style={{
          position: 'relative', width: 'min(880px, 100%)', maxHeight: '90vh',
          overflowY: 'auto', borderRadius: 20,
          background: 'linear-gradient(165deg, #0d1320 0%, #0a0e18 100%)',
          border: `1px solid ${accent}44`,
          boxShadow: `0 30px 90px rgba(0,0,0,.6), 0 0 60px ${accent}1a`,
        }}
      >
        {/* Accent top glow */}
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: 160,
          background: `radial-gradient(ellipse at 50% 0%, ${accent}26, transparent 70%)`,
          pointerEvents: 'none',
        }} />

        {/* Close */}
        <button
          onClick={onClose}
          aria-label="Close"
          style={{
            position: 'absolute', top: 14, right: 14, zIndex: 5,
            width: 38, height: 38, borderRadius: 10, cursor: 'pointer',
            background: 'rgba(255,255,255,.06)', border: '1px solid rgba(255,255,255,.12)',
            color: '#f0f4ff', fontSize: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'background .2s',
          }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,.14)'}
          onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,.06)'}
        >
          <i className="fas fa-xmark" />
        </button>

        {/* Header with 3D */}
        <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: '1fr 200px', gap: '1rem', padding: '1.8rem 1.8rem 0', alignItems: 'center' }}>
          <div style={{ position: 'relative', zIndex: 2 }}>
            <span style={{
              display: 'inline-block', padding: '.22rem .7rem', borderRadius: 100,
              fontSize: '.68rem', fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase',
              background: `${accent}1f`, border: `1px solid ${accent}55`, color: accent, marginBottom: '.8rem',
            }}>
              {project.milestone ? `Milestone ${project.milestone} · ${project.journeySubtitle}` : project.journeySubtitle}
            </span>
            <h3 style={{
              fontFamily: "'Space Grotesk', sans-serif", fontSize: 'clamp(1.4rem, 4vw, 2rem)',
              fontWeight: 700, lineHeight: 1.15, marginBottom: '.5rem',
              background: `linear-gradient(135deg, #fff, ${accent})`,
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>{project.title}</h3>
            <p style={{ color: '#aeb6c6', fontSize: '.95rem', lineHeight: 1.5 }}>{project.tagline}</p>
          </div>
          <div style={{ height: 170, position: 'relative' }} className="modal-3d">
            <Suspense fallback={null}>
              <ModalScene variant={project.id} color={accent} />
            </Suspense>
          </div>
        </div>

        {/* Flow chain */}
        <div style={{ padding: '1.4rem 1.8rem', borderBottom: '1px solid rgba(255,255,255,.06)', marginTop: '.5rem' }}>
          <FlowChain steps={project.flowChain} accent={accent} variant="full" />
        </div>

        {/* Body */}
        <div style={{ padding: '1.8rem' }}>
          <Section title="Overview" accent={accent}>
            <p style={{ color: '#c2c9d6', lineHeight: 1.75, fontSize: '.95rem' }}>{m.overview}</p>
          </Section>

          {m.problem && (
            <Section title="The Challenge" accent={accent}>
              <p style={{ color: '#aeb6c6', lineHeight: 1.7, fontSize: '.92rem' }}>{m.problem}</p>
            </Section>
          )}

          <Section title="Approach" accent={accent}>
            <p style={{ color: '#c2c9d6', lineHeight: 1.75, fontSize: '.95rem' }}>{m.approach}</p>
          </Section>

          {/* Results metrics */}
          {m.results?.length > 0 && (
            <Section title="Results" accent={accent}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '.7rem' }}>
                {m.results.map((r, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.07 }}
                    style={{
                      padding: '.9rem', borderRadius: 12, textAlign: 'center',
                      background: `${accent}0f`, border: `1px solid ${accent}33`,
                    }}
                  >
                    <div style={{
                      fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.5rem', fontWeight: 800, color: accent,
                    }}>{r.value}</div>
                    <div style={{ fontSize: '.72rem', color: '#8892a4', marginTop: '.2rem' }}>{r.metric}</div>
                  </motion.div>
                ))}
              </div>
            </Section>
          )}

          {/* Architecture */}
          {m.architecture?.length > 0 && (
            <Section title="Architecture" accent={accent}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '.5rem' }}>
                {m.architecture.map((a, i) => (
                  <div key={i} style={{ display: 'flex', gap: '.6rem', alignItems: 'flex-start' }}>
                    <i className="fas fa-circle-nodes" style={{ color: accent, fontSize: '.75rem', marginTop: '.3rem', flexShrink: 0 }} />
                    <span style={{ color: '#aeb6c6', fontSize: '.9rem', lineHeight: 1.6 }}>{a}</span>
                  </div>
                ))}
              </div>
            </Section>
          )}

          {/* Highlights */}
          {m.highlights?.length > 0 && (
            <Section title="Highlights" accent={accent}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '.5rem' }}>
                {m.highlights.map((h, i) => (
                  <div key={i} style={{ display: 'flex', gap: '.6rem', alignItems: 'flex-start' }}>
                    <i className="fas fa-check" style={{ color: '#22c55e', fontSize: '.8rem', marginTop: '.25rem', flexShrink: 0 }} />
                    <span style={{ color: '#c2c9d6', fontSize: '.9rem', lineHeight: 1.6 }}>{h}</span>
                  </div>
                ))}
              </div>
            </Section>
          )}

          {/* Stack */}
          {m.stack?.length > 0 && (
            <Section title="Tech Stack" accent={accent}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.45rem' }}>
                {m.stack.map(s => (
                  <span key={s} style={{
                    padding: '.25rem .75rem', borderRadius: 100, fontSize: '.78rem',
                    background: `${accent}14`, border: `1px solid ${accent}33`, color: accent, fontWeight: 500,
                  }}>{s}</span>
                ))}
              </div>
            </Section>
          )}

          {/* Links */}
          {links.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.7rem', marginTop: '1.4rem' }}>
              {links.map(l => (
                <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer"
                  className={l.ghost ? 'cta-ghost' : 'cta-neon'}>
                  <i className={l.icon} /> {l.label}
                  {!l.ghost && <i className="fas fa-arrow-right" style={{ fontSize: '.7rem' }} />}
                </a>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}
