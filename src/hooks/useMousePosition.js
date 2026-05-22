import { useState, useEffect, useRef } from 'react';

export function useMousePosition(elementRef) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [normalized, setNormalized] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const el = elementRef?.current ?? window;

    const handleMove = (e) => {
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;

      setPosition({ x: clientX, y: clientY });

      if (elementRef?.current) {
        const rect = elementRef.current.getBoundingClientRect();
        setNormalized({
          x: ((clientX - rect.left) / rect.width) * 2 - 1,
          y: -((clientY - rect.top) / rect.height) * 2 + 1,
        });
      } else {
        setNormalized({
          x: (clientX / window.innerWidth) * 2 - 1,
          y: -(clientY / window.innerHeight) * 2 + 1,
        });
      }
    };

    el.addEventListener('mousemove', handleMove, { passive: true });
    el.addEventListener('touchmove', handleMove, { passive: true });
    return () => {
      el.removeEventListener('mousemove', handleMove);
      el.removeEventListener('touchmove', handleMove);
    };
  }, [elementRef]);

  return { position, normalized };
}
