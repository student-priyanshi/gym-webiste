import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera } from '@react-three/drei'
import RotatingDumbbell from './3d/RotatingDumbbell'
import './Hero.css'

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">Transform Your Body, Transform Your Life</h1>
        <p className="hero-subtitle">Join FitForce and achieve your fitness goals with expert trainers and state-of-the-art equipment</p>
        <div className="hero-buttons">
          <button className="btn btn-primary">Start Free Trial</button>
          <button className="btn btn-secondary">Learn More</button>
        </div>
      </div>

      <div className="hero-canvas">
        <Canvas>
          <PerspectiveCamera position={[0, 0, 5]} fov={50} />
          <ambientLight intensity={0.8} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          <pointLight position={[-10, -10, 10]} intensity={0.5} color="#ff006e" />
          <Suspense fallback={null}>
            <RotatingDumbbell />
          </Suspense>
          <OrbitControls autoRotate autoRotateSpeed={3} enableZoom={false} />
        </Canvas>
      </div>
    </section>
  )
}
