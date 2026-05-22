import { Suspense, useState, lazy } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import TypewriterText from './TypewriterText';

const OrchidScene = lazy(() => import('./OrchidScene'));

export default function Hero() {
  const [hovered, setHovered] = useState(false);

  return (
    <section
      id="home"
      style={{ height: '100vh', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
    >
      {/* 3D Canvas – lazy, fills viewport */}
      <div
        style={{ position: 'absolute', inset: 0, zIndex: 0 }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <Suspense fallback={null}>
          <Canvas
            camera={{ position: [0, 0, 4], fov: 45 }}
            dpr={[1, 1.5]}
            gl={{ antialias: true, alpha: true }}
            performance={{ min: 0.5 }}
          >
            <ambientLight intensity={0.4} />
            <directionalLight position={[3, 4, 2]} intensity={1.2} color="#F5F0F0" />
            <pointLight position={[-3, -2, 2]} intensity={0.6} color="#C4A0D4" />
            <pointLight position={[2, -3, -2]} intensity={0.4} color="#E8A0B4" />
            <OrchidScene hovered={hovered} />
            <Environment preset="studio" />
            <OrbitControls
              enableZoom={false}
              enablePan={false}
              autoRotate={false}
              maxPolarAngle={Math.PI * 0.7}
              minPolarAngle={Math.PI * 0.3}
            />
          </Canvas>
        </Suspense>
      </div>

      {/* Text overlay */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          textAlign: 'center',
          pointerEvents: 'none',
          padding: '0 1.5rem',
        }}
      >
        {/* Name */}
        <h1
          style={{
            fontFamily: '"Cormorant Garamond", Georgia, serif',
            fontSize: 'clamp(3rem, 8vw, 7rem)',
            fontWeight: 300,
            letterSpacing: '0.04em',
            color: 'var(--cream)',
            lineHeight: 1,
            marginBottom: '1.2rem',
            textShadow: '0 2px 40px rgba(45,10,20,0.8)',
          }}
        >
          Your Name
        </h1>

        {/* Typewriter tagline */}
        <TypewriterText />

        {/* Scroll cue */}
        <div
          style={{
            position: 'absolute',
            bottom: '-45vh',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '6px',
            opacity: 0.5,
            pointerEvents: 'auto',
          }}
        >
          <span style={{ fontSize: '0.65rem', letterSpacing: '0.2em', color: 'var(--rose)' }}>SCROLL</span>
          <svg width="1" height="40" viewBox="0 0 1 40">
            <line x1="0.5" y1="0" x2="0.5" y2="40" stroke="var(--rose)" strokeWidth="1" />
          </svg>
        </div>
      </div>
    </section>
  );
}
