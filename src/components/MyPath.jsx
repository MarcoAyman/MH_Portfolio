import { useRef, useState, useEffect } from 'react'
import { motion, AnimatePresence, useInView, useScroll } from 'framer-motion'
import { CHAPTERS, TYPE_META } from '../data/path'

function useIsMobile(bp = 820) {
  const [m, setM] = useState(typeof window !== 'undefined' ? window.innerWidth <= bp : false)
  useEffect(() => {
    const on = () => setM(window.innerWidth <= bp)
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [bp])
  return m
}

/* ── A single milestone card (collapsible, cinematic) ── */
function MilestoneCard({ item, accent, mobile }) {
  const [open, setOpen] = useState(false)
  const meta = TYPE_META[item.type]

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="glass-card"
      onClick={() => setOpen(o => !o)}
      style={{
        position: 'relative', overflow: 'hidden', cursor: 'pointer',
        padding: '1.15rem 1.25rem', borderColor: `${accent}3a`,
        borderLeft: `3px solid ${accent}`,
      }}
    >
      {/* Faint watermark */}
      {item.logo ? (
        <img src={item.logo} alt="" aria-hidden="true"
          style={{ position: 'absolute', right: -10, bottom: -10, width: 110, opacity: 0.06, filter: 'grayscale(1)', pointerEvents: 'none' }} />
      ) : (
        <i className={`fas fa-${meta.icon}`} aria-hidden="true"
          style={{ position: 'absolute', right: -6, bottom: -14, fontSize: '5rem', color: accent, opacity: 0.06, pointerEvents: 'none' }} />
      )}

      {/* Cooperation ribbon */}
      {item.cooperation && (
        <div style={{
          display: 'flex', alignItems: 'center', gap: '.5rem', flexWrap: 'wrap',
          marginBottom: '.85rem', padding: '.4rem .7rem', borderRadius: 9,
          background: 'linear-gradient(90deg, rgba(139,92,246,.18), rgba(255,45,149,.18), rgba(0,229,255,.18))',
          border: '1px solid rgba(255,255,255,.12)',
        }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '.35rem', fontSize: '.74rem', fontWeight: 600, color: '#c9b8ff' }}>
            <i className={`fas fa-${item.cooperation.left.icon}`} /> {item.cooperation.left.name}
          </span>
          <span style={{ color: '#ff2d95', fontWeight: 800 }}>×</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '.35rem', fontSize: '.74rem', fontWeight: 600, color: '#9fe9ff' }}>
            <i className={`fas fa-${item.cooperation.right.icon}`} /> {item.cooperation.right.name}
          </span>
          <span style={{ marginLeft: 'auto', fontSize: '.62rem', letterSpacing: '.08em', textTransform: 'uppercase', color: '#8892a4' }}>
            {item.cooperation.label}
          </span>
        </div>
      )}

      {/* Header */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '.6rem', alignItems: 'flex-start' }}>
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: '.4rem',
            padding: '.16rem .6rem', borderRadius: 100, marginBottom: '.55rem',
            fontSize: '.64rem', fontWeight: 700, letterSpacing: '.07em', textTransform: 'uppercase',
            background: `${accent}1c`, border: `1px solid ${accent}44`, color: accent,
          }}>
            <i className={`fas fa-${meta.icon}`} /> {meta.label}
          </span>
          <motion.i
            className="fas fa-chevron-down"
            animate={{ rotate: open ? 180 : 0 }}
            style={{ color: '#8892a4', fontSize: '.8rem', marginTop: '.3rem' }}
          />
        </div>

        <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.02rem', fontWeight: 700, color: '#f0f4ff', lineHeight: 1.25 }}>
          {item.title}
        </h3>
        <p style={{ color: accent, fontSize: '.86rem', fontWeight: 500, marginTop: '.2rem', lineHeight: 1.4 }}>
          {item.subtitle}
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.8rem', marginTop: '.55rem', fontSize: '.74rem', color: '#8892a4' }}>
          {item.date && <span><i className="fas fa-calendar" style={{ marginRight: '.3rem', color: accent }} />{item.date}</span>}
          {item.location && <span><i className="fas fa-location-dot" style={{ marginRight: '.3rem', color: accent }} />{item.location}</span>}
        </div>

        {/* Expandable body */}
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              style={{ overflow: 'hidden' }}
            >
              <div style={{ paddingTop: '.9rem' }}>
                <p style={{ color: '#aeb6c6', fontSize: '.86rem', lineHeight: 1.7, marginBottom: '.9rem' }}>
                  {item.summary}
                </p>

                {item.gallery && (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '.4rem', marginBottom: '.9rem' }}>
                    {item.gallery.map((g, i) => (
                      <div key={i} style={{ aspectRatio: '1', borderRadius: 7, overflow: 'hidden', background: 'rgba(255,255,255,.04)', border: `1px solid ${accent}22` }}>
                        <img src={g} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      </div>
                    ))}
                  </div>
                )}

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.4rem', marginBottom: '.9rem' }}>
                  {item.tags.map(t => <span key={t} className="tech-tag" style={{ background: `${accent}14`, borderColor: `${accent}33`, color: accent }}>{t}</span>)}
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.6rem' }}>
                  {item.links.map(l => (
                    <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer"
                      onClick={e => e.stopPropagation()} className="cta-ghost">
                      <i className={l.icon} /> {l.label}
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {!open && (
          <div style={{ marginTop: '.7rem', fontSize: '.68rem', color: accent, opacity: 0.75 }}>
            <i className="fas fa-hand-pointer" /> Tap to expand
          </div>
        )}
      </div>
    </motion.div>
  )
}

/* ── One chapter: header band + dual-track timeline ── */
function Chapter({ chapter, mobile }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] })

  return (
    <div style={{ marginBottom: '3rem' }}>
      {/* Cinematic chapter header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        transition={{ duration: 0.55 }}
        style={{ position: 'relative', borderRadius: 16, overflow: 'hidden', marginBottom: '2.2rem' }}
      >
        <img src={chapter.image} alt="" aria-hidden="true"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.22 }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(8,11,18,.95) 30%, rgba(8,11,18,.55) 100%)' }} />
        <div style={{ position: 'relative', padding: '1.5rem 1.6rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span style={{ fontSize: '2.4rem', lineHeight: 1 }}>{chapter.flag}</span>
          <div>
            <div style={{ fontSize: '.7rem', letterSpacing: '.14em', textTransform: 'uppercase', color: '#8892a4' }}>{chapter.country}</div>
            <h3 style={{
              fontFamily: "'Space Grotesk', sans-serif", fontSize: 'clamp(1.4rem, 4vw, 2rem)', fontWeight: 700, lineHeight: 1.1,
              background: 'linear-gradient(135deg, #fff, #00e5ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>{chapter.title}</h3>
            <p style={{ color: '#aeb6c6', fontSize: '.84rem', marginTop: '.25rem', maxWidth: 520 }}>{chapter.blurb}</p>
          </div>
        </div>
      </motion.div>

      {/* Timeline */}
      <div ref={ref} style={{ position: 'relative' }}>
        {/* Spine */}
        <div style={{
          position: 'absolute', top: 0, bottom: 0,
          left: mobile ? 18 : '50%', transform: mobile ? 'none' : 'translateX(-50%)',
          width: 3, background: 'rgba(255,255,255,.07)', borderRadius: 3,
        }}>
          <motion.div
            style={{
              position: 'absolute', inset: 0, transformOrigin: 'top', scaleY: scrollYProgress,
              background: 'linear-gradient(180deg, #8b5cf6, #ff2d95, #00e5ff)', borderRadius: 3,
            }}
          />
        </div>

        {/* Rows */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: mobile ? '1.4rem' : '1.8rem' }}>
          {chapter.items.map((item, i) => {
            const meta = TYPE_META[item.type]
            const accent = meta.accent
            const side = meta.side
            const isCoop = !!item.cooperation

            if (mobile) {
              return (
                <div key={item.id} style={{ position: 'relative', paddingLeft: 48 }}>
                  <Dot accent={accent} inView={inView} delay={i * 0.12} mobile coop={isCoop} />
                  <motion.div
                    initial={{ opacity: 0, x: 24 }} animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: i * 0.12, duration: 0.5 }}
                  >
                    <MilestoneCard item={item} accent={accent} mobile />
                  </motion.div>
                </div>
              )
            }

            return (
              <div key={item.id} style={{ display: 'grid', gridTemplateColumns: '1fr 64px 1fr', alignItems: 'center' }}>
                {/* Left cell */}
                <div style={{ paddingRight: '1.2rem' }}>
                  {side === 'left' && (
                    <motion.div
                      initial={{ opacity: 0, x: -32 }} animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: i * 0.12, duration: 0.5 }}
                    >
                      <MilestoneCard item={item} accent={accent} />
                    </motion.div>
                  )}
                </div>

                {/* Spine node */}
                <div style={{ display: 'flex', justifyContent: 'center' }}>
                  <Dot accent={accent} inView={inView} delay={i * 0.12} coop={isCoop} />
                </div>

                {/* Right cell */}
                <div style={{ paddingLeft: '1.2rem' }}>
                  {side === 'right' && (
                    <motion.div
                      initial={{ opacity: 0, x: 32 }} animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: i * 0.12, duration: 0.5 }}
                    >
                      <MilestoneCard item={item} accent={accent} />
                    </motion.div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

function Dot({ accent, inView, delay, mobile, coop }) {
  return (
    <motion.div
      initial={{ scale: 0 }} animate={inView ? { scale: 1 } : {}}
      transition={{ delay: delay + 0.1, type: 'spring', stiffness: 260, damping: 16 }}
      style={{
        position: mobile ? 'absolute' : 'relative',
        left: mobile ? 8 : 'auto', top: mobile ? 4 : 'auto',
        width: coop ? 26 : 20, height: coop ? 26 : 20, borderRadius: '50%',
        background: `radial-gradient(circle at 35% 30%, ${accent}, ${accent}77)`,
        border: '2px solid #080b12',
        boxShadow: `0 0 16px ${accent}, 0 0 0 4px ${accent}1f`,
        zIndex: 2, flexShrink: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}
    >
      {coop && <i className="fas fa-link" style={{ fontSize: '.6rem', color: '#080b12' }} />}
      <motion.span
        animate={{ scale: [1, 1.7], opacity: [0.5, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
        style={{ position: 'absolute', inset: 0, borderRadius: '50%', border: `2px solid ${accent}` }}
      />
    </motion.div>
  )
}

export default function MyPath() {
  const headRef = useRef(null)
  const headIn = useInView(headRef, { once: true, margin: '-60px' })
  const mobile = useIsMobile()

  return (
    <section
      id="experience"
      style={{ padding: 'clamp(5rem,10vw,8rem) 2rem', maxWidth: 1080, margin: '0 auto', position: 'relative', zIndex: 1 }}
    >
      <motion.div
        ref={headRef}
        initial={{ opacity: 0, y: 30 }} animate={headIn ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        style={{ textAlign: 'center', marginBottom: '2.4rem' }}
      >
        <span style={{ display: 'inline-block', padding: '.3rem .9rem', border: '1px solid rgba(0,229,255,.35)', borderRadius: 100, fontSize: '.78rem', color: '#00e5ff', background: 'rgba(0,229,255,.08)', marginBottom: '.8rem', letterSpacing: '.08em', textTransform: 'uppercase' }}>
          Experience &amp; Education
        </span>
        <h2 className="section-title">My Path</h2>
        <div className="section-line" />

        {/* Legend */}
        <div style={{ display: 'flex', gap: '1.3rem', justifyContent: 'center', flexWrap: 'wrap', marginTop: '1.2rem' }}>
          {Object.values(TYPE_META).map(t => (
            <span key={t.label} style={{ display: 'inline-flex', alignItems: 'center', gap: '.4rem', fontSize: '.78rem', color: '#8892a4' }}>
              <span style={{ width: 11, height: 11, borderRadius: '50%', background: t.accent, boxShadow: `0 0 8px ${t.accent}` }} />
              <i className={`fas fa-${t.icon}`} style={{ color: t.accent, fontSize: '.72rem' }} /> {t.label}
            </span>
          ))}
        </div>
      </motion.div>

      {CHAPTERS.map(chapter => (
        <Chapter key={chapter.id} chapter={chapter} mobile={mobile} />
      ))}
    </section>
  )
}
