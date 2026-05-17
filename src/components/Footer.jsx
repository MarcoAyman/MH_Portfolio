import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <footer style={{
      position: 'relative', zIndex: 1,
      borderTop: '1px solid rgba(255,255,255,.06)',
      padding: '2rem',
    }}>
      <div style={{
        maxWidth: 1100, margin: '0 auto',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        flexWrap: 'wrap', gap: '1rem',
      }}>
        <motion.span
          className="nav-logo"
          whileHover={{ scale: 1.05 }}
          style={{ cursor: 'pointer', fontSize: '1.4rem' }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          MH
        </motion.span>

        <p style={{ color: '#8892a4', fontSize: '.88rem' }}>
          © 2026 Marco Hanna. Built with care.
        </p>

        <a
          href="#hero"
          onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
          style={{ color: '#8892a4', fontSize: '.88rem', textDecoration: 'none', transition: 'color .2s' }}
          onMouseEnter={e => e.currentTarget.style.color = '#00e5ff'}
          onMouseLeave={e => e.currentTarget.style.color = '#8892a4'}
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}
