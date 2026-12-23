import React, { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import { EffectComposer, Bloom, Vignette, ToneMapping } from '@react-three/postprocessing'
import { ToneMappingMode } from 'postprocessing'
import { S, poseAt, measureAnchors } from './state.js'

const VIOLET = '#7C5CFF', CYAN = '#1FE5FF', LIME = '#C8FF3E'

/* The studio: coloured light panels that the knot reflects. They orbit with the pointer and with scroll. */
/* The studio: coloured light panels that the knot reflects. Rendered into the environment map once;
   the map itself is then rotated with the pointer and with scroll, which costs nothing per frame. */
function LightRig() {
  return (
    <group>
      <Lightformer form="rect" intensity={7} color={VIOLET} position={[-5, 2, 3]} scale={[5, 7, 1]} />
      <Lightformer form="rect" intensity={6} color={CYAN} position={[5, -1, 2]} scale={[4, 8, 1]} />
      <Lightformer form="ring" intensity={9} color={LIME} position={[0, 5, -3]} scale={3} />
      <Lightformer form="rect" intensity={3} color="#ffffff" position={[0, -5, 4]} scale={[9, 1.2, 1]} />
      <Lightformer form="circle" intensity={5} color="#3b2bff" position={[0, 0, -7]} scale={6} />
      <Lightformer form="rect" intensity={4} color={CYAN} position={[-3, -4, -4]} scale={[1, 6, 1]} />
    </group>
  )
}
function EnvSpin() {
  const { scene } = useThree()
  const r = useRef({ x: 0, y: 0 })
  useFrame((st, dt) => {
    const k = 1 - Math.exp(-Math.min(dt, 0.05) * 3)
    r.current.y += (S.mx * 1.1 + S.progress * 5 - r.current.y) * k
    r.current.x += (-S.my * 0.6 - r.current.x) * k
    scene.environmentRotation.set(r.current.x, r.current.y, st.clock.elapsedTime * 0.05)
  })
  return null
}

function Knot({ mobile, reduced }) {
  const grp = useRef(), spin = useRef(), ring = useRef(), moon = useRef()
  const pose = useRef({ x: 0, y: 0, s: 1 })
  const { viewport, invalidate } = useThree()
  const first = useRef(true)
  useEffect(() => {
    if (!reduced) return
    const f = () => invalidate()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [reduced, invalidate])
  const geo = useMemo(() => new THREE.TorusKnotGeometry(1.15, 0.31, mobile ? 220 : 360, mobile ? 28 : 48, 2, 3), [mobile])
  const ghost = useMemo(() => new THREE.TorusKnotGeometry(1.15, 0.46, 110, 8, 2, 3), [])
  const lastY = useRef(0)
  useFrame((st, dt) => {
    const y = window.scrollY
    const p = poseAt(y, mobile, pose.current)
    const k = reduced || first.current ? 1 : 1 - Math.exp(-Math.min(dt, 0.05) * 3.2)
    first.current = false
    const g = grp.current
    g.position.x += (p.x * viewport.width / 2 - g.position.x) * k
    g.position.y += (p.y * viewport.height / 2 - g.position.y) * k
    const sc = g.scale.x + (p.s - g.scale.x) * k
    g.scale.setScalar(sc)
    g.visible = Math.abs(g.position.y) < viewport.height / 2 + 2.6 * sc && Math.abs(g.position.x) < viewport.width / 2 + 2.6 * sc
    const vel = Math.min(3, Math.abs(y - lastY.current) * 0.02)
    lastY.current = y
    spin.current.rotation.y += dt * (0.16 + vel)
    spin.current.rotation.x += dt * 0.05
    g.rotation.x += (S.my * 0.35 - g.rotation.x) * k
    g.rotation.z += (-S.mx * 0.2 - g.rotation.z) * k
    const t = st.clock.elapsedTime
    ring.current.rotation.z = t * 0.12
    moon.current.position.set(Math.cos(t * 0.45) * 2.35, Math.sin(t * 0.45) * 0.55, Math.sin(t * 0.45) * 2.35)
  })
  return (
    <group ref={grp}>
      <group ref={spin}>
        <mesh geometry={geo}>
          <meshPhysicalMaterial color="#0c0d1c" metalness={1} roughness={0.14} clearcoat={1} clearcoatRoughness={0.08}
            iridescence={1} iridescenceIOR={1.9} iridescenceThicknessRange={[120, 620]} envMapIntensity={1.35} />
        </mesh>
        <mesh geometry={ghost}>
          <meshBasicMaterial color={VIOLET} wireframe transparent opacity={0.045} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
      </group>
      <group rotation={[1.25, 0.2, 0]}>
        <mesh ref={ring}>
          <torusGeometry args={[2.35, 0.006, 8, 180]} />
          <meshBasicMaterial color={CYAN} transparent opacity={0.55} />
        </mesh>
      </group>
      <mesh ref={moon}>
        <sphereGeometry args={[0.09, 24, 24]} />
        <meshStandardMaterial color="#0a1a10" emissive={LIME} emissiveIntensity={2.2} metalness={0.6} roughness={0.3} />
      </mesh>
    </group>
  )
}

function Stars({ count }) {
  const ref = useRef()
  const tex = useMemo(() => {
    const c = document.createElement('canvas'); c.width = c.height = 64
    const x = c.getContext('2d'); const g = x.createRadialGradient(32, 32, 0, 32, 32, 32)
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.25, 'rgba(255,255,255,.7)'); g.addColorStop(1, 'rgba(255,255,255,0)')
    x.fillStyle = g; x.fillRect(0, 0, 64, 64)
    return new THREE.CanvasTexture(c)
  }, [])
  const [pos, col] = useMemo(() => {
    const p = new Float32Array(count * 3), c = new Float32Array(count * 3)
    const pal = [new THREE.Color(VIOLET), new THREE.Color(CYAN), new THREE.Color(LIME), new THREE.Color('#ffffff'), new THREE.Color('#9db4ff')]
    let seed = 7
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
    for (let i = 0; i < count; i++) {
      p[i * 3] = (rnd() - 0.5) * 34; p[i * 3 + 1] = (rnd() - 0.5) * 26; p[i * 3 + 2] = -2 - rnd() * 16
      const k = pal[(rnd() * pal.length) | 0], b = 0.35 + rnd() * 0.9
      c[i * 3] = k.r * b; c[i * 3 + 1] = k.g * b; c[i * 3 + 2] = k.b * b
    }
    return [p, c]
  }, [count])
  useFrame((st) => {
    const t = st.clock.elapsedTime
    ref.current.rotation.z = t * 0.006
    ref.current.position.y = ((S.progress * 6) % 13)
    ref.current.position.x = -S.mx * 0.25
  })
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[pos, 3]} />
        <bufferAttribute attach="attributes-color" args={[col, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.085} map={tex} vertexColors transparent depthWrite={false} blending={THREE.AdditiveBlending} sizeAttenuation />
    </points>
  )
}

/* Slow nebula painted on a full-screen triangle: three drifting lights that move with scroll and pointer. */
const nebula = {
  uniforms: { uT: { value: 0 }, uS: { value: 0 }, uA: { value: 1 }, uM: { value: new THREE.Vector2() } },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.9999, 1.0); }`,
  fragmentShader: `
    precision highp float; varying vec2 vUv; uniform float uT, uS, uA; uniform vec2 uM;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
    float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
      return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
    void main(){
      vec2 p = (vUv - .5) * vec2(uA, 1.);
      float w = n(p*2.2 + uT*.03) * .5 + n(p*4.7 - uT*.02) * .25;
      vec2 q = p + (w - .35) * .28;
      vec2 c1 = vec2(.55*sin(uT*.05 + uS*5.), .30*cos(uT*.04 + uS*3.)) + uM*.06;
      vec2 c2 = vec2(-.62*cos(uT*.045 - uS*4.), -.34*sin(uT*.06 + uS*2.));
      vec2 c3 = vec2(.25*sin(uT*.03 + 2. + uS*7.), .42*cos(uT*.025 + 1. - uS*3.));
      vec3 col = vec3(.0035, .004, .012);
      col += vec3(.30,.18,1.) * .085 * exp(-dot(q-c1,q-c1) * 2.4);
      col += vec3(.04,.75,1.) * .050 * exp(-dot(q-c2,q-c2) * 3.0);
      col += vec3(.55,1.,.12) * .016 * exp(-dot(q-c3,q-c3) * 5.0);
      col += (h(gl_FragCoord.xy + uT) - .5) / 255.;
      gl_FragColor = vec4(col, 1.);
    }`,
}
function Nebula() {
  const m = useRef()
  const { size } = useThree()
  useFrame((st) => {
    const u = m.current.uniforms
    u.uT.value = st.clock.elapsedTime; u.uS.value = S.progress; u.uA.value = size.width / size.height
    u.uM.value.set(S.mx, S.my)
  })
  return (
    <mesh frustumCulled={false} renderOrder={-10}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial ref={m} args={[nebula]} depthTest={false} depthWrite={false} />
    </mesh>
  )
}

export default function Scene({ reduced }) {
  const [mobile, setMobile] = useState(() => window.innerWidth < 760)
  const [hidden, setHidden] = useState(false)
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      S.progress = max > 0 ? window.scrollY / max : 0
    }
    const onMove = (e) => { S.mx = (e.clientX / window.innerWidth) * 2 - 1; S.my = -((e.clientY / window.innerHeight) * 2 - 1) }
    const onResize = () => { setMobile(window.innerWidth < 760); measureAnchors(); onScroll() }
    const onVis = () => setHidden(document.hidden)
    const ro = new ResizeObserver(() => { measureAnchors(); onScroll() })
    ro.observe(document.body)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('resize', onResize)
    document.addEventListener('visibilitychange', onVis)
    onResize()
    return () => {
      ro.disconnect()
      window.removeEventListener('scroll', onScroll); window.removeEventListener('pointermove', onMove)
      window.removeEventListener('resize', onResize); document.removeEventListener('visibilitychange', onVis)
    }
  }, [])
  return (
    <div className="stage" aria-hidden="true">
      <Canvas dpr={[1, 1.5]} frameloop={reduced ? 'demand' : hidden ? 'never' : 'always'}
        camera={{ fov: 40, position: [0, 0, 8], near: 0.1, far: 60 }}
        gl={{ antialias: false, alpha: false, powerPreference: 'high-performance' }}>
        <color attach="background" args={['#04050D']} />
        <Nebula />
        <Stars count={mobile ? 700 : 1600} />
        <Knot mobile={mobile} reduced={reduced} />
        <Environment resolution={mobile ? 128 : 256} frames={1} background={false}>
          <LightRig />
        </Environment>
        <EnvSpin />
        <EffectComposer multisampling={mobile ? 0 : 4} disableNormalPass>
          <Bloom mipmapBlur intensity={mobile ? 0.6 : 0.85} luminanceThreshold={0.62} luminanceSmoothing={0.25} radius={0.75} />
          <Vignette eskil={false} offset={0.22} darkness={0.72} />
          <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
        </EffectComposer>
      </Canvas>
    </div>
  )
}
