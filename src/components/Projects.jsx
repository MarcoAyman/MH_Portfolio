import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const PROJECTS = [
  {
    icon: 'fa-scale-balanced',
    featured: true,
    title: 'Meridian Wealth — LLM Compliance Pipeline',
    desc: 'Two-agent LLM auditing system enforcing SEC/FINRA compliance with RAG retrieval and quota-aware logic. Reduced invalid outputs by 60% and supports 100+ audit requests/day via a real-time Streamlit dashboard.',
    tech: ['Python', 'Gemini API', 'Streamlit', 'Pydantic', 'RAG', 'Prompt Eng.'],
    links: [
      { href: 'https://github.com/MarcoAyman/Meridian-Wealth-LLM-Compliance-Evaluation-Pipeline', icon: 'fa-brands fa-github', label: 'Code', ghost: true },
      { href: 'https://meridian-wealth-llm-compliance-evaluation-pipeline.streamlit.app/', icon: 'fa-solid fa-play', label: 'Try Live Demo', ghost: false },
    ],
  },
  {
    icon: 'fa-robot',
    featured: true,
    title: 'Industrial-Layout-LLM',
    desc: 'Fine-tuned Llama 3 with QLoRA for spatial reasoning in industrial layout generation. Modular evaluation framework with custom NOC/ODC metrics validated against real-world constraints.',
    tech: ['Python', 'Llama 3', 'QLoRA', 'PyTorch', 'WandB'],
    links: [
      { href: 'https://github.com/MarcoAyman/Industrial-Layout-LLM', icon: 'fa-brands fa-github', label: 'Code', ghost: true },
    ],
  },
  {
    icon: 'fa-file-lines',
    featured: false,
    title: 'DocuSense AI',
    desc: 'Full-stack RAG platform for semantic document search and Q&A using LLM-based retrieval pipelines. FastAPI backend for parsing, embedding, and scalable query processing, containerized with Docker.',
    tech: ['Python', 'FastAPI', 'React', 'ChromaDB', 'Llama 3', 'Docker'],
    links: [
      { href: 'https://github.com/MarcoAyman/DocuSense-AI', icon: 'fa-brands fa-github', label: 'Code', ghost: true },
    ],
  },
  {
    icon: 'fa-chart-line',
    featured: false,
    title: 'Customer Churn Prediction Microservice',
    desc: 'End-to-end ML microservice predicting customer churn with a FastAPI backend, a customer-facing entry form, and a real-time operations dashboard for production monitoring.',
    tech: ['Python', 'FastAPI', 'scikit-learn', 'React', 'Vercel'],
    links: [
      { href: 'https://github.com/MarcoAyman/Customer-Churn-Prediction-Microservice', icon: 'fa-brands fa-github', label: 'Code', ghost: true },
      { href: 'https://customer-churn-prediction-entry-for.vercel.app/', icon: 'fa-solid fa-user', label: 'Customer App', ghost: false },
      { href: 'https://customer-churn-prediction-operation.vercel.app/', icon: 'fa-solid fa-gauge-high', label: 'Ops Dashboard', ghost: false },
    ],
  },
  {
    icon: 'fa-cloud-arrow-up',
    featured: false,
    title: 'Cloud-Native Sales Intelligence',
    desc: 'Full-scale data engineering platform migrating SQL e-commerce data to Aiven Cloud with an end-to-end ETL pipeline and a live Streamlit dashboard.',
    tech: ['Python', 'Aiven Cloud', 'MySQL', 'Streamlit', 'Pandas', 'SQLAlchemy'],
    links: [
      { href: 'https://github.com/MarcoAyman/Cloud-Native-Sales-Analytics', icon: 'fa-brands fa-github', label: 'Code', ghost: true },
      { href: 'https://cloud-native-sales-analytics-nxkdndogwk2kqjuy6ykqid.streamlit.app/', icon: 'fa-solid fa-play', label: 'Try Live Demo', ghost: false },
    ],
  },
  {
    icon: 'fa-flask',
    featured: false,
    title: 'Machine Learning Foundation Lab',
    desc: 'Comprehensive implementation of core ML algorithms from scratch and with industry libraries. 11 intensive modules covering Neural Networks, SVMs, Decision Trees, and Matrix Factorization.',
    tech: ['Python', 'PyTorch', 'scikit-learn', 'NLTK', 'Pandas', 'Jupyter'],
    links: [
      { href: 'https://github.com/MarcoAyman/Machine-Learning-Lab', icon: 'fa-brands fa-github', label: 'Code', ghost: true },
    ],
  },
]

function ProjectCard({ proj, delay, inView }) {
  const ref = useRef(null)
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width  - 0.5
    const y = (e.clientY - r.top)  / r.height - 0.5
    ref.current.style.transform = `perspective(800px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-5px)`
    ref.current.style.transition = 'transform .07s ease'
  }
  const onLeave = () => {
    ref.current.style.transform = 'perspective(800px) rotateY(0) rotateX(0) translateY(0)'
    ref.current.style.transition = 'transform .5s ease'
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay }}
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={proj.featured ? { gridColumn: 'span 1' } : {}}
    >
      <div
        className="glass-card"
        style={{
          padding: '1.8rem', height: '100%', display: 'flex', flexDirection: 'column',
          ...(proj.featured ? {
            borderColor: 'rgba(255,45,149,.25)',
            boxShadow: '0 0 30px rgba(255,45,149,.06)',
          } : {}),
        }}
      >
        {/* Featured badge */}
        {proj.featured && (
          <span style={{
            alignSelf: 'flex-start', marginBottom: '.8rem',
            padding: '.18rem .65rem', borderRadius: 100,
            fontSize: '.7rem', fontWeight: 600, letterSpacing: '.06em',
            background: 'linear-gradient(135deg, rgba(255,45,149,.25), rgba(139,92,246,.2))',
            border: '1px solid rgba(255,45,149,.35)', color: '#ff2d95',
          }}>
            ✦ Featured
          </span>
        )}

        {/* Icon */}
        <div style={{
          width: 44, height: 44, borderRadius: 10, marginBottom: '1rem',
          background: proj.featured ? 'rgba(255,45,149,.15)' : 'rgba(0,229,255,.1)',
          border: `1px solid ${proj.featured ? 'rgba(255,45,149,.3)' : 'rgba(0,229,255,.2)'}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <i className={`fas ${proj.icon}`} style={{ color: proj.featured ? '#ff2d95' : '#00e5ff', fontSize: '1.1rem' }} />
        </div>

        <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.05rem', fontWeight: 700, color: '#f0f4ff', marginBottom: '.7rem', lineHeight: 1.35 }}>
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

  return (
    <section
      id="projects"
      ref={sectionRef}
      style={{ padding: 'clamp(5rem,10vw,8rem) 2rem', maxWidth: 1100, margin: '0 auto', position: 'relative', zIndex: 1 }}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        style={{ textAlign: 'center', marginBottom: '3.5rem' }}
      >
        <span style={{ display: 'inline-block', padding: '.3rem .9rem', border: '1px solid rgba(255,45,149,.35)', borderRadius: 100, fontSize: '.78rem', color: '#ff2d95', background: 'rgba(255,45,149,.08)', marginBottom: '.8rem', letterSpacing: '.08em', textTransform: 'uppercase' }}>
          Projects
        </span>
        <h2 className="section-title">Things I've Built</h2>
        <div className="section-line" />
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
        {PROJECTS.map((proj, i) => (
          <ProjectCard key={proj.title} proj={proj} delay={0.1 + i * 0.08} inView={inView} />
        ))}
      </div>
    </section>
  )
}
