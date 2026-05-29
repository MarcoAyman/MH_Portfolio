import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

/**
 * Animated left-to-right flow chain.
 * props:
 *   steps:  [{ label, icon }]   (icon = Font Awesome solid name w/o prefix)
 *   accent: hex color
 *   variant: 'compact' (cards) | 'full' (modal)
 */
export default function FlowChain({ steps = [], accent = '#00e5ff', variant = 'compact' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const full = variant === 'full'

  const nodeSize = full ? 52 : 38
  const iconSize = full ? '1.05rem' : '.8rem'

  return (
    <div
      ref={ref}
      style={{
        display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between',
        gap: full ? '.4rem' : '.2rem', width: '100%', position: 'relative',
        flexWrap: full ? 'wrap' : 'nowrap',
        rowGap: full ? '1.4rem' : 0,
      }}
    >
      {steps.map((s, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', flex: full ? '0 0 auto' : 1, minWidth: 0 }}>
          {/* Node */}
          <motion.div
            initial={{ opacity: 0, scale: 0.4, y: 8 }}
            animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
            transition={{ delay: i * 0.12, type: 'spring', stiffness: 260, damping: 18 }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '.35rem', flexShrink: 0 }}
          >
            <div
              style={{
                width: nodeSize, height: nodeSize, borderRadius: full ? 13 : 10,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: `linear-gradient(135deg, ${accent}26, ${accent}10)`,
                border: `1px solid ${accent}55`,
                boxShadow: `0 0 14px ${accent}22`,
                position: 'relative',
              }}
            >
              <i className={`fas fa-${s.icon}`} style={{ color: accent, fontSize: iconSize }} />
              <span style={{
                position: 'absolute', top: -6, right: -6,
                width: 16, height: 16, borderRadius: '50%',
                background: accent, color: '#080b12',
                fontSize: '.55rem', fontWeight: 800,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                opacity: full ? 1 : 0,
              }}>{i + 1}</span>
            </div>
            <span style={{
              fontSize: full ? '.72rem' : '.6rem', color: '#8892a4', textAlign: 'center',
              fontWeight: 500, lineHeight: 1.1, maxWidth: full ? 70 : 54,
              whiteSpace: full ? 'normal' : 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
            }}>{s.label}</span>
          </motion.div>

          {/* Connector */}
          {i < steps.length - 1 && (
            <div style={{
              flex: full ? '0 0 22px' : 1, height: 2, margin: full ? '0 .15rem' : '0 .1rem',
              marginBottom: full ? 22 : 16, position: 'relative',
              background: 'rgba(255,255,255,.08)', borderRadius: 2, minWidth: full ? 18 : 8,
            }}>
              <motion.div
                initial={{ scaleX: 0 }}
                animate={inView ? { scaleX: 1 } : {}}
                transition={{ delay: i * 0.12 + 0.18, duration: 0.4, ease: 'easeOut' }}
                style={{
                  position: 'absolute', inset: 0, transformOrigin: 'left',
                  background: `linear-gradient(90deg, ${accent}, ${accent}88)`,
                  borderRadius: 2,
                }}
              />
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
