import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

function hexToRgb(hex) {
  const n = parseInt(hex.replace('#', ''), 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

/* A distinct lightweight geometry per project variant, tinted with the project accent. */
function Shape({ variant, color }) {
  const ref = useRef()
  useFrame((_, d) => {
    ref.current.rotation.y += d * 0.35
    ref.current.rotation.x += d * 0.14
  })

  const mat = (
    <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} wireframe transparent opacity={0.8} side={THREE.DoubleSide} />
  )

  let geo
  switch (variant) {
    case 'thesis':     geo = <icosahedronGeometry args={[1.4, 1]} />; break        // fine-tuned model = faceted core
    case 'docusense':  geo = <torusGeometry args={[1.2, 0.42, 16, 60]} />; break   // retrieval loop = torus
    case 'meridian':   geo = <octahedronGeometry args={[1.5, 0]} />; break          // dual-agent = octahedron
    case 'churnguard': geo = <torusKnotGeometry args={[1, 0.34, 140, 24, 2, 3]} />; break // full pipeline = knot
    default:           geo = <dodecahedronGeometry args={[1.4, 0]} />
  }

  return (
    <Float speed={1.6} rotationIntensity={0.5} floatIntensity={0.8}>
      <mesh ref={ref}>{geo}{mat}</mesh>
    </Float>
  )
}

function Particles({ color }) {
  const ref = useRef()
  const [r, g, b] = hexToRgb(color)
  const count = 90
  const positions = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    const rad = 2.2 + Math.random() * 1.6
    const theta = (i / count) * Math.PI * 2 * 4
    const phi = Math.acos(2 * ((i % 30) / 30) - 1)
    positions[i * 3]     = rad * Math.sin(phi) * Math.cos(theta)
    positions[i * 3 + 1] = rad * Math.sin(phi) * Math.sin(theta)
    positions[i * 3 + 2] = rad * Math.cos(phi)
  }
  useFrame((_, d) => { if (ref.current) ref.current.rotation.y -= d * 0.08 })
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.05} color={new THREE.Color(r / 255, g / 255, b / 255)} transparent opacity={0.7} />
    </points>
  )
}

export default function ModalScene({ variant, color = '#00e5ff' }) {
  return (
    <Canvas
      style={{ width: '100%', height: '100%' }}
      camera={{ position: [0, 0, 5], fov: 45 }}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      dpr={[1, 1.8]}
    >
      <ambientLight intensity={0.25} />
      <pointLight position={[3, 3, 3]} intensity={2.4} color={color} />
      <pointLight position={[-3, -2, 2]} intensity={1.4} color="#ffffff" />
      <Shape variant={variant} color={color} />
      <Particles color={color} />
    </Canvas>
  )
}
