import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const CATEGORIES = [
  {
    icon: 'fa-brain',
    title: 'AI / ML',
    tags: ['LLMs', 'RAG Pipelines', 'Prompt Engineering', 'Fine-tuning (QLoRA)', 'PyTorch', 'scikit-learn', 'Llama 3', 'Gemini API'],
    color: '#ff2d95',
  },
  {
    icon: 'fa-server',
    title: 'Backend',
    tags: ['Python', 'FastAPI', 'Pydantic', 'SQLAlchemy', 'Node.js'],
    color: '#00e5ff',
  },
  {
    icon: 'fa-window-maximize',
    title: 'Frontend',
    tags: ['React.js', 'HTML / CSS', 'JavaScript', 'Streamlit'],
    color: '#8b5cf6',
  },
  {
    icon: 'fa-database',
    title: 'Data',
    tags: ['PostgreSQL', 'MySQL', 'ChromaDB', 'Vector DBs', 'Pandas'],
    color: '#ff2d95',
  },
  {
    icon: 'fa-cloud',
    title: 'Cloud & DevOps',
    tags: ['Docker', 'GitHub Actions', 'Linux', 'AWS S3', 'EC2', 'Lambda', 'RDS', 'SageMaker'],
    color: '#00e5ff',
  },
  {
    icon: 'fa-diagram-project',
    title: 'Architecture',
    tags: ['REST APIs', 'Microservices', 'ETL Pipelines', 'JSON-line Logging', 'Quota-aware Systems'],
    color: '#8b5cf6',
  },
]

function SkillCard({ cat, delay, inView }) {
  const ref = useRef(null)
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width  - 0.5
    const y = (e.clientY - r.top)  / r.height - 0.5
    ref.current.style.transform = `perspective(700px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg) translateY(-6px)`
    ref.current.style.transition = 'transform .07s ease'
  }
  const onLeave = () => {
    ref.current.style.transform = 'perspective(700px) rotateY(0) rotateX(0) translateY(0)'
    ref.current.style.transition = 'transform .5s ease'
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay }}
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <div className="glass-card" style={{ padding: '1.8rem', height: '100%' }}>
        {/* Icon */}
        <div style={{
          width: 50, height: 50, borderRadius: 12, marginBottom: '1.1rem',
          background: `linear-gradient(135deg, ${cat.color}22, ${cat.color}11)`,
          border: `1px solid ${cat.color}44`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <i className={`fas ${cat.icon}`} style={{ color: cat.color, fontSize: '1.2rem' }} />
        </div>

        <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1rem', fontWeight: 700, color: '#f0f4ff', marginBottom: '1rem' }}>
          {cat.title}
        </h3>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.45rem' }}>
          {cat.tags.map(tag => <span key={tag} className="skill-tag">{tag}</span>)}
        </div>
      </div>
    </motion.div>
  )
}

export default function Skills() {
  const sectionRef = useRef(null)
  const inView = useInView(sectionRef, { once: true, margin: '-60px' })

  return (
    <section
      id="skills"
      ref={sectionRef}
      style={{ padding: 'clamp(5rem,10vw,8rem) 2rem', maxWidth: 1100, margin: '0 auto', position: 'relative', zIndex: 1 }}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        style={{ textAlign: 'center', marginBottom: '3.5rem' }}
      >
        <span style={{ display: 'inline-block', padding: '.3rem .9rem', border: '1px solid rgba(255,45,149,.35)', borderRadius: 100, fontSize: '.78rem', color: '#ff2d95', background: 'rgba(255,45,149,.08)', marginBottom: '.8rem', letterSpacing: '.08em', textTransform: 'uppercase' }}>
          Skills
        </span>
        <h2 className="section-title">Tech Stack</h2>
        <div className="section-line" />
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: '1.4rem' }}>
        {CATEGORIES.map((cat, i) => (
          <SkillCard key={cat.title} cat={cat} delay={0.1 + i * 0.09} inView={inView} />
        ))}
      </div>
    </section>
  )
}
