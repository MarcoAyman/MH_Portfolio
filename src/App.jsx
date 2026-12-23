import React, { useRef, useState, useCallback, lazy, Suspense } from 'react'
import { motion, MotionConfig, useScroll, useSpring, useTransform, useReducedMotion, AnimatePresence } from 'framer-motion'
import data from './content.json'
import Work, { VideoModal } from './Work.jsx'
import { CountUp, Icon, EASE } from './bits.jsx'

const BASE = import.meta.env.BASE_URL
const RESUME = BASE + 'Marco_Hanna_Resume.pdf'
// The 3D scene (three.js) is its own chunk, so text and layout paint before it arrives.
const Scene = lazy(() => import('./Scene.jsx'))
const NAV = [['about', 'About'], ['path', 'Path'], ['stack', 'Stack'], ['work', 'Work'], ['contact', 'Contact']]

function Nav() {
  const { scrollYProgress } = useScroll()
  const x = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return (
    <>
      <motion.div className="progress" style={{ scaleX: x }} />
      <nav className="nav" aria-label="Sections">
        <a href="#top" className="mark" aria-label="Marco Hanna, back to top">MH</a>
        <div className="nav-links">{NAV.map(([id, l]) => <a key={id} href={`#${id}`}>{l}</a>)}
          <a className="nav-cv" href={RESUME} target="_blank" rel="noreferrer">Resume</a></div>
      </nav>
    </>
  )
}

function Hero() {
  const h = data.hero
  const up = (i) => ({ initial: { opacity: 0, y: 28, filter: 'blur(10px)' }, animate: { opacity: 1, y: 0, filter: 'blur(0px)' }, transition: { duration: 1.1, delay: 0.15 + i * 0.12, ease: EASE } })
  return (
    <section id="top" data-pose="hero" className="hero">
      <div className="hero-copy">
        <motion.p className="hero-role" {...up(0)}>{h.title} <span>/</span> {h.subtitle}</motion.p>
        <h1 aria-label="Marco Hanna">
          <motion.span className="l1" {...up(1)}>Marco</motion.span>
          <motion.span className="l2" {...up(2)}>Hanna</motion.span>
        </h1>
        <motion.p className="hero-pos" {...up(3)}>{h.positioning}</motion.p>
        <motion.div className="links" {...up(4)}>
          <a className="btn solid" href="#work">See the work<Icon name="arrow" /></a>
          <a className="btn" href={RESUME} target="_blank" rel="noreferrer"><Icon name="file" />Resume</a>
          <a className="btn ico" href={data.contact.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Icon name="github" /><span>GitHub</span></a>
          <a className="btn ico" href={data.contact.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icon name="linkedin" /><span>LinkedIn</span></a>
        </motion.div>
      </div>
      <motion.ul className="hud" {...up(6)}>
        {h.highlights.map((x) => (
          <li key={x.label}>
            <a href={`#${x.project}`}>
              <CountUp text={x.value} className="hud-v" />
              <span className="hud-l">{x.label}</span>
              <span className="hud-c">{x.condition}</span>
            </a>
          </li>
        ))}
      </motion.ul>
    </section>
  )
}

function Word({ children, range, progress }) {
  const opacity = useTransform(progress, range, [0.22, 1])
  return <motion.span style={{ opacity }}>{children} </motion.span>
}
function About() {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.75'] })
  const paras = data.about.paragraphs
  const total = paras.join(' ').split(' ').length
  let n = 0
  return (
    <section id="about" data-pose="about" className="about">
      <div className="about-text" ref={ref}>
        <h2>Who I am</h2>
        {paras.map((p, i) => (
          <p key={i} className={i === 0 ? 'lead' : ''}>
            {p.split(' ').map((w, j) => {
              const a = n++ / total
              return reduced ? w + ' ' : <Word key={j} progress={scrollYProgress} range={[a * 0.9, a * 0.9 + 0.1]}>{w}</Word>
            })}
          </p>
        ))}
        <p className="aside-line">{data.about.optional_line}</p>
      </div>
      <motion.aside className="id-card" initial={{ opacity: 0, y: 40, rotate: 3 }} whileInView={{ opacity: 1, y: 0, rotate: 1.5 }}
        viewport={{ once: true, margin: '-15%' }} transition={{ duration: 1, ease: EASE }}>
        <div className="id-photo"><img src={BASE + 'media/marco.jpg'} alt="Marco Hanna" /></div>
        <dl>
          <div><dt>Based in</dt><dd>{data.hero.location}</dd></div>
          <div><dt>Degree</dt><dd>{data.education[0].degree}, {data.education[0].school}</dd></div>
          <div><dt>Languages</dt><dd>{data.languages.map((l) => `${l.language} (${l.level})`).join(', ')}</dd></div>
        </dl>
        <p className="open"><i />Open to AI engineering roles</p>
      </motion.aside>
    </section>
  )
}

const KIND_L = { work: 'Work', project: 'Project', education: 'Education', transition: 'Transition' }
function PathCard({ t, i }) {
  const [open, setOpen] = useState(false)
  const exp = data.experience.find((e) => e.org === t.org)
  const bullets = t.bullets || (exp && exp.bullets)
  const side = i % 2 ? 'r' : 'l'
  return (
    <motion.li className={`stop ${side} k-${t.kind}`} initial={{ opacity: 0, x: side === 'l' ? -40 : 40, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }} viewport={{ once: true, margin: '-18%' }} transition={{ duration: 0.9, ease: EASE }}>
      <span className="stop-node" />
      <div className="stop-card">
        <p className="stop-meta mono"><span>{t.dates}</span><em>{KIND_L[t.kind]}</em></p>
        <h3>{t.title}</h3>
        <p className="stop-org">{t.org} · {t.location}</p>
        {t.summary && <p className="stop-sum">{t.summary}</p>}
        {bullets && (
          <>
            <AnimatePresence initial={false}>
              {open && (
                <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: EASE }}>
                  {bullets.map((b) => <li key={b}>{b}</li>)}
                </motion.ul>
              )}
            </AnimatePresence>
            <button type="button" className="more-btn" onClick={() => setOpen(!open)} aria-expanded={open}>
              <span className={open ? 'rot' : ''}><Icon name="plus" size={15} /></span>{open ? 'Less' : 'Details'}
            </button>
          </>
        )}
        {t.projects && <p className="stop-links">{t.projects.map((id) => <a key={id} href={`#${id}`}>{data.projects.find((p) => p.id === id).name}</a>)}</p>}
        {t.project && <p className="stop-links"><a href={`#${t.project}`}>Open the project</a></p>}
      </div>
    </motion.li>
  )
}
function Chapter({ flag, name, years }) {
  return (
    <li className="chapter"><span className={`flag ${flag}`} aria-hidden="true"><i /><i /><i /></span><strong>{name}</strong><span className="mono">{years}</span></li>
  )
}
function Path() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.6', 'end 0.6'] })
  const sy = useSpring(scrollYProgress, { stiffness: 100, damping: 28 })
  const T = data.timeline
  return (
    <section id="path" data-pose="path" className="path">
      <header className="sec-head"><h2>My path</h2><p>Newest first. Open a stop for the details.</p></header>
      <ol className="line-wrap" ref={ref}>
        <span className="line" aria-hidden="true"><motion.i style={{ scaleY: sy }} /></span>
        <Chapter flag="de" name="Germany" years="2022 – today" />
        {T.slice(0, -1).map((t, i) => <PathCard key={t.title} t={t} i={i} />)}
        <Chapter flag="eg" name="Egypt" years="2016 – 2021" />
        <PathCard t={T[T.length - 1]} i={T.length - 1} />
      </ol>
    </section>
  )
}

function Stack() {
  return (
    <section id="stack" data-pose="stack" className="stack">
      <header className="sec-head"><h2>Tech stack</h2></header>
      <div className="bands">
        {data.skills.map((g, gi) => (
          <motion.div className="band" key={g.group} initial="off" whileInView="on" viewport={{ once: true, margin: '-12%' }}>
            <motion.h3 variants={{ off: { opacity: 0, x: -30 }, on: { opacity: 1, x: 0 } }} transition={{ duration: 0.9, ease: EASE }}>
              <span className="mono">{String(g.items.length).padStart(2, '0')}</span>{g.group}
            </motion.h3>
            <ul>
              {g.items.map((s, i) => (
                <motion.li key={s} variants={{ off: { opacity: 0, y: 14 }, on: { opacity: 1, y: 0 } }} transition={{ duration: 0.6, delay: 0.15 + i * 0.035, ease: EASE }}>
                  <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M6 .8 10.5 3.4v5.2L6 11.200 1.500 8.600V3.400Z" /></svg>{s}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

function Contact() {
  const c = data.contact
  const [imp, setImp] = useState(false)
  return (
    <section id="contact" data-pose="contact" className="contact">
      <motion.h2 initial={{ opacity: 0, y: 50, filter: 'blur(14px)' }} whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        viewport={{ once: true, margin: '-20%' }} transition={{ duration: 1.2, ease: EASE }}>Let's talk</motion.h2>
      <p className="contact-line">{c.line}</p>
      <a className="mail" href={`mailto:${c.email}?subject=Portfolio%20Inquiry`}><Icon name="mail" size={22} />{c.email}</a>
      <div className="links center">
        <a className="btn" href={c.linkedin} target="_blank" rel="noreferrer"><Icon name="linkedin" />LinkedIn</a>
        <a className="btn" href={c.github} target="_blank" rel="noreferrer"><Icon name="github" />GitHub</a>
        <a className="btn" href={RESUME} target="_blank" rel="noreferrer"><Icon name="file" />Resume</a>
      </div>
      <footer>
        <span><Icon name="pin" size={15} />{c.location}</span>
        <button type="button" onClick={() => setImp(!imp)} aria-expanded={imp}>Impressum</button>
        <span>© 2026 Marco Hanna</span>
        {imp && <p className="impressum">[PLACEHOLDER — Impressum: full name and postal address according to § 5 DDG go here before launch.]</p>}
      </footer>
    </section>
  )
}

export default function App() {
  const reduced = useReducedMotion()
  const [video, setVideo] = useState(null)
  const close = useCallback(() => setVideo(null), [])
  return (
    <MotionConfig reducedMotion="user">
      <Suspense fallback={null}><Scene reduced={!!reduced} /></Suspense>
      <a className="skip" href="#work">Skip to the work</a>
      <Nav />
      <main>
        <Hero />
        <About />
        <Path />
        <Stack />
        <Work data={data} onPlay={setVideo} />
        <Contact />
      </main>
      <VideoModal p={video} onClose={close} />
    </MotionConfig>
  )
}
