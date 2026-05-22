import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import * as THREE from 'three';

export default function SkillOrb({ skill, onClick, selected }) {
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);

  const targetScale = selected ? 1.7 : hovered ? 1.25 : 1.0;
  const scaleRef = useRef(1.0);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;
    // Smooth scale lerp
    scaleRef.current += (targetScale - scaleRef.current) * 0.1;
    meshRef.current.scale.setScalar(scaleRef.current);
    // Float animation
    meshRef.current.position.y = skill.y + Math.sin(t * 0.5 + skill.id) * 0.08;
  });

  const hex = new THREE.Color(skill.color);

  return (
    <group position={[skill.x, skill.y, skill.z]}>
      <mesh
        ref={meshRef}
        onClick={(e) => { e.stopPropagation(); onClick(skill); }}
        onPointerEnter={() => { setHovered(true); document.body.style.cursor = 'pointer'; }}
        onPointerLeave={() => { setHovered(false); document.body.style.cursor = 'auto'; }}
      >
        <sphereGeometry args={[0.22, 32, 32]} />
        <meshStandardMaterial
          color={skill.color}
          metalness={0.9}
          roughness={0.1}
          envMapIntensity={1.5}
          emissive={hovered ? hex : '#000000'}
          emissiveIntensity={hovered ? 0.3 : 0}
        />
      </mesh>

      {/* Skill label */}
      <Text
        position={[0, -0.35, 0]}
        fontSize={0.11}
        color={selected ? '#F5F0F0' : 'rgba(245,240,240,0.8)'}
        anchorX="center"
        anchorY="top"
      >
        {skill.name}
      </Text>
    </group>
  );
}
