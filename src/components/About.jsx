import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const fadeUp = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0 } }

function TiltCard({ children }) {
  const ref = useRef(null)
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width  - 0.5
    const y = (e.clientY - r.top)  / r.height - 0.5
    ref.current.style.transform = `perspective(900px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg) translateY(-6px)`
    ref.current.style.transition = 'transform .08s ease'
  }
  const onLeave = () => {
    ref.current.style.transform = 'perspective(900px) rotateY(0) rotateX(0) translateY(0)'
    ref.current.style.transition = 'transform .5s ease'
  }
  return <div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave}>{children}</div>
}

export default function About() {
  const sectionRef = useRef(null)
  const inView = useInView(sectionRef, { once: true, margin: '-80px' })

  const STATS = [
    { n: '3',  label: 'Countries Lived In'   },
    { n: '2+', label: 'Years Production AI'  },
    { n: '6',  label: 'Shipped Projects'     },
  ]

  const INFO = [
    { icon: 'fa-location-dot',   text: 'Hildesheim, Germany'                  },
    { icon: 'fa-graduation-cap', text: 'M.Sc. Data Analytics — Uni Hildesheim' },
    { icon: 'fa-language',       text: 'Arabic · English (C1) · German (A2)'  },
    { icon: 'fa-bolt',           text: 'Open to Opportunities', green: true   },
  ]

  return (
    <section
      id="about"
      ref={sectionRef}
      style={{ padding: 'clamp(5rem,10vw,8rem) 2rem', maxWidth: 1100, margin: '0 auto', position: 'relative', zIndex: 1 }}
    >
      <motion.div
        variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'}
        transition={{ duration: 0.6 }}
        style={{ textAlign: 'center', marginBottom: '3.5rem' }}
      >
        <span style={{ display: 'inline-block', padding: '.3rem .9rem', border: '1px solid rgba(255,45,149,.35)', borderRadius: 100, fontSize: '.78rem', color: '#ff2d95', background: 'rgba(255,45,149,.08)', marginBottom: '.8rem', letterSpacing: '.08em', textTransform: 'uppercase' }}>
          About
        </span>
        <h2 className="section-title">Who I Am</h2>
        <div className="section-line" />
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '3rem', alignItems: 'start' }}>
        {/* Text */}
        <motion.div
          variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          {[
            <>I'm an AI &amp; Full-Stack Developer based in <span style={{ color: '#ff2d95' }}>Hildesheim, Germany</span>, with experience designing LLM pipelines, deploying cloud applications, and building end-to-end systems from API to UI. My journey has been a global one — originally Egyptian, raised in <span style={{ color: '#ff2d95' }}>Dubai</span>, and now working across European engineering teams.</>,
            <>At <span style={{ color: '#00e5ff' }}>Halocline</span>, I fine-tuned a custom Llama model inside a multi-stage LLM pipeline for industrial layout generation and benchmarked point-cloud segmentation models like Softgroup and Mask3D. At <span style={{ color: '#00e5ff' }}>Bosch</span>, I built data pipelines and optimized a C++ image inference stack for deep learning workflows.</>,
            <>I care about shipping real systems: quota-aware backends, reproducible containers, and evaluation frameworks that actually survive <span style={{ color: '#8b5cf6' }}>production traffic</span>.</>,
          ].map((p, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.12 }}
              style={{ color: '#8892a4', lineHeight: 1.8, marginBottom: '1.1rem', fontSize: '1.02rem' }}
            >
              {p}
            </motion.p>
          ))}

          {/* Stats */}
          <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', marginTop: '1.8rem' }}>
            {STATS.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, scale: 0.7 }} animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.5 + i * 0.1, type: 'spring', stiffness: 200 }}
                style={{ textAlign: 'center' }}
              >
                <div style={{
                  fontSize: '2.4rem', fontWeight: 800, fontFamily: "'Space Grotesk', sans-serif",
                  background: 'linear-gradient(135deg, #ff2d95, #00e5ff)',
                  WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                }}>
                  {s.n}
                </div>
                <div style={{ color: '#8892a4', fontSize: '.82rem', marginTop: '.2rem' }}>{s.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Card */}
        <motion.div
          variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <TiltCard>
            <div className="glass-card" style={{ padding: '2.2rem', textAlign: 'center' }}>
              {/* Avatar */}
              <div style={{ position: 'relative', display: 'inline-block', marginBottom: '1.8rem' }}>
                <div style={{
                  width: 110, height: 110, borderRadius: '50%', margin: '0 auto',
                  padding: 3,
                  background: 'linear-gradient(135deg, #ff2d95, #8b5cf6, #00e5ff)',
                }}>
                  <img
                    src="/images/pic.png" alt="Marco Hanna"
                    style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover', display: 'block' }}
                  />
                </div>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                  style={{
                    position: 'absolute', inset: -14, borderRadius: '50%',
                    border: '1px dashed rgba(255,45,149,.4)',
                  }}
                />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
                  style={{
                    position: 'absolute', inset: -24, borderRadius: '50%',
                    border: '1px dashed rgba(0,229,255,.2)',
                  }}
                />
              </div>

              {INFO.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -16 }} animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '.75rem',
                    padding: '.7rem .9rem', marginBottom: '.45rem',
                    background: 'rgba(255,255,255,.025)', borderRadius: 9,
                    textAlign: 'left', fontSize: '.88rem',
                    color: item.green ? '#22c55e' : '#8892a4',
                  }}
                >
                  <i
                    className={`fas ${item.icon}`}
                    style={{ color: item.green ? '#22c55e' : '#ff2d95', width: 16, flexShrink: 0 }}
                  />
                  {item.text}
                </motion.div>
              ))}
            </div>
          </TiltCard>
        </motion.div>
      </div>
    </section>
  )
}
