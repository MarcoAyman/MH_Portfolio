import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

/* icon: full className (devicon brand logo OR font-awesome). color: brand/accent hex. */
const CATEGORIES = [
  {
    icon: 'fa-brain', title: 'AI / ML', accent: '#ff2d95',
    items: [
      { n: 'LLMs',            c: '#ff2d95', i: 'fas fa-comment-dots' },
      { n: 'RAG Pipelines',   c: '#00e5ff', i: 'fas fa-magnifying-glass' },
      { n: 'Prompt Eng.',     c: '#8b5cf6', i: 'fas fa-wand-magic-sparkles' },
      { n: 'Fine-tuning · QLoRA', c: '#f59e0b', i: 'fas fa-sliders' },
      { n: 'PyTorch',         c: '#ee4c2c', i: 'devicon-pytorch-original' },
      { n: 'scikit-learn',    c: '#f7931e', i: 'devicon-scikitlearn-plain' },
      { n: 'Llama 3',         c: '#22d3ee', i: 'fas fa-robot' },
      { n: 'Gemini API',      c: '#4285f4', i: 'fas fa-gem' },
    ],
  },
  {
    icon: 'fa-server', title: 'Backend', accent: '#00e5ff',
    items: [
      { n: 'Python',     c: '#3776ab', i: 'devicon-python-plain' },
      { n: 'FastAPI',    c: '#05998b', i: 'devicon-fastapi-plain' },
      { n: 'Pydantic',   c: '#e92063', i: 'fas fa-shield-halved' },
      { n: 'SQLAlchemy', c: '#d71f00', i: 'fas fa-database' },
      { n: 'Node.js',    c: '#3c873a', i: 'devicon-nodejs-plain' },
    ],
  },
  {
    icon: 'fa-window-maximize', title: 'Frontend', accent: '#8b5cf6',
    items: [
      { n: 'React.js',   c: '#61dafb', i: 'devicon-react-original' },
      { n: 'JavaScript', c: '#f7df1e', i: 'devicon-javascript-plain' },
      { n: 'HTML / CSS', c: '#e34f26', i: 'devicon-html5-plain' },
      { n: 'Streamlit',  c: '#ff4b4b', i: 'fas fa-chart-column' },
    ],
  },
  {
    icon: 'fa-database', title: 'Data', accent: '#22d3ee',
    items: [
      { n: 'PostgreSQL', c: '#4169e1', i: 'devicon-postgresql-plain' },
      { n: 'MySQL',      c: '#4479a1', i: 'devicon-mysql-plain' },
      { n: 'ChromaDB',   c: '#ffba00', i: 'fas fa-layer-group' },
      { n: 'Vector DBs', c: '#00e5ff', i: 'fas fa-vector-square' },
      { n: 'Pandas',     c: '#e70488', i: 'devicon-pandas-original' },
    ],
  },
  {
    icon: 'fa-cloud', title: 'Cloud & DevOps', accent: '#f59e0b',
    items: [
      { n: 'Docker',         c: '#2496ed', i: 'devicon-docker-plain' },
      { n: 'GitHub Actions', c: '#2088ff', i: 'devicon-githubactions-plain' },
      { n: 'Linux',          c: '#fcc624', i: 'devicon-linux-plain' },
      { n: 'AWS',            c: '#ff9900', i: 'devicon-amazonwebservices-original' },
      { n: 'EC2',            c: '#ff9900', i: 'fas fa-server' },
      { n: 'Lambda',         c: '#ff9900', i: 'fas fa-bolt' },
      { n: 'RDS',            c: '#527fff', i: 'fas fa-database' },
      { n: 'SageMaker',      c: '#01a88d', i: 'fas fa-robot' },
    ],
  },
  {
    icon: 'fa-diagram-project', title: 'Architecture', accent: '#ff2d95',
    items: [
      { n: 'REST APIs',      c: '#00e5ff', i: 'fas fa-plug' },
      { n: 'Microservices',  c: '#8b5cf6', i: 'fas fa-cubes' },
      { n: 'ETL Pipelines',  c: '#ff2d95', i: 'fas fa-diagram-project' },
      { n: 'JSON-line Logs', c: '#f59e0b', i: 'fas fa-file-lines' },
      { n: 'Quota-aware',    c: '#22d3ee', i: 'fas fa-gauge-high' },
    ],
  },
]

function Hex({ item, index, inView }) {
  return (
    <motion.div
      className="hex-cell"
      style={{ '--c': item.c }}
      initial={{ opacity: 0, scale: 0.3, rotate: -25 }}
      animate={inView ? { opacity: 1, scale: 1, rotate: 0 } : {}}
      transition={{ delay: 0.05 + index * 0.04, type: 'spring', stiffness: 220, damping: 16 }}
      whileHover={{ scale: 1.16 }}
    >
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3 + (index % 4) * 0.6, repeat: Infinity, ease: 'easeInOut', delay: index * 0.18 }}
      >
        <div className="hex-rim">
          <div className="hex-face">
            <i className={`hex-icon ${item.i}`} style={{ color: item.c }} />
          </div>
        </div>
      </motion.div>
      <span className="hex-label">{item.n}</span>
    </motion.div>
  )
}

function Honeycomb({ items, inView, baseIndex }) {
  const cols = items.length <= 4 ? 2 : 3
  const rows = []
  for (let i = 0; i < items.length; i += cols) rows.push(items.slice(i, i + cols))

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '.4rem 0 1rem' }}>
      {rows.map((row, ri) => (
        <div
          key={ri}
          style={{
            display: 'flex', gap: 12, justifyContent: 'center',
            marginTop: ri === 0 ? 0 : -16,
            marginLeft: ri % 2 === 1 ? 44 : 0,
          }}
        >
          {row.map((it, ci) => (
            <Hex key={it.n} item={it} index={baseIndex + ri * cols + ci} inView={inView} />
          ))}
        </div>
      ))}
    </div>
  )
}

function CategoryPanel({ cat, inView, baseIndex, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay }}
    >
      <div className="glass-card" style={{ padding: '1.6rem 1.2rem 1rem', height: '100%', borderColor: `${cat.accent}33` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '.7rem', marginBottom: '.4rem', justifyContent: 'center' }}>
          <div style={{
            width: 38, height: 38, borderRadius: 10,
            background: `linear-gradient(135deg, ${cat.accent}26, ${cat.accent}0d)`,
            border: `1px solid ${cat.accent}44`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <i className={`fas ${cat.icon}`} style={{ color: cat.accent, fontSize: '1rem' }} />
          </div>
          <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.05rem', fontWeight: 700, color: '#f0f4ff' }}>
            {cat.title}
          </h3>
        </div>
        <Honeycomb items={cat.items} inView={inView} baseIndex={baseIndex} />
      </div>
    </motion.div>
  )
}

export default function Skills() {
  const sectionRef = useRef(null)
  const inView = useInView(sectionRef, { once: true, margin: '-60px' })

  let runningIndex = 0

  return (
    <section
      id="skills"
      ref={sectionRef}
      style={{ padding: 'clamp(5rem,10vw,8rem) 2rem', maxWidth: 1180, margin: '0 auto', position: 'relative', zIndex: 1, overflow: 'hidden' }}
    >
      {/* Rotating aura backdrop */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="aura-ring" style={{ width: 560, height: 560, border: '1px solid rgba(0,229,255,.08)', animation: 'auraSpin 40s linear infinite' }} />
        <div className="aura-ring" style={{ width: 820, height: 820, border: '1px solid rgba(255,45,149,.06)', animation: 'auraSpin2 55s linear infinite' }} />
        <div style={{ position: 'absolute', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(139,92,246,.1), transparent 70%)', filter: 'blur(50px)' }} />
      </div>

      <div style={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '3rem' }}
        >
          <span style={{ display: 'inline-block', padding: '.3rem .9rem', border: '1px solid rgba(255,45,149,.35)', borderRadius: 100, fontSize: '.78rem', color: '#ff2d95', background: 'rgba(255,45,149,.08)', marginBottom: '.8rem', letterSpacing: '.08em', textTransform: 'uppercase' }}>
            Skills
          </span>
          <h2 className="section-title">Tech Stack</h2>
          <div className="section-line" />
          <p style={{ color: '#8892a4', maxWidth: 520, margin: '1rem auto 0', fontSize: '.9rem' }}>
            The toolkit behind the projects — <span style={{ color: '#c2c9d6' }}>hover any hex</span> to name it.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.4rem' }}>
          {CATEGORIES.map((cat, i) => {
            const base = runningIndex
            runningIndex += cat.items.length
            return <CategoryPanel key={cat.title} cat={cat} inView={inView} baseIndex={base} delay={0.1 + i * 0.09} />
          })}
        </div>
      </div>
    </section>
  )
}
