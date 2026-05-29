import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const LINKS = [
  { href: 'about',      label: 'About'      },
  { href: 'experience', label: 'Experience' },
  { href: 'skills',     label: 'Skills'     },
  { href: 'journey',    label: 'Journey'    },
  { href: 'projects',   label: 'Projects'   },
  { href: 'contact',    label: 'Contact'    },
]

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

export default function Navbar() {
  const [scrolled,  setScrolled]  = useState(false)
  const [menuOpen,  setMenuOpen]  = useState(false)
  const [active,    setActive]    = useState('')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20)
      const found = LINKS.map(l => l.href).find(id => {
        const el = document.getElementById(id)
        if (!el) return false
        const { top, bottom } = el.getBoundingClientRect()
        return top <= 120 && bottom > 120
      })
      if (found) setActive(found)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLink = (e, href) => {
    e.preventDefault()
    scrollTo(href)
    setMenuOpen(false)
  }

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0,
          zIndex: 1000,
          height: 70,
          display: 'flex', alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 2rem',
          transition: 'background .3s, backdrop-filter .3s, border-color .3s',
          background: scrolled ? 'rgba(8,11,18,.9)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,.05)' : '1px solid transparent',
        }}
      >
        <motion.span
          className="nav-logo"
          whileHover={{ scale: 1.06 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          MH
        </motion.span>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {LINKS.map(l => (
            <a
              key={l.href}
              href={`#${l.href}`}
              className={`nav-link ${active === l.href ? 'active' : ''}`}
              onClick={e => handleLink(e, l.href)}
            >
              {l.label}
            </a>
          ))}
          <a href="/RESUME.pdf" download className="btn-neon" style={{ padding: '.5rem 1.1rem', fontSize: '.85rem' }}>
            <i className="fas fa-download" /> Resume
          </a>
        </div>

        {/* Hamburger */}
        <button
          className="md:hidden flex flex-col justify-center gap-[5px] p-2 z-50 relative"
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Toggle menu"
        >
          {[0, 1, 2].map(i => (
            <motion.span
              key={i}
              animate={
                menuOpen
                  ? i === 0 ? { rotate: 45, y: 7 }
                  : i === 1 ? { opacity: 0 }
                  : { rotate: -45, y: -7 }
                  : { rotate: 0, y: 0, opacity: 1 }
              }
              transition={{ duration: 0.25 }}
              style={{ display: 'block', width: 24, height: 2, background: '#f0f4ff', borderRadius: 2, transformOrigin: 'center' }}
            />
          ))}
        </button>
      </motion.nav>

      {/* Mobile overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            style={{
              position: 'fixed', inset: 0,
              background: 'rgba(8,11,18,.97)',
              backdropFilter: 'blur(24px)',
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center',
              gap: '2rem', zIndex: 999,
            }}
          >
            {LINKS.map((l, i) => (
              <motion.a
                key={l.href}
                href={`#${l.href}`}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: '1.8rem', fontWeight: 600,
                  color: '#f0f4ff', textDecoration: 'none',
                  transition: 'color .2s',
                }}
                onMouseEnter={e => e.currentTarget.style.color = '#00e5ff'}
                onMouseLeave={e => e.currentTarget.style.color = '#f0f4ff'}
                onClick={e => handleLink(e, l.href)}
              >
                {l.label}
              </motion.a>
            ))}
            <motion.a
              href="/RESUME.pdf"
              download
              className="btn-neon"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45 }}
            >
              <i className="fas fa-download" /> Download Resume
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
