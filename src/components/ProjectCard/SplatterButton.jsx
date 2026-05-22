import { useRef, useCallback } from 'react';

export default function SplatterButton({ children, href = '#', style = {} }) {
  const canvasRef = useRef(null);
  const animRef = useRef(null);

  const splatter = useCallback((e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    const ox = e.clientX - rect.left;
    const oy = e.clientY - rect.top;

    const COLORS = ['#D4789A', '#3D0A18', '#C4A0D4', '#E8A0B4'];
    const particles = Array.from({ length: 18 }, () => ({
      x: ox, y: oy,
      vx: (Math.random() - 0.5) * 6,
      vy: (Math.random() - 0.5) * 6,
      r: Math.random() * 5 + 2,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      alpha: 1,
    }));

    if (animRef.current) cancelAnimationFrame(animRef.current);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      particles.forEach((p) => {
        if (p.alpha <= 0) return;
        alive = true;
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.92;
        p.vy *= 0.92;
        p.alpha -= 0.04;
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      });
      ctx.globalAlpha = 1;
      if (alive) animRef.current = requestAnimationFrame(animate);
    };
    animRef.current = requestAnimationFrame(animate);
  }, []);

  return (
    <a
      href={href}
      onMouseEnter={splatter}
      style={{
        position: 'relative',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        padding: '8px 20px',
        borderRadius: '999px',
        border: '1px solid var(--rose)',
        color: 'var(--cream)',
        fontSize: '0.8rem',
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        textDecoration: 'none',
        overflow: 'hidden',
        transition: 'background 0.25s ease, color 0.25s ease',
        ...style,
      }}
      onMouseOver={(e) => (e.currentTarget.style.background = 'rgba(232,160,180,0.12)')}
      onMouseOut={(e) => (e.currentTarget.style.background = 'transparent')}
    >
      <canvas
        ref={canvasRef}
        width={160}
        height={48}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
      />
      <span style={{ position: 'relative', zIndex: 1 }}>{children}</span>
    </a>
  );
}
