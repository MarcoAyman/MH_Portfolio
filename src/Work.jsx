import React, { useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence, useScroll, useSpring, useMotionValueEvent } from 'framer-motion'
import { CountUp, Icon, useMedia, EASE } from './bits.jsx'

const BASE = import.meta.env.BASE_URL
export const MEDIA = {
  'footnote-ai': { video: 'media/footnote-demo.mp4', poster: 'media/footnote.jpg', len: '95 s' },
  churnguard: { video: 'media/churnguard-demo.mp4', poster: 'media/churnguard.jpg', len: '1 min 44 s' },
  answerguard: { video: 'media/answerguard-demo.mp4', poster: 'media/answerguard.jpg', len: '58 s' },
  'master-thesis': { video: 'media/thesis-overview.mp4', poster: 'media/thesis.jpg', len: '74 s', label: 'overview' },
}
const ACCENT = { 'footnote-ai': '#1FE5FF', churnguard: '#C8FF3E', answerguard: '#A894FF', 'gmail-job-agent': '#FFB13D' }
const KIND = { code: { c: '#1FE5FF', name: 'Code' }, llm: { c: '#A894FF', name: 'LLM' }, store: { c: '#C8FF3E', name: 'Store' } }

function Glyph({ kind }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      {kind === 'code' && <path d="M24 4 41.3 14v20L24 44 6.7 34V14Z" />}
      {kind === 'llm' && <><circle cx="24" cy="24" r="19" /><circle cx="24" cy="24" r="6" className="core" /></>}
      {kind === 'store' && <><rect x="7" y="7" width="34" height="34" rx="9" /><path d="M15 19h18M15 29h18" className="core" /></>}
    </svg>
  )
}

/* Serpentine circuit geometry in a 1000 x 400 box: four stages on the top row, the rest come back on the bottom row. */
function layout(n) {
  const pts = [], len = []
  const ARC = Math.PI * 105
  for (let i = 0; i < n; i++) {
    if (i < 4) { pts.push([125 + i * 250, 95]); len.push(i * 250) }
    else { pts.push([875 - (i - 4) * 250, 305]); len.push(750 + ARC + (i - 4) * 250) }
  }
  const total = len[n - 1]
  const d = n > 4 ? `M125 95 H875 A105 105 0 0 1 875 305 H${pts[n - 1][0]}` : `M125 95 H${pts[n - 1][0]}`
  return { pts, frac: len.map((l) => l / total), d }
}

function Detail({ st, i, n }) {
  const k = KIND[st.kind]
  return (
    <motion.div className="detail" key={i} style={{ '--k': k.c }}
      initial={{ opacity: 0, y: 10, filter: 'blur(6px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      exit={{ opacity: 0, y: -8, filter: 'blur(6px)' }} transition={{ duration: 0.35, ease: EASE }}>
      <div className="detail-head">
        <span className="mono dim">{String(i + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}</span>
        <strong>{st.label}</strong>
        <span className="kind">{k.name}</span>
      </div>
      <div className="io">
        <div><span className="io-l">in</span><p className="mono">{st.in}</p></div>
        <span className="io-arrow"><Icon name="arrow" size={22} /></span>
        <div><span className="io-l">out</span><p className="mono">{st.out}</p></div>
      </div>
      {st.metric && <p className="metric"><span className="dot" />{st.metric}</p>}
    </motion.div>
  )
}

function Circuit({ stages, progress }) {
  const n = stages.length
  const L = useMemo(() => layout(n), [n])
  const [scrollIdx, setScrollIdx] = useState(0)
  const [hover, setHover] = useState(null)
  useMotionValueEvent(progress, 'change', (v) => setScrollIdx(Math.max(0, Math.min(n - 1, Math.floor(v * n)))))
  const active = hover ?? scrollIdx
  const lit = useSpring(0, { stiffness: 90, damping: 22 })
  React.useEffect(() => { lit.set(L.frac[active]) }, [active, L, lit])
  return (
    <div className="circuit-wrap">
      <div className="circuit" onMouseLeave={() => setHover(null)}>
        <svg viewBox="0 0 1000 400" preserveAspectRatio="none" aria-hidden="true">
          <path d={L.d} className="wire" />
          <motion.path d={L.d} className="wire lit" style={{ pathLength: lit }} />
          <path d={L.d} className="wire pulse" pathLength={1} />
        </svg>
        {stages.map((s, i) => (
          <button key={i} type="button" className={`node ${i === active ? 'on' : ''} ${L.frac[i] <= L.frac[active] ? 'passed' : ''}`}
            style={{ left: `${L.pts[i][0] / 10}%`, top: `${L.pts[i][1] / 4}%`, '--k': KIND[s.kind].c }}
            onMouseEnter={() => setHover(i)} onFocus={() => setHover(i)} onBlur={() => setHover(null)}
            aria-label={`Stage ${i + 1}: ${s.label}. In: ${s.in}. Out: ${s.out}.`}>
            <span className="glyph"><Glyph kind={s.kind} /></span>
            <span className="node-label">{s.label}</span>
          </button>
        ))}
      </div>
      <div className="detail-slot">
        <AnimatePresence mode="wait"><Detail st={stages[active]} i={active} n={n} /></AnimatePresence>
      </div>
      <p className="legend">
        {Object.values(KIND).map((k) => <span key={k.name} style={{ '--k': k.c }}><i />{k.name}</span>)}
        <span className="hint">Scroll to run the pipeline. Hover a stage to inspect it.</span>
      </p>
    </div>
  )
}

function Rail({ stages }) {
  const [open, setOpen] = useState(0)
  return (
    <ol className="rail">
      {stages.map((s, i) => (
        <li key={i} className={i === open ? 'on' : ''} style={{ '--k': KIND[s.kind].c }}>
          <button type="button" onClick={() => setOpen(i)} aria-expanded={i === open}>
            <span className="glyph"><Glyph kind={s.kind} /></span>
            <span className="rail-t"><strong>{s.label}</strong><em>{KIND[s.kind].name}</em></span>
          </button>
          {i === open && (
            <div className="rail-body">
              <p><span className="io-l">in</span><span className="mono">{s.in}</span></p>
              <p><span className="io-l">out</span><span className="mono">{s.out}</span></p>
              {s.metric && <p className="metric"><span className="dot" />{s.metric}</p>}
            </div>
          )}
        </li>
      ))}
    </ol>
  )
}

function Links({ p, onPlay }) {
  const m = MEDIA[p.id]
  return (
    <div className="links">
      {m && <button type="button" className="btn solid" onClick={() => onPlay(p)}><Icon name="play" size={16} />Watch {m.label || 'demo'} <span className="mono">{m.len}</span></button>}
      {p.links.repo && <a className="btn" href={p.links.repo} target="_blank" rel="noreferrer"><Icon name="github" />GitHub</a>}
      {p.links.live && <a className="btn" href={p.links.live} target="_blank" rel="noreferrer"><Icon name="out" />Live page</a>}
    </div>
  )
}

function Project({ p, idx, onPlay }) {
  const pinned = useMedia('(min-width: 1020px) and (min-height: 680px)')
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const m = MEDIA[p.id]
  const head = p.key_numbers.filter((k) => k.headline)
  return (
    <article className="project" id={p.id} style={{ '--a': ACCENT[p.id] }}>
      <div ref={ref} className={pinned ? 'pin-track' : ''} style={pinned ? { height: `calc(100vh + ${p.train.length * 26}vh)` } : undefined}>
        <div className={pinned ? 'pin' : 'unpinned'}>
          <div className="p-head">
            <span className="p-idx mono">{String(idx + 1).padStart(2, '0')}<i /> {p.status}</span>
            <h3>{p.name}</h3>
            <p className="p-tag">{p.tagline}</p>
            <p className="p-problem">{p.problem}</p>
            {m && (
              <button type="button" className="thumb" onClick={() => onPlay(p)} aria-label={`Watch the ${p.name} demo video`}>
                <img src={BASE + m.poster} alt="" loading="lazy" />
                <span className="thumb-play"><Icon name="play" size={20} /></span>
                <span className="thumb-cap mono">Demo · {m.len}</span>
              </button>
            )}
            <Links p={p} onPlay={onPlay} />
          </div>
          {pinned ? <Circuit stages={p.train} progress={scrollYProgress} /> : <Rail stages={p.train} />}
        </div>
      </div>
      <div className="evidence">
        <div className="nums">
          {head.map((k) => (
            <div key={k.label}>
              <CountUp text={k.value} className="num" />
              <p className="num-l">{k.label}</p>
              <p className="num-c">{k.condition}</p>
            </div>
          ))}
        </div>
        <div className="built">
          <div>
            <h4>What I built</h4>
            <ul>{p.built.map((b) => <li key={b}>{b}</li>)}</ul>
          </div>
          <aside>
            {p.caveat && <><h4>Where it falls short</h4><p className="caveat">{p.caveat}</p></>}
            <h4>Stack</h4>
            <p className="stackline">{p.stack.map((s) => <span key={s}>{s}</span>)}</p>
          </aside>
        </div>
      </div>
    </article>
  )
}

const MORE_ACCENT = { 'celona-crew': '#C8FF3E', 'stepaso-ai': '#A894FF', 'fraud-mlops-gcp': '#1FE5FF', 'master-thesis': '#FFB13D' }
function MoreRow({ p, i, onPlay }) {
  const [open, setOpen] = useState(false)
  return (
    <motion.li className={`more-row ${open ? 'open' : ''}`} style={{ '--a': MORE_ACCENT[p.id] }}
      initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }} whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-12%' }} transition={{ duration: 0.9, delay: i * 0.08, ease: EASE }}>
      <button type="button" className="more-top" onClick={() => setOpen(!open)} aria-expanded={open}>
        <span className="more-id">
          <span className="more-status mono">{p.status}{p.dates ? ` · ${p.dates}` : ''}</span>
          <span className="more-name">{p.name}</span>
          <span className="more-tag">{p.tagline}</span>
        </span>
        <span className="more-nums">
          {p.key_numbers.slice(0, 2).map((k) => (
            <span key={k.label}><CountUp text={k.value} className="more-v" /><span className="more-l">{k.label}</span></span>
          ))}
        </span>
        <span className="more-plus"><Icon name="plus" /></span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div className="more-body" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease: EASE }}>
            <div className="more-in">
              <div>
                <p className="more-problem">{p.problem}</p>
                <ul>{p.built.map((b) => <li key={b}>{b}</li>)}</ul>
                {p.in_progress && <><h4>In progress</h4><ul>{p.in_progress.map((b) => <li key={b}>{b}</li>)}</ul></>}
              </div>
              <div>
                {p.key_numbers.map((k) => <p key={k.label} className="num-c"><strong>{k.value}</strong> {k.label}. {k.condition}.</p>)}
                {p.caveat && <p className="caveat">{p.caveat}</p>}
                <p className="stackline">{p.stack.map((s) => <span key={s}>{s}</span>)}</p>
                <Links p={p} onPlay={onPlay} />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.li>
  )
}

export function VideoModal({ p, onClose }) {
  const m = p && MEDIA[p.id]
  React.useEffect(() => {
    if (!p) return
    const f = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', f); return () => window.removeEventListener('keydown', f)
  }, [p, onClose])
  return (
    <AnimatePresence>
      {p && (
        <motion.div className="modal" role="dialog" aria-modal="true" aria-label={`${p.name} ${m ? m.label || 'demo' : 'demo'} video`} onClick={onClose}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.div className="modal-in" onClick={(e) => e.stopPropagation()}
            initial={{ scale: 0.94, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.96, y: 10 }} transition={{ duration: 0.4, ease: EASE }}>
            <div className="modal-bar"><strong>{p.name}</strong><span className="mono dim">{m.label || 'demo'} · {m.len}</span>
              <button type="button" onClick={onClose} aria-label="Close video" autoFocus><Icon name="close" /></button></div>
            <video src={BASE + m.video} poster={BASE + m.poster} controls autoPlay playsInline />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default function Work({ data, onPlay }) {
  const main = data.projects.filter((p) => p.tier === 'main')
  const more = data.projects.filter((p) => p.tier === 'more')
  return (
    <>
      <section id="work" data-pose="work" className="work">
        <header className="sec-head wide">
          <h2>Things I've built</h2>
          <p>Four systems, each drawn as the pipeline it really runs. Every number is printed with the condition it was measured under.</p>
        </header>
        {main.map((p, i) => <Project key={p.id} p={p} idx={i} onPlay={onPlay} />)}
      </section>
      <section id="more" data-pose="more" className="more">
        <header className="sec-head"><h2>More work</h2><p>A client app in daily use, my own product in progress, a cloud design study and my master's thesis.</p></header>
        <ul className="more-list">{more.map((p, i) => <MoreRow key={p.id} p={p} i={i} onPlay={onPlay} />)}</ul>
      </section>
    </>
  )
}
