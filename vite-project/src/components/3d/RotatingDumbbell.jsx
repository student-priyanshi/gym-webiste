import { useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function RotatingDumbbell() {
  const groupRef = useRef()

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.z += 0.008
      groupRef.current.rotation.y += 0.005
    }
  })

  return (
    <group ref={groupRef}>
      <mesh position={[-1.5, 0, 0]}>
        <sphereGeometry args={[0.6, 32, 32]} />
        <meshStandardMaterial
          color="#ff006e"
          metalness={0.7}
          roughness={0.2}
          emissive="#ff006e"
          emissiveIntensity={0.2}
        />
      </mesh>

      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.3, 0.3, 3, 32]} />
        <meshStandardMaterial
          color="#8338ec"
          metalness={0.8}
          roughness={0.1}
          emissive="#8338ec"
          emissiveIntensity={0.1}
        />
      </mesh>

      <mesh position={[1.5, 0, 0]}>
        <sphereGeometry args={[0.6, 32, 32]} />
        <meshStandardMaterial
          color="#ff006e"
          metalness={0.7}
          roughness={0.2}
          emissive="#ff006e"
          emissiveIntensity={0.2}
        />
      </mesh>
    </group>
  )
}
