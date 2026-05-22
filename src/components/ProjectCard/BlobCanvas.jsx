import { useRef, useEffect } from 'react';
import { useMousePosition } from '../../hooks/useMousePosition';

function createNoise() {
  const perm = new Uint8Array(512);
  const p = new Uint8Array(256);
  for (let i = 0; i < 256; i++) p[i] = i;
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [p[i], p[j]] = [p[j], p[i]];
  }
  for (let i = 0; i < 512; i++) perm[i] = p[i & 255];

  const grad = (h, x, y) => {
    const g = h & 3;
    const u = g < 2 ? x : y;
    const v = g < 2 ? y : x;
    return ((g & 1) ? -u : u) + ((g & 2) ? -v : v);
  };

  const fade = (t) => t * t * t * (t * (t * 6 - 15) + 10);
  const lerp = (t, a, b) => a + t * (b - a);

  return (x, y) => {
    const X = Math.floor(x) & 255;
    const Y = Math.floor(y) & 255;
    x -= Math.floor(x);
    y -= Math.floor(y);
    const u = fade(x);
    const v = fade(y);
    const a = perm[X] + Y;
    const b = perm[X + 1] + Y;
    return lerp(v,
      lerp(u, grad(perm[a], x, y), grad(perm[b], x - 1, y)),
      lerp(u, grad(perm[a + 1], x, y - 1), grad(perm[b + 1], x - 1, y - 1))
    );
  };
}

const noise = createNoise();

export default function BlobCanvas({ accent }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const { normalized } = useMousePosition(containerRef);
  const animRef = useRef();
  const timeRef = useRef(0);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    mouseRef.current = normalized;
  }, [normalized]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const DPR = Math.min(window.devicePixelRatio, 2);

    const resize = () => {
      const { width, height } = canvas.parentElement.getBoundingClientRect();
      canvas.width = width * DPR;
      canvas.height = height * DPR;
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      ctx.scale(DPR, DPR);
    };
    resize();

    const parseHex = (hex) => {
      const r = parseInt(hex.slice(1, 3), 16);
      const g = parseInt(hex.slice(3, 5), 16);
      const b = parseInt(hex.slice(5, 7), 16);
      return { r, g, b };
    };
    const { r, g, b } = parseHex(accent);

    const draw = () => {
      timeRef.current += 0.008;
      const t = timeRef.current;
      const { width: W, height: H } = canvas;
      const w = W / DPR;
      const h = H / DPR;
      const cx = w / 2 + mouseRef.current.x * 20;
      const cy = h / 2 - mouseRef.current.y * 20;
      const R = Math.min(w, h) * 0.35;

      ctx.clearRect(0, 0, w, h);

      const POINTS = 64;
      ctx.beginPath();
      for (let i = 0; i <= POINTS; i++) {
        const angle = (i / POINTS) * Math.PI * 2;
        const nx = Math.cos(angle) * 2;
        const ny = Math.sin(angle) * 2;
        const n = noise(nx + t, ny + t);
        const r2 = R + n * R * 0.4;
        const x = cx + Math.cos(angle) * r2;
        const y = cy + Math.sin(angle) * r2;
        i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.closePath();

      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.4);
      grad.addColorStop(0, `rgba(${r},${g},${b},0.55)`);
      grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
      ctx.fillStyle = grad;
      ctx.fill();

      animRef.current = requestAnimationFrame(draw);
    };

    animRef.current = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(animRef.current);
  }, [accent]);

  return (
    <div ref={containerRef} style={{ position: 'absolute', inset: 0, overflow: 'hidden', borderRadius: 'inherit' }}>
      <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0 }} />
    </div>
  );
}
