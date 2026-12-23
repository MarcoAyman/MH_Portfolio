// Shared mutable state between the DOM (scroll, pointer) and the WebGL scene.
// Plain object on purpose: the scene reads it every frame without React re-renders.
export const S = { mx: 0, my: 0, anchors: [], progress: 0 }

// One pose per section: x / y are in half-viewport units (-1 left/bottom, 1 right/top), s = scale.
// d = desktop, m = phone.
export const POSES = {
  hero:    { d: { x: 0.5,   y: 0.06,  s: 1.0 },  m: { x: 0.38,  y: 0.7,   s: 0.36 } },
  about:   { d: { x: 0.56,  y: 0.0,   s: 0.8 },  m: { x: 0.0,   y: -0.45, s: 0.5 } },
  path:    { d: { x: -1.42, y: 0.0,   s: 1.15 }, m: { x: -1.2,  y: 0.55,  s: 0.6 } },
  stack:   { d: { x: 1.22,  y: -0.15, s: 1.35 }, m: { x: 1.25,  y: -0.5,  s: 0.62 } },
  work:    { d: { x: 0.0,   y: 1.9,   s: 0.5 },  m: { x: 0.0,   y: 1.9,   s: 0.3 } },
  more:    { d: { x: 1.36,  y: 0.1,   s: 1.1 },  m: { x: 1.5,   y: 0.75,  s: 0.5 } },
  contact: { d: { x: 0.0,   y: 0.42,  s: 0.95 }, m: { x: 0.0,   y: 0.5,   s: 0.5 } },
}

// Anchors: every section holds its pose between its start and end anchor; the knot travels in between.
export function measureAnchors() {
  const vh = window.innerHeight
  const out = []
  document.querySelectorAll('[data-pose]').forEach((el) => {
    const r = el.getBoundingClientRect()
    const top = r.top + window.scrollY
    let a = top, b = top + r.height - vh
    if (b < a) a = b = top + (r.height - vh) / 2
    out.push({ id: el.dataset.pose, a, b })
  })
  S.anchors = out
}

const smooth = (t) => t * t * (3 - 2 * t)

export function poseAt(y, mobile, out) {
  const A = S.anchors
  const k = mobile ? 'm' : 'd'
  if (!A.length) return Object.assign(out, POSES.hero[k])
  let i = 0
  while (i < A.length - 1 && y > A[i].b) i++
  const cur = POSES[A[i].id][k]
  if (y >= A[i].a || i === 0) return Object.assign(out, cur)
  const prev = POSES[A[i - 1].id][k]
  const span = Math.max(1, A[i].a - A[i - 1].b)
  const t = smooth(Math.min(1, Math.max(0, (y - A[i - 1].b) / span)))
  out.x = prev.x + (cur.x - prev.x) * t
  out.y = prev.y + (cur.y - prev.y) * t
  out.s = prev.s + (cur.s - prev.s) * t
  return out
}
