import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const fadeUp = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0 } }

const JOBS = [
  {
    href: 'https://halocline.io/',
    logo: '/images/halo.png',
    alt: 'Halocline',
    date: 'Nov 2023 – Mar 2025',
    location: 'Osnabrück, Germany',
    company: 'Halocline GmbH & Co. KG',
    role: 'AI Software Engineer',
    tags: ['Fine-tuned Llama multi-stage LLM pipeline', 'JSON prompt pipelines for 2D/3D layouts', 'Softgroup & Mask3D benchmarking', 'Linux ML workflow migration'],
  },
  {
    href: 'https://www.bosch.com/',
    logo: '/images/bosch.png',
    alt: 'Bosch',
    date: 'Mar 2023 – Sep 2023',
    location: 'Hildesheim, Germany',
    company: 'Robert Bosch Corporate Research',
    role: 'Data Engineer',
    tags: ['JSON/XML conversion for DL workflows', 'Offline labeling → online annotation bridge', 'C++ inference pipeline optimization'],
  },
]

const THESES = [
  {
    href: 'https://github.com/MarcoAyman/Industrial-Layout-LLM',
    label: 'Master Thesis',
    title: 'Leveraging LLMs for Industrial Layout Generation',
    imgs: ['/images/terminal.png', '/images/wandb.png', '/images/trainloss.png', '/images/vs.png'],
    tags: ['Llama 3', 'QLoRA', 'PyTorch', 'Evaluation Pipelines'],
  },
  {
    href: 'https://github.com/MarcoAyman/Plant-Wheat-Detection-Using-Ai',
    label: 'Bachelor Thesis',
    title: 'Plant Wheat Detection Using AI',
    imgs: ['/images/w1.png', '/images/w2.png', '/images/w3.png', '/images/rcnn.png'],
    tags: ['Faster R-CNN', 'PyTorch', 'Computer Vision'],
  },
]

function TiltCard({ children, href }) {
  const ref = useRef(null)
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width  - 0.5
    const y = (e.clientY - r.top)  / r.height - 0.5
    ref.current.style.transform = `perspective(800px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-4px)`
    ref.current.style.transition = 'transform .08s ease'
  }
  const onLeave = () => {
    ref.current.style.transform = 'perspective(800px) rotateY(0) rotateX(0) translateY(0)'
    ref.current.style.transition = 'transform .5s ease'
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" ref={ref} onMouseMove={onMove} onMouseLeave={onLeave}
      style={{ display: 'block', textDecoration: 'none' }}>
      {children}
    </a>
  )
}

export default function Experience() {
  const sectionRef = useRef(null)
  const inView = useInView(sectionRef, { once: true, margin: '-60px' })

  return (
    <section
      id="experience"
      ref={sectionRef}
      style={{ padding: 'clamp(5rem,10vw,8rem) 2rem', maxWidth: 1100, margin: '0 auto', position: 'relative', zIndex: 1 }}
    >
      {/* Header */}
      <motion.div
        variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'}
        transition={{ duration: 0.6 }}
        style={{ textAlign: 'center', marginBottom: '3.5rem' }}
      >
        <span style={{ display: 'inline-block', padding: '.3rem .9rem', border: '1px solid rgba(255,45,149,.35)', borderRadius: 100, fontSize: '.78rem', color: '#ff2d95', background: 'rgba(255,45,149,.08)', marginBottom: '.8rem', letterSpacing: '.08em', textTransform: 'uppercase' }}>
          Experience
        </span>
        <h2 className="section-title">Where I've Worked</h2>
        <div className="section-line" />
      </motion.div>

      {/* Job cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        {JOBS.map((job, i) => (
          <motion.div
            key={job.company}
            variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'}
            transition={{ duration: 0.55, delay: 0.15 + i * 0.12 }}
          >
            <TiltCard href={job.href}>
              <div className="glass-card" style={{ padding: '1.8rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.2rem', flexWrap: 'wrap', gap: '.5rem' }}>
                  <div style={{
                    width: 72, height: 36, borderRadius: 8,
                    background: 'rgba(255,255,255,.07)', border: '1px solid rgba(255,255,255,.08)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    overflow: 'hidden', padding: 4, flexShrink: 0,
                  }}>
                    <img src={job.logo} alt={job.alt} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '.78rem', color: '#8892a4' }}>{job.date}</div>
                    <div style={{ fontSize: '.75rem', color: '#8892a4', marginTop: '.1rem' }}>
                      <i className="fas fa-location-dot" style={{ marginRight: '.3rem', color: '#ff2d95', fontSize: '.7rem' }} />
                      {job.location}
                    </div>
                  </div>
                </div>

                <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.05rem', fontWeight: 700, color: '#f0f4ff', marginBottom: '.3rem' }}>
                  {job.company}
                </h3>
                <p style={{ color: '#00e5ff', fontSize: '.88rem', fontWeight: 500, marginBottom: '1rem' }}>{job.role}</p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.45rem' }}>
                  {job.tags.map(t => (
                    <span key={t} className="tech-tag">{t}</span>
                  ))}
                </div>
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>

      {/* Thesis cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '1.5rem' }}>
        {THESES.map((th, i) => (
          <motion.div
            key={th.title}
            variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'}
            transition={{ duration: 0.55, delay: 0.35 + i * 0.12 }}
          >
            <TiltCard href={th.href}>
              <div className="glass-card" style={{ padding: '1.8rem' }}>
                <span style={{
                  display: 'inline-block', padding: '.2rem .75rem', borderRadius: 100,
                  fontSize: '.72rem', fontWeight: 600, letterSpacing: '.06em',
                  background: 'linear-gradient(135deg, rgba(255,45,149,.2), rgba(0,229,255,.2))',
                  border: '1px solid rgba(255,45,149,.3)', color: '#ff2d95', marginBottom: '1rem',
                }}>
                  {th.label}
                </span>
                <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1rem', fontWeight: 700, color: '#f0f4ff', marginBottom: '1rem', lineHeight: 1.4 }}>
                  {th.title}
                </h3>

                {/* Gallery */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '.4rem', marginBottom: '1rem', borderRadius: 8, overflow: 'hidden' }}>
                  {th.imgs.map((img, j) => (
                    <div key={j} style={{ aspectRatio: '1', background: 'rgba(255,255,255,.04)', borderRadius: 6, overflow: 'hidden' }}>
                      <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                  ))}
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.4rem' }}>
                  {th.tags.map(t => <span key={t} className="tech-tag">{t}</span>)}
                </div>
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
