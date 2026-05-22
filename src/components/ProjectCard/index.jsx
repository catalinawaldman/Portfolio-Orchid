import { useRef, useCallback } from 'react';
import BlobCanvas from './BlobCanvas';
import SplatterButton from './SplatterButton';

export default function ProjectCard({ project }) {
  const cardRef = useRef(null);

  const handleMouseMove = useCallback((e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotX = ((y - cy) / cy) * -8;
    const rotY = ((x - cx) / cx) * 8;
    card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(4px)`;
  }, []);

  const handleMouseLeave = useCallback(() => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) translateZ(0)';
  }, []);

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="polka-overlay metallic-border"
      style={{
        position: 'relative',
        borderRadius: '16px',
        overflow: 'hidden',
        background: 'var(--bg-card)',
        border: '1px solid rgba(192,192,192,0.12)',
        transition: 'transform 0.15s ease, box-shadow 0.3s ease',
        cursor: 'default',
        height: '320px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        padding: '1.5rem',
      }}
    >
      {/* Animated blob background */}
      <BlobCanvas accent={project.accent} />

      {/* Gradient overlay so text is readable */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to top, rgba(26,5,8,0.95) 40%, transparent 100%)',
          borderRadius: 'inherit',
        }}
      />

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 2 }}>
        <h3
          style={{
            fontFamily: '"Cormorant Garamond", Georgia, serif',
            fontSize: '1.5rem',
            fontWeight: 400,
            color: 'var(--cream)',
            marginBottom: '0.4rem',
          }}
        >
          {project.title}
        </h3>
        <p
          style={{
            fontSize: '0.85rem',
            color: 'rgba(245,240,240,0.7)',
            lineHeight: 1.6,
            marginBottom: '1rem',
          }}
        >
          {project.description}
        </p>

        {/* Tech stack chips */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '1rem' }}>
          {project.tech.map((t) => (
            <span key={t} className="chip">{t}</span>
          ))}
        </div>

        {/* Action buttons */}
        <div style={{ display: 'flex', gap: '10px' }}>
          <SplatterButton href={project.link}>Live Demo</SplatterButton>
          <SplatterButton href={project.github} style={{ borderColor: 'var(--silver-dim)', color: 'var(--silver)' }}>
            GitHub
          </SplatterButton>
        </div>
      </div>
    </div>
  );
}
