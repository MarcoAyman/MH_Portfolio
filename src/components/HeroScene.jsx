import { useRef, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

function TorusKnot() {
  const ref = useRef()

  useFrame((_, delta) => {
    ref.current.rotation.x += delta * 0.18
    ref.current.rotation.y += delta * 0.32
    ref.current.rotation.z += delta * 0.08
  })

  return (
    <Float speed={1.8} rotationIntensity={0.4} floatIntensity={0.7}>
      <mesh ref={ref}>
        <torusKnotGeometry args={[1.1, 0.38, 160, 32, 2, 3]} />
        <meshStandardMaterial
          color="#ff2d95"
          emissive="#ff2d95"
          emissiveIntensity={0.6}
          wireframe
          transparent
          opacity={0.75}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Outer ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.2, 0.02, 8, 80]} />
        <meshBasicMaterial color="#00e5ff" transparent opacity={0.25} />
      </mesh>
    </Float>
  )
}

function InnerOrb() {
  const ref = useRef()
  useFrame(({ clock }) => {
    ref.current.position.x = Math.sin(clock.elapsedTime * 0.7) * 1.8
    ref.current.position.y = Math.cos(clock.elapsedTime * 0.5) * 1.2
    ref.current.position.z = Math.sin(clock.elapsedTime * 0.9) * 0.8
  })
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.12, 16, 16]} />
      <meshBasicMaterial color="#00e5ff" />
    </mesh>
  )
}

export default function HeroScene() {
  return (
    <Canvas
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      camera={{ position: [0, 0, 5.5], fov: 48 }}
      gl={{ alpha: true, antialias: true }}
    >
      <ambientLight intensity={0.15} />
      <pointLight position={[4, 4, 4]}   intensity={3} color="#ff2d95" />
      <pointLight position={[-4, -4, -4]} intensity={2} color="#00e5ff" />
      <pointLight position={[0, 0, 6]}   intensity={1} color="#8b5cf6" />
      <TorusKnot />
      <InnerOrb />
    </Canvas>
  )
}
