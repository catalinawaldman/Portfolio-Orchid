import { useMemo } from 'react';
import * as THREE from 'three';
import { Line } from '@react-three/drei';

export default function ConstellationLines({ skills }) {
  const pairs = useMemo(() => {
    const result = [];
    for (let i = 0; i < skills.length; i++) {
      for (let j = i + 1; j < skills.length; j++) {
        const a = skills[i];
        const b = skills[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
        if (dist < 2.6) result.push([a, b]);
      }
    }
    return result;
  }, [skills]);

  return (
    <>
      {pairs.map(([a, b], i) => (
        <Line
          key={i}
          points={[
            new THREE.Vector3(a.x, a.y, a.z),
            new THREE.Vector3(b.x, b.y, b.z),
          ]}
          color="rgba(192,192,192,0.25)"
          lineWidth={0.5}
          transparent
          opacity={0.25}
        />
      ))}
    </>
  );
}
