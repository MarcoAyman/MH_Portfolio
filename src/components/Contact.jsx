import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const METHODS = [
  { href: 'mailto:marcoayman1999@gmail.com?subject=Portfolio%20Inquiry', icon: 'fa-envelope',      label: 'Email',    sub: 'marcoayman1999@gmail.com' },
  { href: 'tel:+4917629737645',                                          icon: 'fa-phone',         label: 'Phone',    sub: '+49 176 2973 7645' },
  { href: 'https://www.linkedin.com/in/marcoayman85/',                   icon: 'fa-linkedin-in',   label: 'LinkedIn', sub: 'linkedin.com/in/marcoayman85', fab: true },
  { href: 'https://github.com/MarcoAyman',                               icon: 'fa-github',        label: 'GitHub',   sub: 'github.com/MarcoAyman', fab: true },
  { href: '/RESUME.pdf',                                                  icon: 'fa-file-pdf',      label: 'Resume',   sub: 'Download PDF', download: true },
]

export default function Contact() {
  const sectionRef = useRef(null)
  const inView = useInView(sectionRef, { once: true, margin: '-60px' })

  const [status, setStatus] = useState('')
  const [sending, setSending] = useState(false)
  const [btnText, setBtnText] = useState('Send Message')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSending(true)
    setBtnText('Sending…')
    const form = e.target
    const data = new FormData(form)
    try {
      const res = await fetch('https://formspree.io/f/mlgaelqq', { method: 'POST', body: data, headers: { Accept: 'application/json' } })
      if (res.ok) {
        setStatus('✓ Message sent! I\'ll get back to you soon.')
        setBtnText('Sent!')
        form.reset()
        setTimeout(() => { setStatus(''); setBtnText('Send Message') }, 4000)
      } else {
        setStatus('Something went wrong. Please try email directly.')
        setBtnText('Send Message')
      }
    } catch {
      setStatus('Network error. Please email me directly.')
      setBtnText('Send Message')
    }
    setSending(false)
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      style={{ padding: 'clamp(5rem,10vw,8rem) 2rem', maxWidth: 1100, margin: '0 auto', position: 'relative', zIndex: 1 }}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        style={{ textAlign: 'center', marginBottom: '3.5rem' }}
      >
        <span style={{ display: 'inline-block', padding: '.3rem .9rem', border: '1px solid rgba(255,45,149,.35)', borderRadius: 100, fontSize: '.78rem', color: '#ff2d95', background: 'rgba(255,45,149,.08)', marginBottom: '.8rem', letterSpacing: '.08em', textTransform: 'uppercase' }}>
          Contact
        </span>
        <h2 className="section-title">Let's Work Together</h2>
        <div className="section-line" />
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', alignItems: 'start' }}>
        {/* Info */}
        <motion.div
          initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <p style={{ color: '#8892a4', lineHeight: 1.8, marginBottom: '2rem', fontSize: '1.02rem' }}>
            Have a project in mind, a role to fill, or just want to connect?
            I'd love to hear from you.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '.75rem' }}>
            {METHODS.map((m, i) => (
              <motion.a
                key={m.label}
                href={m.href}
                target={m.fab || m.href.startsWith('http') ? '_blank' : undefined}
                rel={m.fab ? 'noopener noreferrer' : undefined}
                download={m.download ? 'Marco_Hanna_Resume' : undefined}
                initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.25 + i * 0.09 }}
                whileHover={{ x: 4, transition: { duration: 0.2 } }}
                style={{
                  display: 'flex', alignItems: 'center', gap: '1rem',
                  padding: '.9rem 1.1rem',
                  background: 'rgba(255,255,255,.03)', border: '1px solid rgba(255,255,255,.07)',
                  borderRadius: 10, textDecoration: 'none', transition: 'border-color .3s, background .3s',
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(0,229,255,.3)'; e.currentTarget.style.background = 'rgba(0,229,255,.05)' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,.07)'; e.currentTarget.style.background = 'rgba(255,255,255,.03)' }}
              >
                <div style={{
                  width: 38, height: 38, borderRadius: 9, flexShrink: 0,
                  background: 'linear-gradient(135deg, rgba(255,45,149,.2), rgba(139,92,246,.15))',
                  border: '1px solid rgba(255,45,149,.25)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <i className={`${m.fab ? 'fab' : 'fas'} ${m.icon}`} style={{ color: '#ff2d95', fontSize: '.9rem' }} />
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '.9rem', color: '#f0f4ff' }}>{m.label}</div>
                  <div style={{ fontSize: '.82rem', color: '#8892a4', marginTop: '.1rem' }}>{m.sub}</div>
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="glass-card" style={{ padding: '2rem' }}>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '.82rem', color: '#8892a4', marginBottom: '.4rem', fontWeight: 500 }}>Your Name</label>
                <input className="form-input" type="text" name="name" placeholder="John Doe" required />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '.82rem', color: '#8892a4', marginBottom: '.4rem', fontWeight: 500 }}>Email Address</label>
                <input className="form-input" type="email" name="email" placeholder="john@example.com" required />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '.82rem', color: '#8892a4', marginBottom: '.4rem', fontWeight: 500 }}>Subject</label>
                <input className="form-input" type="text" name="_subject" placeholder="Project Inquiry" />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '.82rem', color: '#8892a4', marginBottom: '.4rem', fontWeight: 500 }}>Message</label>
                <textarea className="form-input" name="message" rows={5} placeholder="Tell me about your project…" required style={{ resize: 'vertical' }} />
              </div>
              <button
                type="submit"
                disabled={sending}
                className="btn-neon"
                style={{ justifyContent: 'center', opacity: sending ? 0.7 : 1, cursor: sending ? 'not-allowed' : 'pointer' }}
              >
                <i className="fas fa-paper-plane" /> {btnText}
              </button>
              {status && (
                <p style={{ textAlign: 'center', fontSize: '.88rem', color: status.startsWith('✓') ? '#22c55e' : '#ff2d95' }}>
                  {status}
                </p>
              )}
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
