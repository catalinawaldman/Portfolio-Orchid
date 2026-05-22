import { Suspense, useState, lazy } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import { skills } from '../../data/skills';

const SkillOrb = lazy(() => import('./SkillOrb'));
const ConstellationLines = lazy(() => import('./ConstellationLines'));

function SkillDetail({ skill, onClose }) {
  if (!skill) return null;
  return (
    <div
      onClick={onClose}
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 20,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: 'rgba(45,10,20,0.92)',
          border: '1px solid var(--silver-dim)',
          borderRadius: '16px',
          padding: '2rem 2.5rem',
          textAlign: 'center',
          maxWidth: '240px',
          pointerEvents: 'auto',
          backdropFilter: 'blur(12px)',
        }}
      >
        <div
          style={{
            width: 48, height: 48, borderRadius: '50%',
            background: skill.color, margin: '0 auto 1rem',
            boxShadow: `0 0 20px ${skill.color}66`,
          }}
        />
        <h3 style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '1.6rem', color: 'var(--cream)', marginBottom: '0.5rem' }}>
          {skill.name}
        </h3>
        <div
          style={{
            height: 4, borderRadius: 2,
            background: `linear-gradient(90deg, ${skill.color}, transparent)`,
            marginBottom: '0.5rem',
          }}
        >
          <div style={{ width: `${skill.level}%`, height: '100%', borderRadius: 2, background: skill.color }} />
        </div>
        <p style={{ fontSize: '0.8rem', color: 'var(--silver)', letterSpacing: '0.1em' }}>
          {skill.level}% proficiency
        </p>
        <button
          onClick={onClose}
          style={{
            marginTop: '1rem',
            background: 'none', border: '1px solid var(--rose)',
            color: 'var(--rose)', borderRadius: '999px',
            padding: '4px 16px', fontSize: '0.75rem', cursor: 'pointer',
          }}
        >
          close
        </button>
      </div>
    </div>
  );
}

export default function SkillsConstellation() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="skills" style={{ padding: '8rem 0', position: 'relative' }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem', padding: '0 1.5rem' }}>
        <h2 className="reveal" style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: 'clamp(2rem,5vw,3.5rem)', fontWeight: 300, color: 'var(--cream)' }}>
          Skills
        </h2>
        <p className="reveal" style={{ color: 'var(--rose)', marginTop: '0.5rem', fontSize: '0.85rem', letterSpacing: '0.15em' }}>
          CLICK AN ORB TO EXPLORE · DRAG TO ROTATE
        </p>
      </div>

      <div style={{ position: 'relative', height: '520px', maxWidth: '900px', margin: '0 auto' }}>
        <Suspense fallback={
          <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--rose)', opacity: 0.5 }}>
            Loading constellation…
          </div>
        }>
          <Canvas camera={{ position: [0, 0, 5.5], fov: 45 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }} performance={{ min: 0.5 }}>
            <ambientLight intensity={0.5} />
            <pointLight position={[4, 4, 4]} intensity={1.2} color="#E8A0B4" />
            <pointLight position={[-4, -4, -4]} intensity={0.6} color="#C4A0D4" />
            <Environment preset="studio" />

            <ConstellationLines skills={skills} />
            {skills.map((skill) => (
              <SkillOrb
                key={skill.id}
                skill={skill}
                selected={selected?.id === skill.id}
                onClick={(s) => setSelected((prev) => prev?.id === s.id ? null : s)}
              />
            ))}

            <OrbitControls
              enableZoom={false}
              enablePan={false}
              autoRotate
              autoRotateSpeed={0.6}
            />
          </Canvas>
        </Suspense>

        <SkillDetail skill={selected} onClose={() => setSelected(null)} />
      </div>
    </section>
  );
}
